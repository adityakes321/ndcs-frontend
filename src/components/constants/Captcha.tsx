import { useEffect, useRef } from 'react';

interface CaptchaProps {
  onVerify: (token: string) => void;
  onError?: () => void;
  siteKey: string;
}

declare global {
  interface Window {
    turnstile: {
      render: (element: string | HTMLElement, options: any) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

const Captcha = ({ onVerify, onError, siteKey }: CaptchaProps) => {
  const captchaRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    const renderCaptcha = () => {
      if (window.turnstile && captchaRef.current) {
        widgetId.current = window.turnstile.render(captchaRef.current, {
          sitekey: siteKey,
          callback: onVerify,
          'error-callback': onError,
        });
      }
    };

    if (window.turnstile) {
      renderCaptcha();
    } else {
      const checkTurnstile = setInterval(() => {
        if (window.turnstile) {
          renderCaptcha();
          clearInterval(checkTurnstile);
        }
      }, 100);

      return () => clearInterval(checkTurnstile);
    }

    return () => {
      if (widgetId.current) {
        window.turnstile?.remove(widgetId.current);
      }
    };
  }, [siteKey, onVerify, onError]);

  return <div ref={captchaRef} />;
};

export default Captcha;