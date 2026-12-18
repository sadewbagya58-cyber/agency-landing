# AuraWeb Contact, Spam Protection & Scheduling Setup Guide

This document explains how to configure the Phase 4 free-tier lead-generation integrations when ready to enable live email notifications, Cloudflare Turnstile, and discovery call booking.

---

## 1. Free Email Provider Comparison & Recommendation

| Criteria | **Resend Free Tier (Primary Recommended)** | **Google Apps Script Web App (Free Alternative)** | **EmailJS Free Tier** |
| :--- | :--- | :--- | :--- |
| **Free Quota** | 3,000 emails/month (100/day) | ~100 emails/day (`MailApp` consumer Gmail limit) | 200 emails/month |
| **Payment Card Required** | No | No | No |
| **Custom Domain Required?** | **No** for internal Gmail owner notifications (`onboarding@resend.dev` sends directly to the Resend account owner's verified Gmail). Yes only if sending *to external customers*. | **No** (sends via owner's own Gmail account) | **No** (OAuth link to Gmail) |
| **Gmail as Recipient** | Yes (`sadewbagya58@gmail.com`) | Yes (`sadewbagya58@gmail.com`) | Yes |
| **Secret Management** | Server-only `RESEND_API_KEY` inside `api/contact.js` | Server-only webhook URL + `GOOGLE_APPS_SCRIPT_SECRET` inside `api/contact.js` | Typically exposes public IDs in frontend bundle |
| **Reliability** | High transactional API reliability + delivery logs | Good for low volume; 1–3s cold starts; Google quota limits | Moderate; lower free cap (200/mo) |

### Why Resend (with Google Apps Script fallback) is Used
- `api/contact.js` keeps all secrets exclusively on the server (`process.env`).
- With `RESEND_API_KEY` (registered using `sadewbagya58@gmail.com`), Resend's `onboarding@resend.dev` sender delivers inquiry notifications directly to `sadewbagya58@gmail.com` at **$0 cost and zero domain DNS setup**.
- **Limitation:** Until `auraweb.lk` domain DNS verification (SPF/DKIM) is added on Resend, you must **not** send automated confirmation emails to customers (the backend intentionally only notifies `sadewbagya58@gmail.com`).

---

## 2. Service Classification (Required vs Optional)

- **Required for Automated Email Delivery (Free):**
  - **Resend** (`RESEND_API_KEY`) **OR** **Google Apps Script Web App** (`GOOGLE_APPS_SCRIPT_WEBHOOK_URL` + `GOOGLE_APPS_SCRIPT_SECRET`), deployed on a Node/Vercel serverless runtime (`/api/contact`).
  - `CONTACT_RECIPIENT_EMAIL=sadewbagya58@gmail.com` (server-side only).
- **Optional / Recommended (Free):**
  - **Cloudflare Turnstile** (`VITE_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`) for bot protection.
  - **Cal.com** or **Calendly** (`VITE_DISCOVERY_CALL_URL`) for free discovery call booking.
- **Always Working Without Configuration:**
  - Client-side validation, structured brief preparation, one-click WhatsApp dispatch, and clipboard copy remain 100% operational even if no backend or env vars are set.

---

## 3. Owner Configuration Steps

### Step A — Enable Email Notifications (Choose Resend OR Google Apps Script)
**Option 1: Resend (Recommended)**
1. Create a free account at `https://resend.com` using `sadewbagya58@gmail.com`.
2. Generate an API Key and add it in Vercel Project Settings → Environment Variables as `RESEND_API_KEY`.
3. Set `RESEND_FROM_EMAIL=AuraWeb Inquiries <onboarding@resend.dev>` and `CONTACT_RECIPIENT_EMAIL=sadewbagya58@gmail.com`.

**Option 2: Google Apps Script (Zero external API key)**
1. Open `https://script.google.com` under `sadewbagya58@gmail.com` and create a project using `docs/google-apps-script-template.gs`.
2. In Project Settings → Script Properties, add `SHARED_SECRET` (random 32-char string) and `RECIPIENT_EMAIL=sadewbagya58@gmail.com`.
3. Deploy as a **Web App** (`Execute as: Me`, `Who has access: Anyone`).
4. Add `GOOGLE_APPS_SCRIPT_WEBHOOK_URL` and `GOOGLE_APPS_SCRIPT_SECRET` in Vercel environment variables.

### Step B — Enable Cloudflare Turnstile (Optional Free Tier)
1. Create a free Turnstile widget in Cloudflare Dashboard (`auraweb.lk`, `www.auraweb.lk`, and any preview/localhost hostnames you want to test).
2. Add `VITE_TURNSTILE_SITE_KEY` (public) and `TURNSTILE_SECRET_KEY` (server-only) to Vercel Environment Variables (enable for both **Production** and **Preview** if testing on Preview).
3. *(Optional)* Set `TURNSTILE_ALLOWED_HOSTNAMES=auraweb.lk,www.auraweb.lk` in Production to enforce strict hostname matching on server-side Turnstile verification.

### Step C — Enable Preview Email Testing (Optional)
- In Vercel Project Settings → Environment Variables, `GOOGLE_APPS_SCRIPT_WEBHOOK_URL`, `GOOGLE_APPS_SCRIPT_SECRET`, and `CONTACT_RECIPIENT_EMAIL` must also have the **Preview** environment checkbox enabled if you want Preview deployments to deliver real test emails to `sadewbagya58@gmail.com`.
- Also verify that your deployed Google Apps Script Web App (`script.google.com`) matches the latest hardened code in `docs/google-apps-script-template.gs` with `SHARED_SECRET` set in Script Properties matching `GOOGLE_APPS_SCRIPT_SECRET`.

### Step C — Enable Discovery Call Scheduling (Optional Free Tier)
- **Cal.com Free (Recommended):** Unlimited event types, timezone detection, Google Calendar sync, no credit card.
- **Calendly Free:** 1 active event type, 1 calendar connection, timezone detection.
- Once created, set `VITE_DISCOVERY_CALL_URL=https://cal.com/<your-handle>/<event>` in environment variables.

---

## 4. Testing Locally

1. Copy `.env.example` to `.env.local` and fill in test values (never commit `.env.local`).
2. Run `npm run dev` to test frontend validation, honeypot, Turnstile widget rendering, and unconfigured/WhatsApp fallback.
3. To execute the serverless `/api/contact` function locally, run `vercel dev` (Vercel CLI) and submit a test inquiry on `/contact`.
4. Run `node --test tests/contactBackend.test.js` to run automated unit tests against `api/contact.js` and `api/contactValidation.js`.
