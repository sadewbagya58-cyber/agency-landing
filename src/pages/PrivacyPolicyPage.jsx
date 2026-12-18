import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export const PrivacyPolicyPage = () => {
  usePageMeta({
    title: 'Privacy Policy | AuraWeb Digital Agency',
    description:
      'Privacy Policy for AuraWeb Digital Agency explaining inquiry form data collection, email notification handling, third-party services, retention, and user rights.',
    path: '/privacy-policy',
  });

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
          Legal Documentation
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight mb-3">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-text-secondary mb-10">
          Effective Date: December 18, 2026 &middot; {SITE_CONFIG.brandFullName}
        </p>

        <div className="surface-card rounded-2xl p-7 sm:p-10 space-y-8 text-sm sm:text-base text-text-secondary leading-relaxed">
          <section aria-labelledby="pp-overview">
            <h2 id="pp-overview" className="text-lg font-bold text-text-primary mb-2.5">
              1. Overview &amp; Scope
            </h2>
            <p>
              This Privacy Policy explains how {SITE_CONFIG.brandFullName} (&ldquo;AuraWeb,&rdquo;
              &ldquo;we,&rdquo; or &ldquo;us&rdquo;) handles information collected through{' '}
              <span className="text-text-primary font-mono text-xs">{SITE_CONFIG.domain}</span>.
              We aim to collect only the minimum information needed to evaluate and respond to
              project inquiries.
            </p>
          </section>

          <section aria-labelledby="pp-collection">
            <h2 id="pp-collection" className="text-lg font-bold text-text-primary mb-2.5">
              2. Information Collected Through the Contact Form
            </h2>
            <p className="mb-3">
              When you submit a project inquiry on our{' '}
              <Link to="/contact" className="text-accent-secondary underline underline-offset-4 hover:text-text-primary transition-colors">
                Contact page
              </Link>
              , we collect the information you choose to enter:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Full name and business email address (required to identify and reply to you).</li>
              <li>Company or organization name (optional).</li>
              <li>
                Project parameters: service category, estimated budget range, target timeline, and
                project description.
              </li>
              <li>
                Anti-spam verification signals: a hidden honeypot field and, when enabled in the
                active deployment, a Cloudflare Turnstile verification token.
              </li>
            </ul>
          </section>

          <section aria-labelledby="pp-usage">
            <h2 id="pp-usage" className="text-lg font-bold text-text-primary mb-2.5">
              3. How Submitted Information Is Used
            </h2>
            <p>
              Submitted inquiry information is used solely to review your project requirements,
              prepare technical or scope feedback, and communicate with you regarding a potential
              engagement. We do not sell, rent, or trade inquiry data, and we do not add visitors
              to automated marketing mailing lists.
            </p>
          </section>

          <section aria-labelledby="pp-email">
            <h2 id="pp-email" className="text-lg font-bold text-text-primary mb-2.5">
              4. Email Notification &amp; Communication Handling
            </h2>
            <p className="mb-3">
              When the serverless contact API (<code className="font-mono text-xs">/api/contact</code>)
              is configured with an active email relay, validated inquiries are formatted into a
              notification email and delivered to AuraWeb&apos;s designated internal inquiry inbox
              with your email set as the reply-to address. The server does not send automated
              confirmation emails back to submitters.
            </p>
            <p>
              In environments where automated email delivery is unconfigured or unavailable, your
              submission is not stored on a server; instead, the browser formats your validated
              project brief locally so you may choose to send it via WhatsApp or copy it manually.
            </p>
          </section>

          <section aria-labelledby="pp-third-party">
            <h2 id="pp-third-party" className="text-lg font-bold text-text-primary mb-2.5">
              5. Third-Party Services &amp; External Links
            </h2>
            <p className="mb-3">
              Depending on the active deployment configuration, the following third-party services
              may process requests or communications:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-text-primary">Hosting &amp; Serverless Runtime:</strong>{' '}
                Vercel (serves static website assets and executes the contact API endpoint when
                deployed).
              </li>
              <li>
                <strong className="text-text-primary">Email Notification Relay:</strong> Resend or
                Google Apps Script / Gmail (when configured on the server to deliver internal
                inquiry notifications).
              </li>
              <li>
                <strong className="text-text-primary">Spam &amp; Bot Protection:</strong> Cloudflare
                Turnstile (only when a public Turnstile site key is configured on the Contact page).
              </li>
              <li>
                <strong className="text-text-primary">External Links &amp; Messaging:</strong>{' '}
                Direct links to WhatsApp, LinkedIn, Dribbble, live portfolio websites, and an
                optional scheduling link (such as Cal.com or Calendly, if configured). External
                platforms are governed by their own privacy policies.
              </li>
            </ul>
          </section>

          <section aria-labelledby="pp-cookies">
            <h2 id="pp-cookies" className="text-lg font-bold text-text-primary mb-2.5">
              6. Cookies &amp; Browser Storage
            </h2>
            <p>
              This website does not use advertising cookies, does not run third-party behavioral
              analytics scripts, and does not persist contact form submissions in{' '}
              <code className="font-mono text-xs">localStorage</code> or{' '}
              <code className="font-mono text-xs">sessionStorage</code>. All typography assets are
              self-hosted directly from the site origin. If Cloudflare Turnstile is enabled,
              Cloudflare may use strictly necessary technical checks or cookies solely to verify
              automated bot traffic.
            </p>
          </section>

          <section aria-labelledby="pp-retention">
            <h2 id="pp-retention" className="text-lg font-bold text-text-primary mb-2.5">
              7. Data Retention &amp; Deletion Practices
            </h2>
            <p>
              AuraWeb does not maintain a persistent website database of contact form entries.
              Inquiries delivered to our email inbox or WhatsApp are retained only as long as
              reasonably needed to respond to your request, manage active project discussions, or
              keep ordinary business records. You may request deletion of your inquiry
              correspondence at any time using the contact methods below.
            </p>
          </section>

          <section aria-labelledby="pp-security">
            <h2 id="pp-security" className="text-lg font-bold text-text-primary mb-2.5">
              8. Security Limitations
            </h2>
            <p>
              We apply input validation, HTML escaping on email notifications, server-side secret
              isolation, HTTPS transport, and best-effort per-instance request throttling. However,
              no method of internet transmission or third-party email/messaging relay is completely
              immune to security risks or service outages. Please avoid sending sensitive passwords,
              financial credentials, or confidential secrets through the initial inquiry form.
            </p>
          </section>

          <section aria-labelledby="pp-rights">
            <h2 id="pp-rights" className="text-lg font-bold text-text-primary mb-2.5">
              9. Your Privacy Rights &amp; Contact Information
            </h2>
            <p className="mb-4">
              You may contact us to request access to, correction of, or deletion of inquiry
              communications you have sent to us, or to ask questions about this Privacy Policy.
            </p>
            <div className="rounded-xl bg-bg-primary/90 border border-white/[0.08] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-semibold text-text-primary">{SITE_CONFIG.brandFullName}</p>
                <p className="text-xs text-text-secondary">
                  WhatsApp Direct: {SITE_CONFIG.whatsappDisplay}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle size={14} /> WhatsApp
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-primary hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                >
                  Contact Form <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
};
