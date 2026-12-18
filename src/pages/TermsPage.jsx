import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export const TermsPage = () => {
  usePageMeta({
    title: 'Terms & Conditions | AuraWeb Digital Agency',
    description:
      'Terms & Conditions governing use of the AuraWeb Digital Agency website, project inquiries, scope, intellectual property, and service agreements.',
    path: '/terms',
  });

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
          Legal Documentation
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight mb-3">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs font-mono text-text-secondary mb-10">
          Effective Date: December 18, 2026 &middot; {SITE_CONFIG.brandFullName}
        </p>

        <div className="surface-card rounded-2xl p-7 sm:p-10 space-y-8 text-sm sm:text-base text-text-secondary leading-relaxed">
          <section aria-labelledby="tc-usage">
            <h2 id="tc-usage" className="text-lg font-bold text-text-primary mb-2.5">
              1. Website Usage &amp; Acceptance
            </h2>
            <p>
              By accessing{' '}
              <span className="text-text-primary font-mono text-xs">{SITE_CONFIG.domain}</span>,
              you agree to use this website solely for lawful informational evaluation and genuine
              business inquiries. You must not attempt to disrupt service availability, bypass rate
              limiting or anti-spam checks, submit automated spam, or probe server infrastructure.
            </p>
          </section>

          <section aria-labelledby="tc-agreements">
            <h2 id="tc-agreements" className="text-lg font-bold text-text-primary mb-2.5">
              2. Services &amp; Project Agreements
            </h2>
            <p>
              AuraWeb provides business website development, custom web application engineering, and
              SaaS platform development services. Submitting a project inquiry on this website or
              communicating via WhatsApp does not create a binding service contract. Every client
              engagement is governed strictly by a separate written project proposal, statement of
              work, or service agreement confirmed by both parties.
            </p>
          </section>

          <section aria-labelledby="tc-pricing">
            <h2 id="tc-pricing" className="text-lg font-bold text-text-primary mb-2.5">
              3. Quotes, Pricing &amp; Payment Arrangements
            </h2>
            <p>
              Budget ranges shown on the Contact page are non-binding planning indicators only.
              Formal quotes are issued after reviewing detailed project requirements. Final fees,
              currency, milestone schedules, deposits, and payment terms are specified in each
              project&apos;s written agreement and invoice. Where applicable, project work begins
              following written approval and any initial payment terms set out in that agreement.
            </p>
          </section>

          <section aria-labelledby="tc-scope">
            <h2 id="tc-scope" className="text-lg font-bold text-text-primary mb-2.5">
              4. Project Scope &amp; Revisions
            </h2>
            <p>
              Deliverables, review milestones, and included revision cycles are defined within the
              approved project scope. Feature additions, architectural changes, or third-party
              integrations requested outside the agreed scope require written change approval and may
              affect timeline and pricing.
            </p>
          </section>

          <section aria-labelledby="tc-ip">
            <h2 id="tc-ip" className="text-lg font-bold text-text-primary mb-2.5">
              5. Intellectual Property
            </h2>
            <p>
              The AuraWeb brand name, logo mark, written copy, and website source architecture
              remain the intellectual property of {SITE_CONFIG.brandFullName}. Third-party product
              names, trademarks, and external live showcase brands remain the property of their
              respective owners. Ownership or licensing of custom code and deliverables built for a
              client engagement is governed by the terms of the applicable written client agreement,
              subject to full settlement of agreed fees.
            </p>
          </section>

          <section aria-labelledby="tc-third-party">
            <h2 id="tc-third-party" className="text-lg font-bold text-text-primary mb-2.5">
              6. Third-Party Services &amp; External Links
            </h2>
            <p>
              This website links to external websites (including live portfolio deployments,
              WhatsApp, LinkedIn, Dribbble, and optional scheduling tools) and may integrate
              third-party hosting, email, or bot-verification providers. AuraWeb does not control
              and is not responsible for the uptime, content, or policies of third-party
              platforms.
            </p>
          </section>

          <section aria-labelledby="tc-liability">
            <h2 id="tc-liability" className="text-lg font-bold text-text-primary mb-2.5">
              7. Limitation of Liability
            </h2>
            <p>
              This website and its informational materials are provided on an &ldquo;as is&rdquo;
              and &ldquo;as available&rdquo; basis without warranties of uninterrupted operation or
              error-free availability. To the maximum extent permitted by applicable law,{' '}
              {SITE_CONFIG.brandFullName} shall not be liable for any indirect, incidental,
              consequential, or special damages arising out of your access to or inability to use
              this website.
            </p>
          </section>

          <section aria-labelledby="tc-changes">
            <h2 id="tc-changes" className="text-lg font-bold text-text-primary mb-2.5">
              8. Changes to These Terms
            </h2>
            <p>
              We may revise these Terms &amp; Conditions from time to time to reflect operational,
              technical, or legal updates. Continued use of the website after updates are posted
              constitutes acceptance of the revised terms.
            </p>
          </section>

          <section aria-labelledby="tc-contact">
            <h2 id="tc-contact" className="text-lg font-bold text-text-primary mb-2.5">
              9. Contact Information
            </h2>
            <p className="mb-4">
              For questions regarding these Terms &amp; Conditions or prospective project terms,
              reach us via our Contact page or direct WhatsApp channel:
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
