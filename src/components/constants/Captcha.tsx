import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface CaptchaProps {
  siteKey: string;
  onVerify: (token: string) => void;
  onError?: () => void;
  className?: string;
}

declare global {
  interface Window {
    grecaptcha?: any;
  }
}

const Captcha = ({ siteKey, onVerify, onError, className }: CaptchaProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const renderedRef = useRef(false); // ✅ CRITICAL FIX

  useEffect(() => {
    const renderCaptcha = () => {
      if (
        !window.grecaptcha ||
        !containerRef.current ||
        renderedRef.current // ✅ prevent double render
      ) {
        return;
      }

      renderedRef.current = true;

      widgetIdRef.current = window.grecaptcha.render(containerRef.current, {
        sitekey: siteKey,
        size: 'normal',
        callback: (token: string) => {
          onVerify(token);
        },
        "expired-callback": () => {
          onError?.();
        },
        "error-callback": () => {
          onError?.();
        },
      });
    };

    if (window.grecaptcha) {
      renderCaptcha();
    } else {
      const interval = setInterval(() => {
        if (window.grecaptcha) {
          clearInterval(interval);
          renderCaptcha();
        }
      }, 100);

      return () => clearInterval(interval);
    }

    return () => {
      // ⚠️ Do NOT reset here (causes loops)
    };
  }, [siteKey, onVerify, onError]);

  return <div ref={containerRef} className={cn("flex justify-center", className)} />;
};

export default Captcha;
