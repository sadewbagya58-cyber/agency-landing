import test from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler } from '../api/contact.js';
import { createRateLimiter, validateInquiryPayload } from '../api/contactValidation.js';

function createMockRes() {
  return {
    statusCode: 200,
    headers: {},
    body: '',
    setHeader(k, v) {
      this.headers[k.toLowerCase()] = v;
    },
    end(chunk) {
      this.body = chunk || '';
    },
    json() {
      return JSON.parse(this.body);
    },
  };
}

const VALID_PAYLOAD = {
  fullName: 'Jordan Lee',
  email: 'jordan@acme.example',
  company: 'Acme Operations Ltd',
  service: 'SaaS Platform Development',
  budget: '$5,000 – $10,000',
  timeline: '1–3 Months',
  description: 'We need a multi-tenant operations portal with role-based permissions and reporting.',
  website: '',
  turnstileToken: '',
};

test('rejects non-POST methods with 405', async () => {
  const handler = createContactHandler({ env: {}, rateLimiter: createRateLimiter() });
  const res = createMockRes();
  await handler({ method: 'GET', headers: {} }, res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.json().code, 'METHOD_NOT_ALLOWED');
});

test('rejects empty and invalid fields with 400 VALIDATION_ERROR', async () => {
  const handler = createContactHandler({ env: {}, rateLimiter: createRateLimiter() });
  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '1.2.3.4' },
      body: { fullName: '', email: 'bad-email', description: 'short' },
    },
    res
  );
  assert.equal(res.statusCode, 400);
  const json = res.json();
  assert.equal(json.code, 'VALIDATION_ERROR');
  assert.ok(json.errors.fullName);
  assert.ok(json.errors.email);
  assert.ok(json.errors.description);
});

test('blocks honeypot spam submissions', () => {
  const result = validateInquiryPayload({ ...VALID_PAYLOAD, website: 'http://spam.invalid' });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'SPAM_DETECTED');
});

test('returns 503 EMAIL_NOT_CONFIGURED when no email provider env is set', async () => {
  const handler = createContactHandler({ env: {}, rateLimiter: createRateLimiter() });
  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '1.2.3.5' },
      body: VALID_PAYLOAD,
    },
    res
  );
  assert.equal(res.statusCode, 503);
  assert.equal(res.json().code, 'EMAIL_NOT_CONFIGURED');
});

test('rejects invalid Turnstile token when TURNSTILE_SECRET_KEY is configured', async () => {
  const mockFetch = async () => ({
    ok: true,
    json: async () => ({ success: false }),
  });

  const handler = createContactHandler({
    env: { TURNSTILE_SECRET_KEY: 'test-secret', RESEND_API_KEY: 'test-resend' },
    fetchImpl: mockFetch,
    rateLimiter: createRateLimiter(),
  });

  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '1.2.3.6' },
      body: { ...VALID_PAYLOAD, turnstileToken: 'bad-token' },
    },
    res
  );
  assert.equal(res.statusCode, 400);
  assert.equal(res.json().code, 'TURNSTILE_FAILED');
});

test('delivers inquiry to sadewbagya58@gmail.com when Resend & Turnstile succeed (mocked)', async () => {
  let capturedResendBody = null;

  const mockFetch = async (url, options) => {
    if (url.includes('turnstile')) {
      return { ok: true, json: async () => ({ success: true }) };
    }
    if (url.includes('api.resend.com')) {
      capturedResendBody = JSON.parse(options.body);
      return { ok: true, json: async () => ({ id: 'mock_email_123' }) };
    }
    throw new Error('Unexpected URL: ' + url);
  };

  const handler = createContactHandler({
    env: {
      TURNSTILE_SECRET_KEY: 'test-secret',
      RESEND_API_KEY: 'test-resend',
      CONTACT_RECIPIENT_EMAIL: 'sadewbagya58@gmail.com',
    },
    fetchImpl: mockFetch,
    rateLimiter: createRateLimiter(),
  });

  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '1.2.3.7' },
      body: { ...VALID_PAYLOAD, turnstileToken: 'valid-token' },
    },
    res
  );

  assert.equal(res.statusCode, 200);
  assert.equal(res.json().ok, true);
  assert.deepEqual(capturedResendBody.to, ['sadewbagya58@gmail.com']);
  assert.equal(capturedResendBody.reply_to, VALID_PAYLOAD.email);
  assert.match(capturedResendBody.subject, /SaaS Platform Development/);
});

test('enforces per-IP rate limiting (429)', async () => {
  const limiter = createRateLimiter({ maxRequests: 2, windowMs: 60_000 });
  const handler = createContactHandler({ env: {}, rateLimiter: limiter });

  for (let i = 0; i < 2; i++) {
    const res = createMockRes();
    await handler({ method: 'POST', headers: { 'x-forwarded-for': '9.9.9.9' }, body: VALID_PAYLOAD }, res);
    assert.equal(res.statusCode, 503);
  }

  const blockedRes = createMockRes();
  await handler({ method: 'POST', headers: { 'x-forwarded-for': '9.9.9.9' }, body: VALID_PAYLOAD }, blockedRes);
  assert.equal(blockedRes.statusCode, 429);
  assert.equal(blockedRes.json().code, 'RATE_LIMITED');
});

test('Google Apps Script: HTTP 200 with { ok: true } succeeds', async () => {
  let capturedBody = null;

  const mockFetch = async (_url, options) => {
    capturedBody = JSON.parse(options.body);
    return {
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ ok: true }),
    };
  };

  const handler = createContactHandler({
    env: {
      GOOGLE_APPS_SCRIPT_WEBHOOK_URL: 'https://script.google.com/macros/s/mock/exec',
      GOOGLE_APPS_SCRIPT_SECRET: 'gas-secret-123',
    },
    fetchImpl: mockFetch,
    rateLimiter: createRateLimiter(),
  });

  const res = createMockRes();
  await handler(
    { method: 'POST', headers: { 'x-forwarded-for': '2.2.2.1' }, body: VALID_PAYLOAD },
    res
  );

  assert.equal(res.statusCode, 200);
  assert.equal(res.json().ok, true);
  assert.equal(capturedBody.secret, 'gas-secret-123');
  assert.equal(capturedBody.inquiry.email, VALID_PAYLOAD.email);
});

test('Google Apps Script: HTTP 200 with { ok: false } fails delivery with 502', async () => {
  const mockFetch = async () => ({
    ok: true,
    status: 200,
    text: async () => JSON.stringify({ ok: false, error: 'Unauthorized' }),
  });

  const handler = createContactHandler({
    env: {
      GOOGLE_APPS_SCRIPT_WEBHOOK_URL: 'https://script.google.com/macros/s/mock/exec',
      GOOGLE_APPS_SCRIPT_SECRET: 'wrong-secret',
    },
    fetchImpl: mockFetch,
    rateLimiter: createRateLimiter(),
  });

  const res = createMockRes();
  await handler(
    { method: 'POST', headers: { 'x-forwarded-for': '2.2.2.2' }, body: VALID_PAYLOAD },
    res
  );

  assert.equal(res.statusCode, 502);
  assert.equal(res.json().ok, false);
  assert.equal(res.json().code, 'EMAIL_DELIVERY_FAILED');
});

test('Google Apps Script: invalid JSON response fails delivery with 502', async () => {
  const mockFetch = async () => ({
    ok: true,
    status: 200,
    text: async () => '<html><body>Google Apps Script Error</body></html>',
  });

  const handler = createContactHandler({
    env: {
      GOOGLE_APPS_SCRIPT_WEBHOOK_URL: 'https://script.google.com/macros/s/mock/exec',
      GOOGLE_APPS_SCRIPT_SECRET: 'gas-secret-123',
    },
    fetchImpl: mockFetch,
    rateLimiter: createRateLimiter(),
  });

  const res = createMockRes();
  await handler(
    { method: 'POST', headers: { 'x-forwarded-for': '2.2.2.3' }, body: VALID_PAYLOAD },
    res
  );

  assert.equal(res.statusCode, 502);
  assert.equal(res.json().ok, false);
  assert.equal(res.json().code, 'EMAIL_DELIVERY_FAILED');
});

test('Google Apps Script: network failure fails delivery with 502', async () => {
  const mockFetch = async () => {
    throw new Error('ECONNRESET');
  };

  const handler = createContactHandler({
    env: {
      GOOGLE_APPS_SCRIPT_WEBHOOK_URL: 'https://script.google.com/macros/s/mock/exec',
      GOOGLE_APPS_SCRIPT_SECRET: 'gas-secret-123',
    },
    fetchImpl: mockFetch,
    rateLimiter: createRateLimiter(),
  });

  const res = createMockRes();
  await handler(
    { method: 'POST', headers: { 'x-forwarded-for': '2.2.2.4' }, body: VALID_PAYLOAD },
    res
  );

  assert.equal(res.statusCode, 502);
  assert.equal(res.json().ok, false);
  assert.equal(res.json().code, 'EMAIL_DELIVERY_FAILED');
});

test('Turnstile: missing token returns 400 TURNSTILE_REQUIRED when secret is configured', async () => {
  const handler = createContactHandler({
    env: {
      TURNSTILE_SECRET_KEY: 'turnstile-secret-123',
      GOOGLE_APPS_SCRIPT_WEBHOOK_URL: 'https://script.google.com/macros/s/mock/exec',
    },
    rateLimiter: createRateLimiter(),
  });

  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '2.2.2.5', host: 'www.auraweb.lk' },
      body: VALID_PAYLOAD,
    },
    res
  );

  assert.equal(res.statusCode, 400);
  assert.equal(res.json().ok, false);
  assert.equal(res.json().code, 'TURNSTILE_REQUIRED');
});

test('Turnstile: expired or reused token (timeout-or-duplicate) returns 400 TURNSTILE_FAILED', async () => {
  const mockFetch = async () => ({
    ok: true,
    status: 200,
    json: async () => ({
      success: false,
      'error-codes': ['timeout-or-duplicate'],
    }),
  });

  const handler = createContactHandler({
    env: {
      TURNSTILE_SECRET_KEY: 'turnstile-secret-123',
      GOOGLE_APPS_SCRIPT_WEBHOOK_URL: 'https://script.google.com/macros/s/mock/exec',
    },
    fetchImpl: mockFetch,
    rateLimiter: createRateLimiter(),
  });

  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '2.2.2.6', host: 'www.auraweb.lk' },
      body: { ...VALID_PAYLOAD, turnstileToken: 'used-token-123' },
    },
    res
  );

  assert.equal(res.statusCode, 400);
  assert.equal(res.json().ok, false);
  assert.equal(res.json().code, 'TURNSTILE_FAILED');
  assert.match(res.json().message, /expired or was already used/i);
});

test('Turnstile: mismatched hostname returns 400 TURNSTILE_FAILED', async () => {
  const mockFetch = async () => ({
    ok: true,
    status: 200,
    json: async () => ({
      success: true,
      hostname: 'evil.example',
    }),
  });

  const handler = createContactHandler({
    env: {
      TURNSTILE_SECRET_KEY: 'turnstile-secret-123',
      GOOGLE_APPS_SCRIPT_WEBHOOK_URL: 'https://script.google.com/macros/s/mock/exec',
    },
    fetchImpl: mockFetch,
    rateLimiter: createRateLimiter(),
  });

  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '2.2.2.7', host: 'www.auraweb.lk' },
      body: { ...VALID_PAYLOAD, turnstileToken: 'token-wrong-host' },
    },
    res
  );

  assert.equal(res.statusCode, 400);
  assert.equal(res.json().ok, false);
  assert.equal(res.json().code, 'TURNSTILE_FAILED');
});
