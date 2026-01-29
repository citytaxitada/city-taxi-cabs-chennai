import { useEffect, useState, useCallback, useImperativeHandle, forwardRef } from "react";

const RECAPTCHA_SITE_KEY = "6LcMFVosAAAAAGhN-vfeMfQYLFNyNmJebqTRXBZb";
const EXPECTED_SCRIPT_SRC = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;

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
    const [loadError, setLoadError] = useState<string | null>(null);

    useEffect(() => {
      // Check for existing reCAPTCHA scripts
      const existingScripts = document.querySelectorAll('script[src*="recaptcha"]');
      
      // Find if there's a script with the correct render key
      let correctScriptExists = false;
      existingScripts.forEach((script) => {
        const src = script.getAttribute('src') || '';
        if (src.includes(`render=${RECAPTCHA_SITE_KEY}`)) {
          correctScriptExists = true;
        } else {
          // Remove old/incorrect reCAPTCHA scripts to avoid conflicts
          console.log('🔄 [RECAPTCHA] Removing stale script:', src);
          script.remove();
        }
      });

      // If correct script exists and grecaptcha is ready, mark as loaded
      if (correctScriptExists && window.grecaptcha) {
        window.grecaptcha.ready(() => {
          console.log('✅ [RECAPTCHA] Already loaded and ready');
          setIsLoaded(true);
        });
        return;
      }

      // Load the reCAPTCHA v3 script with correct site key
      console.log('📥 [RECAPTCHA] Loading script with key:', RECAPTCHA_SITE_KEY.slice(0, 10) + '...');
      
      const script = document.createElement("script");
      script.src = EXPECTED_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      
      script.onload = () => {
        // Only mark as loaded inside grecaptcha.ready to ensure it's truly ready
        if (window.grecaptcha) {
          window.grecaptcha.ready(() => {
            console.log('✅ [RECAPTCHA] Script loaded and ready');
            setIsLoaded(true);
            setLoadError(null);
          });
        } else {
          console.error('❌ [RECAPTCHA] Script loaded but grecaptcha not available');
          setLoadError('reCAPTCHA failed to initialize');
        }
      };
      
      script.onerror = () => {
        console.error('❌ [RECAPTCHA] Failed to load script');
        setLoadError('Failed to load security verification');
      };
      
      document.head.appendChild(script);

      // Cleanup function - don't remove script on unmount as it should persist
    }, []);

    const executeAsync = useCallback(async (): Promise<string> => {
      if (!isLoaded) {
        throw new Error("reCAPTCHA not loaded yet");
      }
      
      if (!window.grecaptcha) {
        throw new Error("reCAPTCHA not available");
      }
      
      try {
        console.log('🔐 [RECAPTCHA] Executing for action:', action);
        const token = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action });
        console.log('✅ [RECAPTCHA] Token generated (length:', token.length, ')');
        return token;
      } catch (error) {
        console.error('❌ [RECAPTCHA] Execute failed:', error);
        throw new Error("Failed to generate security token");
      }
    }, [isLoaded, action]);

    useImperativeHandle(ref, () => ({
      executeAsync
    }), [executeAsync]);

    // reCAPTCHA v3 badge is shown automatically by Google
    // We just need a hidden container for accessibility
    return (
      <div className="text-xs text-muted-foreground">
        {loadError ? (
          <span className="text-destructive">{loadError}</span>
        ) : !isLoaded ? (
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
