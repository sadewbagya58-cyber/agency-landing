export const ALLOWED_SERVICES = [
  'Business Website Development',
  'Custom Web Application',
  'SaaS Platform Development',
  'E-commerce Development',
  'Other',
];

export const ALLOWED_BUDGETS = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
];

export const ALLOWED_TIMELINES = [
  'Immediately',
  'Within 1 Month',
  '1–3 Months',
  '3–6 Months',
  'Flexible',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HEADER_INJECTION_REGEX = /[\r\n]/;

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateInquiryPayload(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, code: 'INVALID_BODY', errors: { form: 'Invalid request payload.' } };
  }

  // Honeypot anti-spam field check
  const honeypot = typeof raw.website === 'string' ? raw.website.trim() : '';
  if (honeypot.length > 0) {
    return {
      ok: false,
      code: 'SPAM_DETECTED',
      errors: { form: 'Submission blocked by spam verification.' },
    };
  }

  const errors = {};
  const fullName = typeof raw.fullName === 'string' ? raw.fullName.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const company = typeof raw.company === 'string' ? raw.company.trim() : '';
  const service = typeof raw.service === 'string' ? raw.service.trim() : '';
  const budget = typeof raw.budget === 'string' ? raw.budget.trim() : '';
  const timeline = typeof raw.timeline === 'string' ? raw.timeline.trim() : '';
  const description = typeof raw.description === 'string' ? raw.description.trim() : '';
  const turnstileToken =
    typeof raw.turnstileToken === 'string' ? raw.turnstileToken.trim() : '';

  if (fullName.length < 2 || fullName.length > 100 || HEADER_INJECTION_REGEX.test(fullName)) {
    errors.fullName = 'Full name must be between 2 and 100 characters.';
  }

  if (
    email.length < 5 ||
    email.length > 160 ||
    HEADER_INJECTION_REGEX.test(email) ||
    !EMAIL_REGEX.test(email)
  ) {
    errors.email = 'Please provide a valid business email address.';
  }

  if (company.length > 120 || HEADER_INJECTION_REGEX.test(company)) {
    errors.company = 'Company name must be 120 characters or fewer.';
  }

  if (!ALLOWED_SERVICES.includes(service)) {
    errors.service = 'Please select a valid service option.';
  }

  if (!ALLOWED_BUDGETS.includes(budget)) {
    errors.budget = 'Please select a valid budget range.';
  }

  if (!ALLOWED_TIMELINES.includes(timeline)) {
    errors.timeline = 'Please select a valid project timeline.';
  }

  if (description.length < 20 || description.length > 3000) {
    errors.description = 'Project description must be between 20 and 3,000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, code: 'VALIDATION_ERROR', errors };
  }

  return {
    ok: true,
    data: {
      fullName,
      email,
      company: company || 'Not specified',
      service,
      budget,
      timeline,
      description,
      turnstileToken,
    },
  };
}

export function buildInquiryEmailContent(inquiry, submittedAt = new Date()) {
  const isoDate = submittedAt.toISOString();
  const subject = `[New Project Inquiry] ${inquiry.service} — ${inquiry.fullName}`;

  const text = [
    'New Project Inquiry — AuraWeb Digital Agency',
    '===========================================',
    `Customer Name: ${inquiry.fullName}`,
    `Business Email: ${inquiry.email}`,
    `Company: ${inquiry.company}`,
    `Requested Service: ${inquiry.service}`,
    `Budget Range: ${inquiry.budget}`,
    `Timeline: ${inquiry.timeline}`,
    `Submission Date (UTC): ${isoDate}`,
    '',
    'Project Description:',
    inquiry.description,
  ].join('\n');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 640px; margin: 0 auto; color: #0f172a; background: #f8fafc; padding: 24px; border-radius: 12px;">
      <h2 style="margin: 0 0 16px; color: #060b18;">New Project Inquiry — AuraWeb Digital Agency</h2>
      <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;">
        <tbody>
          <tr><td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Customer Name</td><td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(inquiry.fullName)}</td></tr>
          <tr><td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Business Email</td><td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(inquiry.email)}</td></tr>
          <tr><td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Company</td><td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(inquiry.company)}</td></tr>
          <tr><td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Requested Service</td><td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(inquiry.service)}</td></tr>
          <tr><td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Budget</td><td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(inquiry.budget)}</td></tr>
          <tr><td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Timeline</td><td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(inquiry.timeline)}</td></tr>
          <tr><td style="padding: 10px 14px; font-weight: 600;">Submission Date (UTC)</td><td style="padding: 10px 14px;">${escapeHtml(isoDate)}</td></tr>
        </tbody>
      </table>
      <div style="margin-top: 16px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px;">
        <p style="margin: 0 0 8px; font-weight: 600;">Project Description</p>
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(inquiry.description)}</p>
      </div>
    </div>
  `.trim();

  return { subject, text, html, submittedAt: isoDate };
}

/**
 * Best-effort sliding-window in-memory rate limiter for warm serverless instances.
 */
export function createRateLimiter({ maxRequests = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const buckets = new Map();

  return {
    check(key, now = Date.now()) {
      const normalizedKey = key || 'unknown';
      const recent = (buckets.get(normalizedKey) || []).filter((ts) => now - ts < windowMs);

      if (recent.length >= maxRequests) {
        const oldest = recent[0];
        const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
        buckets.set(normalizedKey, recent);
        return { allowed: false, retryAfterSeconds };
      }

      recent.push(now);
      buckets.set(normalizedKey, recent);

      // Bound memory growth if many distinct keys appear
      if (buckets.size > 1000) {
        const firstKey = buckets.keys().next().value;
        buckets.delete(firstKey);
      }

      return { allowed: true, remaining: maxRequests - recent.length };
    },
    clear() {
      buckets.clear();
    },
  };
}
