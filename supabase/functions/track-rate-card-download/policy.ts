/** Pure policy helpers; no runtime credentials or browser dependencies. */
export const shouldEmailDownload = (number: number) => Number.isInteger(number) && number >= 1 && number <= 20;
export const productionOrigin = (origin: string | null) => origin === 'https://cabschennai.in' || origin === 'https://www.cabschennai.in';
export const isDownloadBot = (ua: string) => /bot|crawler|spider|headless|lighthouse|preview|facebookexternalhit/i.test(ua);

export function downloadDevice(ua: string) {
  const device = /iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) ? 'tablet' : /Mobile|iPhone/i.test(ua) ? 'mobile' : 'desktop';
  const browser = /Edg\//.test(ua) ? 'Edge' : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Unknown';
  const os = /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Windows/.test(ua) ? 'Windows' : /Macintosh/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Unknown';
  return { device, browser, os };
}

export function networkLocation(headers: Headers) {
  // Optional network hints, NOT verified geography. Never infer city from language
  // or timezone, or send an IP address to a third-party location service.
  const text = (name: string) => (headers.get(name) || '').replace(/[\x00-\x1f\x7f]/g, '').slice(0, 100) || null;
  const rawCountry = text('cf-ipcountry');
  return {
    city: text('cf-ipcity'), region: text('cf-region'),
    country: rawCountry && /^[A-Z]{2}$/.test(rawCountry) && !['XX', 'T1'].includes(rawCountry) ? rawCountry : null,
    location_note: 'Optional network hints; approximate and unverified. Unknown when not supplied.',
  };
}

export function referrerHost(value: string) {
  try { const url = new URL(value); return /^https?:$/.test(url.protocol) ? url.hostname : ''; } catch { return ''; }
}