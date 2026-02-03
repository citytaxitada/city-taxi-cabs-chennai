import { useEffect, useState, useCallback, useImperativeHandle, forwardRef } from "react";

const RECAPTCHA_SITE_KEY = "6LcMFVosAAAAAGhN-vfeMfQYLFNyNmJebqTRXBZb";
const EXPECTED_SCRIPT_SRC = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;

// Production domain - reCAPTCHA is mandatory here
const PRODUCTION_DOMAIN = "cabschennai.in";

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
  isReady: boolean;
  canBypass: boolean;
}

interface ReCaptchaProps {
  action?: string;
  onReady?: () => void;
}

// Check if we're on a development/preview domain where reCAPTCHA can be bypassed
const isDevDomain = (): boolean => {
  const hostname = window.location.hostname;
  return hostname !== PRODUCTION_DOMAIN && 
         !hostname.endsWith(`.${PRODUCTION_DOMAIN}`) &&
         hostname !== "www." + PRODUCTION_DOMAIN;
};

export const ReCaptcha = forwardRef<ReCaptchaHandle, ReCaptchaProps>(
  ({ action = "booking_submit", onReady }, ref) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [canBypass, setCanBypass] = useState(false);

    useEffect(() => {
      let isMounted = true;
      let loadTimeout: NodeJS.Timeout;

      const initRecaptcha = () => {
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

        // If correct script exists and grecaptcha is available
        if (correctScriptExists && window.grecaptcha) {
          window.grecaptcha.ready(() => {
            if (isMounted) {
              console.log('✅ [RECAPTCHA] Already loaded and ready');
              setIsLoaded(true);
              setLoadError(null);
              onReady?.();
            }
          });
          return;
        }

        // Load the reCAPTCHA v3 script with correct site key
        console.log('📥 [RECAPTCHA] Loading script...');
        
        const script = document.createElement("script");
        script.src = EXPECTED_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        
        script.onload = () => {
          // Poll for grecaptcha availability (sometimes takes a moment)
          const checkReady = () => {
            if (window.grecaptcha) {
              window.grecaptcha.ready(() => {
                if (isMounted) {
                  console.log('✅ [RECAPTCHA] Script loaded and ready');
                  setIsLoaded(true);
                  setLoadError(null);
                  onReady?.();
                }
              });
            } else {
              // Retry in 100ms
              setTimeout(checkReady, 100);
            }
          };
          checkReady();
        };
        
        script.onerror = () => {
          console.error('❌ [RECAPTCHA] Failed to load script');
          if (isMounted) {
            // On dev domains, allow bypass when script fails to load
            if (isDevDomain()) {
              console.log('🔓 [RECAPTCHA] Dev domain detected - enabling bypass mode');
              setCanBypass(true);
              setIsLoaded(true); // Mark as "ready" so form can proceed
              setLoadError(null);
              onReady?.();
            } else {
              setLoadError('Security verification failed to load. Please refresh and try again.');
            }
          }
        };
        
        document.head.appendChild(script);

        // Timeout fallback for dev domains - if script doesn't load in 5 seconds
        loadTimeout = setTimeout(() => {
          if (isMounted && !isLoaded && isDevDomain()) {
            console.log('⏱️ [RECAPTCHA] Load timeout - enabling bypass for dev domain');
            setCanBypass(true);
            setIsLoaded(true);
            setLoadError(null);
            onReady?.();
          }
        }, 5000);
      };

      initRecaptcha();

      return () => {
        isMounted = false;
        if (loadTimeout) clearTimeout(loadTimeout);
      };
    }, []); // Remove onReady from deps to prevent re-runs

    // Stable onReady callback trigger
    useEffect(() => {
      if (isLoaded && onReady) {
        onReady();
      }
    }, [isLoaded, onReady]);

    const executeAsync = useCallback(async (): Promise<string> => {
      // If bypass mode is enabled (dev domain + script failed), return bypass token
      if (canBypass) {
        console.log('🔓 [RECAPTCHA] Bypass mode - returning dev token');
        return "DEV_BYPASS_TOKEN";
      }

      // Wait for grecaptcha to be ready (with timeout)
      const waitForReady = async (maxWait = 5000): Promise<void> => {
        const start = Date.now();
        while (!window.grecaptcha && Date.now() - start < maxWait) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
        if (!window.grecaptcha) {
          throw new Error("reCAPTCHA not available after timeout");
        }
      };

      if (!window.grecaptcha) {
        console.log('⏳ [RECAPTCHA] Waiting for grecaptcha to be ready...');
        await waitForReady();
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
    }, [canBypass, action]);

    useImperativeHandle(ref, () => ({
      executeAsync,
      isReady: isLoaded,
      canBypass
    }), [executeAsync, isLoaded, canBypass]);

    // reCAPTCHA v3 badge is shown automatically by Google
    return (
      <div className="text-xs text-muted-foreground">
        {loadError ? (
          <span className="text-destructive">{loadError}</span>
        ) : !isLoaded ? (
          <span className="animate-pulse">Loading security verification...</span>
        ) : canBypass ? (
          <span className="text-yellow-600 dark:text-yellow-500">⚠️ Development mode - security verification bypassed</span>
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
