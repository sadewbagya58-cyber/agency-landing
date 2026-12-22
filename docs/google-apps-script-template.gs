/**
 * AuraWeb Digital Agency — Google Apps Script Email Notification Receiver
 *
 * Compatible with the JSON payload sent by `api/contact.js` (`sendViaGoogleAppsScript`).
 * Deploy as a Web App under your Google account:
 *   - Execute as: Me
 *   - Who has access: Anyone
 *
 * Required Script Properties (Project Settings -> Script Properties):
 *   - SHARED_SECRET   : Required random secret matching Vercel `GOOGLE_APPS_SCRIPT_SECRET`
 *   - RECIPIENT_EMAIL : Optional override (defaults to `sadewbagya58@gmail.com`)
 */

var DEFAULT_RECIPIENT_EMAIL = 'sadewbagya58@gmail.com';
var MAX_PAYLOAD_CHARS = 25000;

var ALLOWED_SERVICES = [
  'Business Website Development',
  'Custom Web Application',
  'SaaS Platform Development',
  'E-commerce Development',
  'Social Media Management',
  'Video Production & Editing',
  'Other',
];

var ALLOWED_BUDGETS = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
];

var ALLOWED_TIMELINES = [
  'Immediately',
  'Within 1 Month',
  '1–3 Months',
  '3–6 Months',
  'Flexible',
];

var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var HEADER_INJECTION_REGEX = /[\r\n]/;

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function constantTimeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') {
    return false;
  }
  var lenA = a.length;
  var lenB = b.length;
  var maxLen = Math.max(lenA, lenB);
  var diff = lenA ^ lenB;
  for (var i = 0; i < maxLen; i++) {
    var codeA = i < lenA ? a.charCodeAt(i) : 0;
    var codeB = i < lenB ? b.charCodeAt(i) : 0;
    diff |= codeA ^ codeB;
  }
  return diff === 0;
}

function isInArray(list, value) {
  for (var i = 0; i < list.length; i++) {
    if (list[i] === value) return true;
  }
  return false;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateInquiryFields(rawInquiry) {
  if (!rawInquiry || typeof rawInquiry !== 'object' || Array.isArray(rawInquiry)) {
    return { ok: false, error: 'Missing or malformed inquiry object' };
  }

  var fullName = typeof rawInquiry.fullName === 'string' ? rawInquiry.fullName.trim() : '';
  var email = typeof rawInquiry.email === 'string' ? rawInquiry.email.trim() : '';
  var company = typeof rawInquiry.company === 'string' ? rawInquiry.company.trim() : '';
  var service = typeof rawInquiry.service === 'string' ? rawInquiry.service.trim() : '';
  var budget = typeof rawInquiry.budget === 'string' ? rawInquiry.budget.trim() : '';
  var timeline = typeof rawInquiry.timeline === 'string' ? rawInquiry.timeline.trim() : '';
  var description = typeof rawInquiry.description === 'string' ? rawInquiry.description.trim() : '';
  var submittedAt = typeof rawInquiry.submittedAt === 'string' ? rawInquiry.submittedAt.trim() : '';

  if (fullName.length < 2 || fullName.length > 100 || HEADER_INJECTION_REGEX.test(fullName)) {
    return { ok: false, error: 'Invalid fullName' };
  }

  if (
    email.length < 5 ||
    email.length > 160 ||
    HEADER_INJECTION_REGEX.test(email) ||
    !EMAIL_REGEX.test(email)
  ) {
    return { ok: false, error: 'Invalid email' };
  }

  if (company.length > 120 || HEADER_INJECTION_REGEX.test(company)) {
    return { ok: false, error: 'Invalid company' };
  }

  if (!isInArray(ALLOWED_SERVICES, service)) {
    return { ok: false, error: 'Invalid service' };
  }

  if (!isInArray(ALLOWED_BUDGETS, budget)) {
    return { ok: false, error: 'Invalid budget' };
  }

  if (!isInArray(ALLOWED_TIMELINES, timeline)) {
    return { ok: false, error: 'Invalid timeline' };
  }

  if (description.length < 20 || description.length > 3000) {
    return { ok: false, error: 'Invalid description' };
  }

  if (submittedAt.length > 64 || HEADER_INJECTION_REGEX.test(submittedAt)) {
    return { ok: false, error: 'Invalid submittedAt' };
  }

  return {
    ok: true,
    data: {
      fullName: fullName,
      email: email,
      company: company || 'Not specified',
      service: service,
      budget: budget,
      timeline: timeline,
      description: description,
      submittedAt: submittedAt || new Date().toISOString(),
    },
  };
}

function buildSafeHtmlBody(inquiry) {
  return (
    '<div style="font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;background:#f8fafc;padding:24px;border-radius:12px;">' +
    '<h2 style="margin:0 0 16px;color:#060b18;">New Project Inquiry — AuraWeb Digital Agency</h2>' +
    '<table style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;">' +
    '<tbody>' +
    '<tr><td style="padding:10px 14px;font-weight:600;border-bottom:1px solid #e2e8f0;">Customer Name</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">' + escapeHtml(inquiry.fullName) + '</td></tr>' +
    '<tr><td style="padding:10px 14px;font-weight:600;border-bottom:1px solid #e2e8f0;">Business Email</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">' + escapeHtml(inquiry.email) + '</td></tr>' +
    '<tr><td style="padding:10px 14px;font-weight:600;border-bottom:1px solid #e2e8f0;">Company</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">' + escapeHtml(inquiry.company) + '</td></tr>' +
    '<tr><td style="padding:10px 14px;font-weight:600;border-bottom:1px solid #e2e8f0;">Requested Service</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">' + escapeHtml(inquiry.service) + '</td></tr>' +
    '<tr><td style="padding:10px 14px;font-weight:600;border-bottom:1px solid #e2e8f0;">Budget</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">' + escapeHtml(inquiry.budget) + '</td></tr>' +
    '<tr><td style="padding:10px 14px;font-weight:600;border-bottom:1px solid #e2e8f0;">Timeline</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;">' + escapeHtml(inquiry.timeline) + '</td></tr>' +
    '<tr><td style="padding:10px 14px;font-weight:600;">Submission Date (UTC)</td><td style="padding:10px 14px;">' + escapeHtml(inquiry.submittedAt) + '</td></tr>' +
    '</tbody></table>' +
    '<div style="margin-top:16px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:14px;">' +
    '<p style="margin:0 0 8px;font-weight:600;">Project Description</p>' +
    '<p style="margin:0;white-space:pre-wrap;line-height:1.6;">' + escapeHtml(inquiry.description) + '</p>' +
    '</div></div>'
  );
}

function buildSafeTextBody(inquiry) {
  return [
    'New Project Inquiry — AuraWeb Digital Agency',
    '===========================================',
    'Customer Name: ' + inquiry.fullName,
    'Business Email: ' + inquiry.email,
    'Company: ' + inquiry.company,
    'Requested Service: ' + inquiry.service,
    'Budget Range: ' + inquiry.budget,
    'Timeline: ' + inquiry.timeline,
    'Submission Date (UTC): ' + inquiry.submittedAt,
    '',
    'Project Description:',
    inquiry.description,
  ].join('\n');
}

function doGet() {
  return jsonResponse({ ok: false, error: 'Method not allowed' });
}

function doPost(e) {
  try {
    // 1. Validate POST payload presence and size
    if (!e || !e.postData || typeof e.postData.contents !== 'string') {
      return jsonResponse({ ok: false, error: 'Malformed request' });
    }

    var rawContents = e.postData.contents.trim();
    if (!rawContents || rawContents.length > MAX_PAYLOAD_CHARS) {
      return jsonResponse({ ok: false, error: 'Invalid payload size' });
    }

    if (e.postData.type && e.postData.type.toLowerCase().indexOf('json') === -1) {
      return jsonResponse({ ok: false, error: 'Unsupported content type' });
    }

    var payload;
    try {
      payload = JSON.parse(rawContents);
    } catch (_parseErr) {
      return jsonResponse({ ok: false, error: 'Invalid JSON' });
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return jsonResponse({ ok: false, error: 'Invalid payload structure' });
    }

    // 2. Mandatory SHARED_SECRET validation (reject when missing or mismatched)
    var scriptProps = PropertiesService.getScriptProperties();
    var expectedSecret = (scriptProps.getProperty('SHARED_SECRET') || '').trim();
    var providedSecret = typeof payload.secret === 'string' ? payload.secret.trim() : '';

    if (!expectedSecret || !providedSecret || !constantTimeEqual(providedSecret, expectedSecret)) {
      return jsonResponse({ ok: false, error: 'Unauthorized' });
    }

    // 3. Validate top-level subject, text, and html envelope fields sent by api/contact.js
    if (typeof payload.subject !== 'string' || !payload.subject.trim() || payload.subject.length > 200 || HEADER_INJECTION_REGEX.test(payload.subject)) {
      return jsonResponse({ ok: false, error: 'Invalid subject' });
    }

    if (typeof payload.text !== 'string' || !payload.text.trim() || payload.text.length > 10000) {
      return jsonResponse({ ok: false, error: 'Invalid text body' });
    }

    if (typeof payload.html !== 'string' || !payload.html.trim() || payload.html.length > 20000) {
      return jsonResponse({ ok: false, error: 'Invalid html body' });
    }

    // 4. Independently validate all inquiry fields
    var inquiryResult = validateInquiryFields(payload.inquiry);
    if (!inquiryResult.ok) {
      return jsonResponse({ ok: false, error: inquiryResult.error });
    }

    var inquiry = inquiryResult.data;

    // 5. Resolve and verify recipient email
    var configuredRecipient = (scriptProps.getProperty('RECIPIENT_EMAIL') || DEFAULT_RECIPIENT_EMAIL).trim();
    if (!EMAIL_REGEX.test(configuredRecipient) || HEADER_INJECTION_REGEX.test(configuredRecipient)) {
      return jsonResponse({ ok: false, error: 'Delivery configuration error' });
    }

    // 6. Always construct escaped HTML & plain text from validated inquiry fields
    var safeSubject = '[New Project Inquiry] ' + inquiry.service + ' — ' + inquiry.fullName;
    var safeTextBody = buildSafeTextBody(inquiry);
    var safeHtmlBody = buildSafeHtmlBody(inquiry);

    MailApp.sendEmail({
      to: configuredRecipient,
      replyTo: inquiry.email,
      subject: safeSubject,
      body: safeTextBody,
      htmlBody: safeHtmlBody,
    });

    return jsonResponse({ ok: true });
  } catch (_err) {
    return jsonResponse({ ok: false, error: 'Send failed' });
  }
}
