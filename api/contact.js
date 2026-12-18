import {
  buildInquiryEmailContent,
  createRateLimiter,
  validateInquiryPayload,
} from './contactValidation.js';

const DEFAULT_RECIPIENT_EMAIL = 'sadewbagya58@gmail.com';
const DEFAULT_RESEND_FROM = 'AuraWeb Inquiries <onboarding@resend.dev>';
const MAX_BODY_BYTES = 20_000;

const defaultRateLimiter = createRateLimiter({ maxRequests: 5, windowMs: 10 * 60 * 1000 });

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

function sendJson(res, status, payload, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  for (const [key, value] of Object.entries(extraHeaders)) {
    res.setHeader(key, value);
  }
  res.end(JSON.stringify(payload));
}

async function parseRequestBody(req) {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        return { error: 'PAYLOAD_TOO_LARGE' };
      }
      try {
        return { data: JSON.parse(req.body) };
      } catch {
        return { error: 'INVALID_JSON' };
      }
    }
    const serialized = JSON.stringify(req.body);
    if (Buffer.byteLength(serialized, 'utf8') > MAX_BODY_BYTES) {
      return { error: 'PAYLOAD_TOO_LARGE' };
    }
    return { data: req.body };
  }

  return new Promise((resolve) => {
    let raw = '';
    let size = 0;
    let aborted = false;

    req.on('data', (chunk) => {
      if (aborted) return;
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        aborted = true;
        resolve({ error: 'PAYLOAD_TOO_LARGE' });
        return;
      }
      raw += chunk.toString('utf8');
    });

    req.on('end', () => {
      if (aborted) return;
      try {
        resolve({ data: raw ? JSON.parse(raw) : {} });
      } catch {
        resolve({ error: 'INVALID_JSON' });
      }
    });

    req.on('error', () => {
      if (!aborted) resolve({ error: 'INVALID_JSON' });
    });
  });
}

async function verifyTurnstileToken({
  secretKey,
  token,
  remoteIp,
  expectedHostname,
  allowedHostnames,
  fetchImpl,
}) {
  const form = new URLSearchParams({
    secret: secretKey,
    response: token,
  });
  if (remoteIp && remoteIp !== 'unknown') {
    form.set('remoteip', remoteIp);
  }

  const response = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
  });

  if (!response.ok) {
    return { ok: false, upstreamError: true };
  }

  const result = await response.json();
  if (!result?.success) {
    const errorCodes = Array.isArray(result?.['error-codes']) ? result['error-codes'] : [];
    const expiredOrUsed = errorCodes.includes('timeout-or-duplicate');
    return { ok: false, expiredOrUsed };
  }

  // Validate Turnstile token hostname when reported by Cloudflare
  const tokenHostname =
    typeof result.hostname === 'string' ? result.hostname.trim().toLowerCase() : '';
  if (tokenHostname) {
    if (allowedHostnames.length > 0) {
      if (!allowedHostnames.includes(tokenHostname)) {
        return { ok: false, hostnameMismatch: true };
      }
    } else if (expectedHostname && tokenHostname !== expectedHostname) {
      return { ok: false, hostnameMismatch: true };
    }
  }

  return { ok: true };
}

async function sendViaResend({ apiKey, fromEmail, recipientEmail, inquiry, emailContent, fetchImpl }) {
  const response = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [recipientEmail],
      reply_to: inquiry.email,
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
    }),
  });

  if (!response.ok) {
    return { ok: false, status: response.status };
  }
  return { ok: true };
}

async function sendViaGoogleAppsScript({ webhookUrl, sharedSecret, inquiry, emailContent, fetchImpl }) {
  let response;
  try {
    response = await fetchImpl(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: sharedSecret || '',
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
        inquiry: {
          fullName: inquiry.fullName,
          email: inquiry.email,
          company: inquiry.company,
          service: inquiry.service,
          budget: inquiry.budget,
          timeline: inquiry.timeline,
          description: inquiry.description,
          submittedAt: emailContent.submittedAt,
        },
      }),
    });
  } catch {
    return { ok: false, reason: 'NETWORK_ERROR' };
  }

  if (!response || !response.ok) {
    return { ok: false, status: response?.status, reason: 'HTTP_ERROR' };
  }

  let data;
  try {
    if (typeof response.text === 'function') {
      const rawText = await response.text();
      data = rawText ? JSON.parse(rawText) : null;
    } else if (typeof response.json === 'function') {
      data = await response.json();
    } else {
      return { ok: false, status: response.status, reason: 'UNEXPECTED_RESPONSE' };
    }
  } catch {
    return { ok: false, status: response.status, reason: 'INVALID_JSON' };
  }

  if (!data || typeof data !== 'object' || Array.isArray(data) || data.ok !== true) {
    return { ok: false, status: response.status, reason: 'SCRIPT_ERROR' };
  }

  return { ok: true };
}

export function createContactHandler({
  env = process.env,
  fetchImpl = fetch,
  rateLimiter = defaultRateLimiter,
} = {}) {
  return async function contactHandler(req, res) {
    if (req.method !== 'POST') {
      return sendJson(
        res,
        405,
        { ok: false, code: 'METHOD_NOT_ALLOWED', message: 'Only POST requests are supported.' },
        { Allow: 'POST' }
      );
    }

    const clientIp = getClientIp(req);
    const rate = rateLimiter.check(clientIp);
    if (!rate.allowed) {
      return sendJson(
        res,
        429,
        {
          ok: false,
          code: 'RATE_LIMITED',
          message: 'Too many inquiry attempts. Please wait a few minutes and try again.',
        },
        { 'Retry-After': String(rate.retryAfterSeconds) }
      );
    }

    const parsed = await parseRequestBody(req);
    if (parsed.error === 'PAYLOAD_TOO_LARGE') {
      return sendJson(res, 413, {
        ok: false,
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Inquiry payload exceeds maximum allowed size.',
      });
    }
    if (parsed.error === 'INVALID_JSON') {
      return sendJson(res, 400, {
        ok: false,
        code: 'INVALID_JSON',
        message: 'Request body must be valid JSON.',
      });
    }

    const validation = validateInquiryPayload(parsed.data);
    if (!validation.ok) {
      return sendJson(res, 400, {
        ok: false,
        code: validation.code,
        message: 'Please review the highlighted fields and try again.',
        errors: validation.errors,
      });
    }

    const inquiry = validation.data;
    const turnstileSecret = (env.TURNSTILE_SECRET_KEY || '').trim();

    if (turnstileSecret) {
      if (!inquiry.turnstileToken) {
        return sendJson(res, 400, {
          ok: false,
          code: 'TURNSTILE_REQUIRED',
          message: 'Please complete the security verification check before submitting.',
        });
      }

      const rawHostHeader = req.headers?.['x-forwarded-host'] || req.headers?.host || '';
      const requestHostname = String(rawHostHeader).split(',')[0].trim().split(':')[0].toLowerCase();
      const allowedHostnames = (env.TURNSTILE_ALLOWED_HOSTNAMES || '')
        .split(',')
        .map((h) => h.trim().toLowerCase())
        .filter(Boolean);

      try {
        const turnstileCheck = await verifyTurnstileToken({
          secretKey: turnstileSecret,
          token: inquiry.turnstileToken,
          remoteIp: clientIp,
          expectedHostname: requestHostname,
          allowedHostnames,
          fetchImpl,
        });
        if (!turnstileCheck.ok) {
          const message = turnstileCheck.expiredOrUsed
            ? 'Security verification expired or was already used. Please complete the check again.'
            : 'Security verification failed. Please refresh the check and try again.';
          return sendJson(res, 400, {
            ok: false,
            code: 'TURNSTILE_FAILED',
            message,
          });
        }
      } catch {
        return sendJson(res, 502, {
          ok: false,
          code: 'TURNSTILE_UNAVAILABLE',
          message: 'Unable to reach security verification service. Please use WhatsApp or retry.',
        });
      }
    }

    const resendApiKey = (env.RESEND_API_KEY || '').trim();
    const appsScriptUrl = (env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL || '').trim();
    const recipientEmail = (env.CONTACT_RECIPIENT_EMAIL || DEFAULT_RECIPIENT_EMAIL).trim();

    if (!resendApiKey && !appsScriptUrl) {
      return sendJson(res, 503, {
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        message:
          'Automated email delivery is not configured on this server yet. Please use WhatsApp or copy your inquiry brief.',
      });
    }

    const emailContent = buildInquiryEmailContent(inquiry);

    try {
      if (resendApiKey) {
        const fromEmail = (env.RESEND_FROM_EMAIL || DEFAULT_RESEND_FROM).trim();
        const result = await sendViaResend({
          apiKey: resendApiKey,
          fromEmail,
          recipientEmail,
          inquiry,
          emailContent,
          fetchImpl,
        });
        if (!result.ok) {
          return sendJson(res, 502, {
            ok: false,
            code: 'EMAIL_DELIVERY_FAILED',
            message:
              'Unable to deliver your inquiry electronically right now. Please send via WhatsApp instead.',
          });
        }
      } else {
        const result = await sendViaGoogleAppsScript({
          webhookUrl: appsScriptUrl,
          sharedSecret: (env.GOOGLE_APPS_SCRIPT_SECRET || '').trim(),
          inquiry,
          emailContent,
          fetchImpl,
        });
        if (!result.ok) {
          return sendJson(res, 502, {
            ok: false,
            code: 'EMAIL_DELIVERY_FAILED',
            message:
              'Unable to deliver your inquiry electronically right now. Please send via WhatsApp instead.',
          });
        }
      }

      return sendJson(res, 200, {
        ok: true,
        message: 'Your project inquiry has been delivered to the AuraWeb team.',
        submittedAt: emailContent.submittedAt,
      });
    } catch {
      return sendJson(res, 502, {
        ok: false,
        code: 'EMAIL_DELIVERY_FAILED',
        message:
          'Unable to deliver your inquiry electronically right now. Please send via WhatsApp instead.',
      });
    }
  };
}

export default createContactHandler();
