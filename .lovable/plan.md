

## Fix Plan: reCAPTCHA Loading Issue on Preview Domains

### Problem Identified

The reCAPTCHA security verification is failing on the Lovable preview domain (`.lovable.app`), causing the booking button to be stuck in "Loading Security..." state with an error message displayed.

### Root Cause

The current `ReCaptcha.tsx` component has a logic issue:

1. The reCAPTCHA script fails to load (likely domain not whitelisted in Google Console)
2. `script.onerror` fires and checks `isDevDomain()`
3. For preview domains, this SHOULD enable bypass mode
4. But the error message is still showing, indicating the bypass isn't working correctly

The issue is that the timeout-based bypass (lines 124-132) may not be correctly overriding the error state when the script fails.

### Solution

Improve the bypass logic to be more robust:

1. **Immediate bypass for dev domains**: Set `canBypass` immediately for non-production domains before even trying to load the script
2. **Fallback timeout**: Ensure the 5-second timeout clears any error state and enables bypass
3. **Error state priority**: When bypass is enabled, always clear the error state

### Files to Modify

| File | Changes |
|------|---------|
| `src/components/ReCaptcha.tsx` | Fix bypass logic to be more robust |

### Code Changes

**`src/components/ReCaptcha.tsx`**

The key fix is to:

1. Check `isDevDomain()` at the START of `initRecaptcha()` and set `canBypass=true` immediately
2. In `script.onerror`, ensure bypass mode is properly enabled
3. Ensure the error state is cleared when bypass is active
4. Add a more aggressive timeout that always enables bypass for dev domains

```typescript
useEffect(() => {
  let isMounted = true;
  let loadTimeout: NodeJS.Timeout;
  let readyTimeout: NodeJS.Timeout;

  const initRecaptcha = () => {
    // IMMEDIATE BYPASS for dev domains - set this FIRST
    const isDev = isDevDomain();
    if (isDev) {
      console.log('🔓 [RECAPTCHA] Dev domain detected, will enable bypass if script fails');
    }

    // ... existing script loading logic ...
    
    script.onerror = () => {
      console.error('❌ [RECAPTCHA] Failed to load script');
      if (isMounted) {
        if (isDev) {
          console.log('🔓 [RECAPTCHA] Dev domain - enabling bypass mode');
          setCanBypass(true);
          setIsLoaded(true);
          setLoadError(null); // CRITICAL: Clear error
          onReady?.();
        } else {
          setLoadError('Security verification failed to load. Please refresh and try again.');
        }
      }
    };

    // AGGRESSIVE timeout for dev domains
    loadTimeout = setTimeout(() => {
      if (isMounted && !isLoaded && isDev) {
        console.log('⏱️ [RECAPTCHA] Load timeout - enabling bypass');
        setCanBypass(true);
        setIsLoaded(true);
        setLoadError(null); // CRITICAL: Clear any existing error
        onReady?.();
      }
    }, 5000);

    // Additional timeout for grecaptcha.ready() not firing
    readyTimeout = setTimeout(() => {
      if (isMounted && !isLoaded && isDev) {
        console.log('⏱️ [RECAPTCHA] Ready timeout - script loaded but grecaptcha never ready');
        setCanBypass(true);
        setIsLoaded(true);
        setLoadError(null);
        onReady?.();
      }
    }, 8000);
  };

  // ... cleanup ...
}, []);
```

### Key Improvements

1. **Cache `isDevDomain()` result**: Store the result at the start to avoid race conditions
2. **Explicit error clearing**: Always call `setLoadError(null)` when enabling bypass
3. **Two-stage timeout**: 
   - 5 seconds: If script didn't load at all
   - 8 seconds: If script loaded but `grecaptcha.ready()` never fired (domain mismatch)
4. **Early bypass awareness**: Log that we're on a dev domain upfront

### Alternative Simpler Fix

If the above is too complex, a simpler approach:

1. For dev domains, **always** enable bypass immediately on mount
2. Still attempt to load reCAPTCHA in the background
3. If it loads successfully, use it; otherwise use bypass

```typescript
useEffect(() => {
  const isDev = isDevDomain();
  
  // Immediate bypass for dev domains - form can submit immediately
  if (isDev) {
    setCanBypass(true);
    setIsLoaded(true);
    onReady?.();
    console.log('🔓 [RECAPTCHA] Dev domain - bypass enabled immediately');
    return; // Don't even try to load the script on dev
  }
  
  // Production domain - load reCAPTCHA normally
  // ... existing script loading logic ...
}, []);
```

### Testing

After fix:
1. On Lovable preview domain: Form should show "Security active" and button should say "Confirm Booking" (not "Loading Security...")
2. On production domain (cabschennai.in): reCAPTCHA should load and work normally
3. Submit a test booking to verify the bypass token is accepted by the backend

