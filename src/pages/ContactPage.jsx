import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  MessageCircle,
  Send,
} from 'lucide-react';
import { CONTACT_FORM_OPTIONS } from '../data/company';
import { SITE_CONFIG } from '../data/siteConfig';
import { TurnstileWidget } from '../components/TurnstileWidget';
import { usePageMeta } from '../hooks/usePageMeta';
import { cn } from '../utils/cn';

const INITIAL_STATE = {
  fullName: '',
  email: '',
  company: '',
  service: null,
  budget: '',
  timeline: '',
  description: '',
  websiteHoneypot: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactPage = () => {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') || '';
  const validRequestedService = CONTACT_FORM_OPTIONS.services.includes(requestedService)
    ? requestedService
    : '';

  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  // 'idle' | 'submitting' | 'sent' | 'unavailable' | 'error'
  const [submitState, setSubmitState] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [lastSubmittedFingerprint, setLastSubmittedFingerprint] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedService = formData.service ?? validRequestedService;
  const turnstileConfigured = Boolean(SITE_CONFIG.turnstileSiteKey);

  usePageMeta({
    title: 'Contact & Start a Project | AuraWeb Digital Agency',
    description:
      'Submit a structured project inquiry for Business Website Development, Custom Web Applications, or SaaS Platform Engineering.',
    path: '/contact',
  });

  const handleTurnstileTokenChange = useCallback((token) => {
    setTurnstileToken(token);
    if (token) {
      setErrors((prev) => ({ ...prev, turnstile: '' }));
    }
  }, []);

  const validate = () => {
    const nextErrors = {};

    const fullName = formData.fullName.trim();
    const email = formData.email.trim();
    const company = formData.company.trim();
    const description = formData.description.trim();

    if (fullName.length < 2 || fullName.length > 100) {
      nextErrors.fullName = 'Please enter your full name (2–100 characters).';
    }
    if (!email || email.length > 160 || !EMAIL_REGEX.test(email)) {
      nextErrors.email = 'Please enter a valid business email address.';
    }
    if (company.length > 120) {
      nextErrors.company = 'Company name must be 120 characters or fewer.';
    }
    if (!selectedService) {
      nextErrors.service = 'Please select the service required.';
    }
    if (!formData.budget) {
      nextErrors.budget = 'Please select an estimated budget range.';
    }
    if (!formData.timeline) {
      nextErrors.timeline = 'Please select a target timeline.';
    }
    if (description.length < 20 || description.length > 3000) {
      nextErrors.description = 'Please describe your project (20–3,000 characters).';
    }
    if (turnstileConfigured && !turnstileToken) {
      nextErrors.turnstile = 'Please complete the security verification check.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const buildBriefText = () => {
    return [
      'AuraWeb Digital Agency — Project Inquiry',
      `Name: ${formData.fullName.trim()}`,
      `Business Email: ${formData.email.trim()}`,
      `Company: ${formData.company.trim() || 'Not specified'}`,
      `Service Required: ${selectedService}`,
      `Budget Range: ${formData.budget}`,
      `Timeline: ${formData.timeline}`,
      `Project Description: ${formData.description.trim()}`,
    ].join('\n');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitState === 'submitting') return;

    setStatusMessage('');

    // Honeypot spam check
    if (formData.websiteHoneypot.trim() !== '') {
      setSubmitState('error');
      setStatusMessage('Unable to validate submission. Please refresh and try again.');
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState('error');
      setStatusMessage('Please review the highlighted fields before continuing.');
      return;
    }

    const payload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      service: selectedService,
      budget: formData.budget,
      timeline: formData.timeline,
      description: formData.description.trim(),
      website: formData.websiteHoneypot,
      turnstileToken,
    };

    const fingerprint = JSON.stringify({
      fullName: payload.fullName,
      email: payload.email,
      service: payload.service,
      description: payload.description,
    });

    if (lastSubmittedFingerprint === fingerprint && submitState === 'sent') {
      setStatusMessage('This inquiry has already been submitted. Thank you!');
      return;
    }

    setSubmitState('submitting');

    try {
      const response = await fetch(SITE_CONFIG.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type') || '';
      const result = contentType.includes('application/json') ? await response.json() : null;

      if (response.ok && result?.ok) {
        setLastSubmittedFingerprint(fingerprint);
        setSubmitState('sent');
        setStatusMessage(
          result.message || 'Your project inquiry has been delivered to the AuraWeb team.'
        );
        if (turnstileConfigured) {
          setTurnstileToken('');
          setTurnstileResetKey((k) => k + 1);
        }
        return;
      }

      if (response.status === 400 && result?.errors) {
        setErrors(result.errors);
        setSubmitState('error');
        setStatusMessage(result.message || 'Please review the highlighted fields.');
        if (turnstileConfigured) {
          setTurnstileToken('');
          setTurnstileResetKey((k) => k + 1);
        }
        return;
      }

      if (
        response.status === 400 &&
        (result?.code === 'TURNSTILE_REQUIRED' || result?.code === 'TURNSTILE_FAILED')
      ) {
        setErrors((prev) => ({
          ...prev,
          turnstile: result.message || 'Security verification failed. Please retry.',
        }));
        setTurnstileToken('');
        setTurnstileResetKey((k) => k + 1);
        setSubmitState('error');
        setStatusMessage(result.message);
        return;
      }

      if (response.status === 429) {
        setSubmitState('error');
        setStatusMessage(
          result?.message || 'Too many inquiry attempts. Please wait a few minutes and try again.'
        );
        return;
      }

      // 503 EMAIL_NOT_CONFIGURED, 404 static preview, or 502 upstream unavailable -> honest fallback
      if (turnstileConfigured) {
        setTurnstileToken('');
        setTurnstileResetKey((k) => k + 1);
      }
      setSubmitState('unavailable');
      setStatusMessage(
        result?.message ||
          'Electronic email delivery is not configured or unavailable on this server right now. Your inquiry was not emailed—please send your prepared brief via WhatsApp or copy it below.'
      );
    } catch {
      setSubmitState('unavailable');
      setStatusMessage(
        'Could not reach the inquiry server. Your inquiry was not delivered electronically—please send your prepared brief via WhatsApp or copy it below.'
      );
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_STATE);
    setErrors({});
    setTurnstileToken('');
    setTurnstileResetKey((k) => k + 1);
    setSubmitState('idle');
    setStatusMessage('');
  };

  return (
    <>
      <section className="py-16 lg:py-24 border-b border-white/[0.08] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Start a Project
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-tight mb-5">
              Tell Us About Your Project.
            </h1>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
              Share your business goals, scope, budget range, and timeline so we can prepare a
              focused technical discussion.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Guidance, WhatsApp & Optional Discovery Call */}
          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card rounded-2xl p-6">
              <h2 className="text-lg font-bold text-text-primary mb-3">Direct Inquiry Channel</h2>
              <p className="text-sm text-text-secondary leading-relaxed mb-5">
                Prefer to message directly? Connect with AuraWeb via our verified WhatsApp channel
                for quick project questions or brief sharing.
              </p>
              <a
                href={SITE_CONFIG.buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#15803D] hover:bg-[#166534] text-white px-5 py-3 rounded-lg text-sm font-semibold transition-colors"
              >
                <MessageCircle size={17} /> Message on WhatsApp ({SITE_CONFIG.whatsappDisplay})
              </a>
            </div>

            {/* Configurable Discovery Call Card */}
            <div className="surface-card rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2.5">
                <Calendar size={18} className="text-accent-secondary shrink-0" />
                <h2 className="text-base font-bold text-text-primary">Discovery Call Scheduling</h2>
              </div>
              {SITE_CONFIG.discoveryCallUrl ? (
                <>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Schedule a 1-on-1 discovery call in your local timezone to review technical
                    requirements and project scope.
                  </p>
                  <a
                    href={SITE_CONFIG.discoveryCallUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Book a Discovery Call <ExternalLink size={14} />
                  </a>
                </>
              ) : (
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  Calendar booking integration (Cal.com / Calendly) is ready for activation once a
                  booking URL is configured via{' '}
                  <code className="font-mono text-text-primary">VITE_DISCOVERY_CALL_URL</code>.
                  Please use the project inquiry form or WhatsApp in the meantime.
                </p>
              )}
            </div>

            <div className="surface-card rounded-2xl p-6 space-y-2.5">
              <div className="flex items-start gap-2.5 text-accent-secondary">
                <Info size={18} className="shrink-0 mt-0.5" />
                <h3 className="text-sm font-semibold text-text-primary">
                  Electronic Delivery &amp; Fallback
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Submitted inquiries route through our serverless validation API (
                <code className="font-mono text-text-primary">{SITE_CONFIG.contactEndpoint}</code>
                ). If automated email delivery is not configured in the active environment, your
                validated brief is presented cleanly for instant WhatsApp dispatch.
              </p>
            </div>
          </div>

          {/* Right Structured Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8 lg:p-10">
              {submitState === 'sent' ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3 text-emerald-400">
                    <CheckCircle2 size={24} className="shrink-0 mt-0.5" />
                    <div>
                      <h2 className="text-xl font-bold text-text-primary">
                        Project Inquiry Delivered
                      </h2>
                      <p className="text-sm text-text-secondary mt-1">{statusMessage}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={SITE_CONFIG.buildWhatsAppUrl(buildBriefText())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white px-5 py-3 rounded-lg text-sm font-semibold transition-colors"
                    >
                      <MessageCircle size={16} /> Also Message on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-sm font-medium bg-surface-hover hover:bg-white/10 text-text-primary border border-white/[0.12] transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : submitState === 'unavailable' ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 flex items-start gap-3 text-sm text-amber-200">
                    <AlertCircle size={20} className="shrink-0 mt-0.5 text-amber-300" />
                    <div>
                      <h2 className="font-bold text-text-primary text-base">
                        Electronic Email Delivery Not Configured / Unavailable
                      </h2>
                      <p className="text-xs sm:text-sm text-amber-100/90 mt-1">{statusMessage}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">
                      Your Validated Project Brief
                    </p>
                    <pre className="rounded-xl bg-bg-primary border border-white/[0.08] p-4 text-xs font-mono text-text-primary whitespace-pre-wrap leading-relaxed">
                      {buildBriefText()}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={SITE_CONFIG.buildWhatsAppUrl(buildBriefText())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
                    >
                      <MessageCircle size={16} /> Send Brief via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center justify-center gap-2 bg-surface-hover hover:bg-white/10 text-text-primary border border-white/[0.12] px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      {copied ? 'Copied Brief' : 'Copy Project Brief'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitState('idle')}
                      className="inline-flex items-center justify-center px-4 py-3 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot anti-spam field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website-hp">Leave this field empty</label>
                    <input
                      id="contact-website-hp"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.websiteHoneypot}
                      onChange={handleChange('websiteHoneypot')}
                    />
                  </div>

                  {submitState === 'error' && statusMessage && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 flex items-start gap-2.5 text-sm text-red-300"
                    >
                      <AlertCircle size={18} className="shrink-0 mt-0.5" />
                      <span>{statusMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-sm font-medium text-text-primary mb-2"
                      >
                        Full Name <span className="text-accent-secondary">*</span>
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        required
                        maxLength={100}
                        value={formData.fullName}
                        onChange={handleChange('fullName')}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                        className={cn(
                          'w-full px-4 py-3 rounded-lg surface-input text-sm',
                          errors.fullName && 'border-red-500/70'
                        )}
                        placeholder="Alex Morgan"
                      />
                      {errors.fullName && (
                        <p id="error-full-name" className="text-xs text-red-400 mt-1.5">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-text-primary mb-2"
                      >
                        Business Email <span className="text-accent-secondary">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={160}
                        value={formData.email}
                        onChange={handleChange('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className={cn(
                          'w-full px-4 py-3 rounded-lg surface-input text-sm',
                          errors.email && 'border-red-500/70'
                        )}
                        placeholder="alex@company.com"
                      />
                      {errors.email && (
                        <p id="error-email" className="text-xs text-red-400 mt-1.5">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-medium text-text-primary mb-2"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        maxLength={120}
                        value={formData.company}
                        onChange={handleChange('company')}
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? 'error-company' : undefined}
                        className={cn(
                          'w-full px-4 py-3 rounded-lg surface-input text-sm',
                          errors.company && 'border-red-500/70'
                        )}
                        placeholder="Company Ltd."
                      />
                      {errors.company && (
                        <p id="error-company" className="text-xs text-red-400 mt-1.5">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-text-primary mb-2"
                      >
                        Service Required <span className="text-accent-secondary">*</span>
                      </label>
                      <select
                        id="contact-service"
                        required
                        value={selectedService}
                        onChange={handleChange('service')}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'error-service' : undefined}
                        className={cn(
                          'w-full px-4 py-3 rounded-lg surface-input text-sm',
                          errors.service && 'border-red-500/70'
                        )}
                      >
                        <option value="">Select a service...</option>
                        {CONTACT_FORM_OPTIONS.services.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p id="error-service" className="text-xs text-red-400 mt-1.5">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-sm font-medium text-text-primary mb-2"
                      >
                        Budget Range <span className="text-accent-secondary">*</span>
                      </label>
                      <select
                        id="contact-budget"
                        required
                        value={formData.budget}
                        onChange={handleChange('budget')}
                        aria-invalid={Boolean(errors.budget)}
                        aria-describedby={errors.budget ? 'error-budget' : undefined}
                        className={cn(
                          'w-full px-4 py-3 rounded-lg surface-input text-sm',
                          errors.budget && 'border-red-500/70'
                        )}
                      >
                        <option value="">Select budget range...</option>
                        {CONTACT_FORM_OPTIONS.budgets.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p id="error-budget" className="text-xs text-red-400 mt-1.5">
                          {errors.budget}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-timeline"
                        className="block text-sm font-medium text-text-primary mb-2"
                      >
                        Project Timeline <span className="text-accent-secondary">*</span>
                      </label>
                      <select
                        id="contact-timeline"
                        required
                        value={formData.timeline}
                        onChange={handleChange('timeline')}
                        aria-invalid={Boolean(errors.timeline)}
                        aria-describedby={errors.timeline ? 'error-timeline' : undefined}
                        className={cn(
                          'w-full px-4 py-3 rounded-lg surface-input text-sm',
                          errors.timeline && 'border-red-500/70'
                        )}
                      >
                        <option value="">Select timeline...</option>
                        {CONTACT_FORM_OPTIONS.timelines.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.timeline && (
                        <p id="error-timeline" className="text-xs text-red-400 mt-1.5">
                          {errors.timeline}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-description"
                      className="block text-sm font-medium text-text-primary mb-2"
                    >
                      Project Description <span className="text-accent-secondary">*</span>
                    </label>
                    <textarea
                      id="contact-description"
                      rows={5}
                      required
                      maxLength={3000}
                      value={formData.description}
                      onChange={handleChange('description')}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? 'error-description' : undefined}
                      className={cn(
                        'w-full px-4 py-3 rounded-lg surface-input text-sm resize-y',
                        errors.description && 'border-red-500/70'
                      )}
                      placeholder="Outline your key objectives, workflows, integrations, or target features..."
                    />
                    {errors.description && (
                      <p id="error-description" className="text-xs text-red-400 mt-1.5">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <TurnstileWidget
                      siteKey={SITE_CONFIG.turnstileSiteKey}
                      resetKey={turnstileResetKey}
                      onTokenChange={handleTurnstileTokenChange}
                    />
                    {errors.turnstile && (
                      <p className="text-xs text-red-400">{errors.turnstile}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    className="w-full inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-blue-500 text-white py-3.5 px-6 rounded-lg font-semibold text-base transition-colors disabled:opacity-60"
                  >
                    <Send size={16} />
                    {submitState === 'submitting' ? 'Sending Inquiry...' : 'Submit Project Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
