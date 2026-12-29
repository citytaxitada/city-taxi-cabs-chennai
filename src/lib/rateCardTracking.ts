import { trackEvent } from './funnelTelemetry';

export function mayTrackRateCard(): boolean {
  try {
    return localStorage.getItem('cookieConsent') === 'accepted' && navigator.doNotTrack !== '1' && !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
  } catch { return false; }
}

/** Counts download requests, not completed saves or distinct people. The PDF
 * anchor is never blocked by consent, an unavailable network, or telemetry. */
export function trackRateCardDownload(button: 'top' | 'card'): void {
  if (!mayTrackRateCard()) return;
  trackEvent('funnel_cta_clicked', { source_page: '/tariff', cta_type: button === 'top' ? 'rate_card_pdf_top' : 'rate_card_pdf' });
  if (!['cabschennai.in', 'www.cabschennai.in'].includes(window.location.hostname)) return;
  try {
    const url = new URL(window.location.href);
    const body = {
      id: crypto.randomUUID(), button, consent: true,
      referrer: document.referrer.slice(0, 500), source: (url.searchParams.get('utm_source') || '').slice(0, 100),
      language: navigator.language.slice(0, 50), timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      screen: `${screen.width} × ${screen.height}`, viewport: `${window.innerWidth} × ${window.innerHeight}`,
    };
    void import('@/integrations/supabase/client').then(({ supabase }) => supabase.functions.invoke('track-rate-card-download', { body })).catch(() => {});
  } catch { /* Download remains available even when tracking fails. */ }
}