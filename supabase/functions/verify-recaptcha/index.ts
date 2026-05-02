import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  // Must include all headers sent by the web client (otherwise browser blocks preflight and the function is never called)
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version, x-forwarded-for',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const SCORE_THRESHOLD = 0.5; // Minimum score to pass (0.0-1.0, higher = more likely human)

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { token, action } = await req.json();

    if (!token) {
      console.error('❌ [RECAPTCHA] No token provided');
      return new Response(
        JSON.stringify({ success: false, error: 'No reCAPTCHA token provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Handle DEV_BYPASS_TOKEN — only accepted when the request originates from
    // a Lovable preview/dev origin. Origin header is browser-controlled and
    // cannot be spoofed by direct API calls from non-browser clients (no Origin
    // header is sent). The host header alone is unsafe because direct calls to
    // the Supabase function URL produce a Supabase host, which previously passed.
    if (token === "DEV_BYPASS_TOKEN") {
      const origin = req.headers.get('origin') || '';
      const referer = req.headers.get('referer') || '';
      const isAllowedDevOrigin =
        /^https?:\/\/([a-z0-9-]+\.)*(lovable\.app|lovableproject\.com|localhost(:\d+)?)$/i.test(origin) ||
        /^https?:\/\/([a-z0-9-]+\.)*(lovable\.app|lovableproject\.com|localhost(:\d+)?)\//i.test(referer);

      if (isAllowedDevOrigin) {
        console.log('🔓 [RECAPTCHA] Dev bypass accepted for origin:', origin);
        return new Response(
          JSON.stringify({ success: true, score: 1.0, bypass: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      console.warn('⚠️ [RECAPTCHA] Bypass token rejected — origin:', origin, 'referer:', referer);
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid bypass token' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const secretKey = Deno.env.get('RECAPTCHA_SECRET_KEY');
    
    if (!secretKey) {
      console.error('❌ [RECAPTCHA] Secret key not configured');
      return new Response(
        JSON.stringify({ success: false, error: 'reCAPTCHA not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get client IP for additional verification context
    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();

    console.log('🔐 [RECAPTCHA v3] Verifying token (length:', token.length, ') for action:', action || 'unknown');

    // Build properly URL-encoded body using URLSearchParams (fixes invalid-input-response)
    const verifyParams = new URLSearchParams({
      secret: secretKey,
      response: token,
    });
    
    // Optionally include remote IP if available
    if (clientIp) {
      verifyParams.append('remoteip', clientIp);
    }

    // Verify with Google's reCAPTCHA API
    const verifyResponse = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: verifyParams.toString(),
    });

    const verifyResult = await verifyResponse.json();

    console.log('📋 [RECAPTCHA v3] Result - Success:', verifyResult.success, 
                'Score:', verifyResult.score, 
                'Action:', verifyResult.action,
                'Hostname:', verifyResult.hostname,
                'Errors:', verifyResult['error-codes'] || 'none');

    if (verifyResult.success) {
      // v3 returns a score (0.0 - 1.0), higher = more likely human
      // v2 keys don't return a score - treat undefined as passed (v2 mode)
      const score = verifyResult.score;
      const returnedAction = verifyResult.action;
      
      // Action mismatch check - if both are provided, they must match
      if (action && returnedAction && action !== returnedAction) {
        console.warn('⚠️ [RECAPTCHA v3] Action mismatch - expected:', action, 'got:', returnedAction);
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Verification failed - action mismatch',
            expectedAction: action,
            receivedAction: returnedAction
          }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      // If score is undefined (v2 keys), treat as passed since success=true
      if (score === undefined) {
        console.log('✅ [RECAPTCHA] Passed (v2 mode - no score returned)');
        return new Response(
          JSON.stringify({ 
            success: true, 
            score: 1.0,
            hostname: verifyResult.hostname 
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (score >= SCORE_THRESHOLD) {
        console.log('✅ [RECAPTCHA v3] Passed with score:', score);
        return new Response(
          JSON.stringify({ 
            success: true, 
            score,
            action: returnedAction,
            hostname: verifyResult.hostname
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      } else {
        console.warn('⚠️ [RECAPTCHA v3] Low score detected:', score);
        return new Response(
          JSON.stringify({ 
            success: false, 
            error: 'Verification failed - please try again',
            score,
            action: returnedAction,
            hostname: verifyResult.hostname
          }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    } else {
      console.error('❌ [RECAPTCHA v3] Verification failed:', verifyResult['error-codes']);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'reCAPTCHA verification failed',
          codes: verifyResult['error-codes'],
          hostname: verifyResult.hostname
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('❌ [RECAPTCHA v3] Error:', errorMessage);
    return new Response(
      JSON.stringify({ success: false, error: 'Verification failed' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
