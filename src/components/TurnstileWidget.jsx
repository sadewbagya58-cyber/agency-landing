import { useEffect, useRef, useState } from 'react';
import { ShieldAlert } from 'lucide-react';

const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

export const TurnstileWidget = ({ siteKey, resetKey = 0, onTokenChange }) => {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    if (!siteKey) return undefined;

    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !containerRef.current || !window.turnstile) return;
      if (widgetIdRef.current !== null) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore already removed widget
        }
        widgetIdRef.current = null;
      }

      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: 'dark',
        callback: (token) => onTokenChange(token),
        'expired-callback': () => onTokenChange(''),
        'error-callback': () => onTokenChange(''),
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existingScript = document.querySelector(`script[src="${TURNSTILE_SCRIPT_SRC}"]`);
      const script = existingScript || document.createElement('script');

      const handleLoad = () => renderWidget();
      const handleError = () => {
        if (!cancelled) setLoadFailed(true);
      };

      script.addEventListener('load', handleLoad);
      script.addEventListener('error', handleError);

      if (!existingScript) {
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      return () => {
        cancelled = true;
        script.removeEventListener('load', handleLoad);
        script.removeEventListener('error', handleError);
        if (widgetIdRef.current !== null && window.turnstile) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore cleanup error
          }
          widgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (widgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup error
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, resetKey, onTokenChange]);

  if (!siteKey) {
    return (
      <div className="rounded-lg border border-white/[0.08] bg-bg-primary/70 px-4 py-3 flex items-start gap-2.5 text-xs text-text-secondary">
        <ShieldAlert size={15} className="text-text-secondary shrink-0 mt-0.5" />
        <span>
          Cloudflare Turnstile bot protection is awaiting site key configuration (
          <code className="font-mono text-text-primary">VITE_TURNSTILE_SITE_KEY</code>). Honeypot
          screening remains active.
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div ref={containerRef} />
      {loadFailed && (
        <p className="text-xs text-amber-300">
          Security verification widget failed to load. You can still use WhatsApp direct inquiry.
        </p>
      )}
    </div>
  );
};
