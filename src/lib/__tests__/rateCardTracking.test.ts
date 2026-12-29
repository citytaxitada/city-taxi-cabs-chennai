import { afterEach, describe, expect, it, vi } from 'vitest';
import { mayTrackRateCard, trackRateCardDownload } from '../rateCardTracking';
import { downloadDevice, isDownloadBot, networkLocation, productionOrigin, shouldEmailDownload } from '../../../supabase/functions/track-rate-card-download/policy';

describe('rate card tracking rules', () => {
  afterEach(() => { localStorage.clear(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
  it('only the first twenty requests qualify for alerts', () => {
    expect([0, 1, 20, 21].map(shouldEmailDownload)).toEqual([false, true, true, false]);
  });
  it('requires accepted analytics consent and never blocks the PDF', () => {
    expect(mayTrackRateCard()).toBe(false);
    localStorage.setItem('cookieConsent', 'denied');
    expect(mayTrackRateCard()).toBe(false);
    expect(() => trackRateCardDownload('top')).not.toThrow();
    localStorage.setItem('cookieConsent', 'accepted');
    expect(mayTrackRateCard()).toBe(true);
  });
  it('honours Do Not Track', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    vi.stubGlobal('navigator', { doNotTrack: '1' });
    expect(mayTrackRateCard()).toBe(false);
  });
  it('honours Global Privacy Control even after accepting cookies', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    vi.stubGlobal('navigator', { globalPrivacyControl: true });
    expect(mayTrackRateCard()).toBe(false);
  });
  it('does not invent locations when the network supplies none', () => {
    expect(networkLocation(new Headers())).toMatchObject({ city: null, region: null, country: null });
  });
  it('keeps network hints explicitly unverified', () => {
    expect(networkLocation(new Headers({ 'cf-ipcountry': 'IN', 'cf-ipcity': 'Chennai' }))).toMatchObject({ city: 'Chennai', country: 'IN' });
  });
  it('excludes preview origins and known automated callers', () => {
    expect(productionOrigin('https://cabschennai.in')).toBe(true);
    expect(productionOrigin('http://localhost:8080')).toBe(false);
    expect(isDownloadBot('Googlebot')).toBe(true);
  });
  it('identifies mobile device details without collecting an identity', () => {
    expect(downloadDevice('Mozilla Android Mobile Chrome/120')).toEqual({ device: 'mobile', browser: 'Chrome', os: 'Android' });
  });
});