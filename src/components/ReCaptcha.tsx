import { useEffect, useState, useCallback, useImperativeHandle, forwardRef } from "react";

const RECAPTCHA_SITE_KEY = "6LcMFVosAAAAAGhN-vfeMfQYLFNyNmJebqTRXBZb";

declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

export interface ReCaptchaHandle {
  executeAsync: () => Promise<string>;
}

interface ReCaptchaProps {
  action?: string;
}

export const ReCaptcha = forwardRef<ReCaptchaHandle, ReCaptchaProps>(
  ({ action = "booking_submit" }, ref) => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
      // Check if script already exists
      const existingScript = document.querySelector('script[src*="recaptcha"]');
      
      if (existingScript && window.grecaptcha) {
        setIsLoaded(true);
        return;
      }

      // Load the reCAPTCHA v3 script
      const script = document.createElement("script");
      script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        window.grecaptcha.ready(() => {
          setIsLoaded(true);
        });
      };
      document.head.appendChild(script);
    }, []);

    const executeAsync = useCallback(async (): Promise<string> => {
      if (!isLoaded || !window.grecaptcha) {
        throw new Error("reCAPTCHA not loaded");
      }
      
      const token = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action });
      return token;
    }, [isLoaded, action]);

    useImperativeHandle(ref, () => ({
      executeAsync
    }), [executeAsync]);

    // reCAPTCHA v3 badge is shown automatically by Google
    // We just need a hidden container for accessibility
    return (
      <div className="text-xs text-muted-foreground">
        {!isLoaded ? (
          <span>Loading security verification...</span>
        ) : (
          <span>This site is protected by reCAPTCHA and the Google{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline">
              Privacy Policy
            </a>{" "}and{" "}
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline">
              Terms of Service
            </a>{" "}apply.
          </span>
        )}
      </div>
    );
  }
);

ReCaptcha.displayName = "ReCaptcha";
