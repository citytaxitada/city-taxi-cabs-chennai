import { useEffect, useRef, useState } from "react";

interface ReCaptchaProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  onError?: () => void;
}

const RECAPTCHA_SITE_KEY = "6LcY8DwsAAAAAFZVPd6y_dxN1qQayVtSI1ij4Mwb";

declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void;
      render: (container: HTMLElement, options: {
        sitekey: string;
        callback: (token: string) => void;
        'expired-callback'?: () => void;
        'error-callback'?: () => void;
      }) => number;
      reset: (widgetId?: number) => void;
    };
    onRecaptchaLoad?: () => void;
  }
}

export const ReCaptcha = ({ onVerify, onExpire, onError }: ReCaptchaProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check if script already exists
    const existingScript = document.querySelector('script[src*="recaptcha"]');
    
    if (existingScript && window.grecaptcha) {
      setIsLoaded(true);
      return;
    }

    // Define callback for when reCAPTCHA loads
    window.onRecaptchaLoad = () => {
      setIsLoaded(true);
    };

    // Load the reCAPTCHA script
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    return () => {
      // Cleanup callback
      delete window.onRecaptchaLoad;
    };
  }, []);

  useEffect(() => {
    if (!isLoaded || !containerRef.current || widgetIdRef.current !== null) {
      return;
    }

    // Render the reCAPTCHA widget
    window.grecaptcha.ready(() => {
      if (containerRef.current && widgetIdRef.current === null) {
        widgetIdRef.current = window.grecaptcha.render(containerRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: onVerify,
          'expired-callback': onExpire,
          'error-callback': onError
        });
      }
    });
  }, [isLoaded, onVerify, onExpire, onError]);

  return (
    <div className="flex flex-col items-start">
      <div ref={containerRef} className="recaptcha-container" />
      {!isLoaded && (
        <div className="text-sm text-muted-foreground">Loading verification...</div>
      )}
    </div>
  );
};
