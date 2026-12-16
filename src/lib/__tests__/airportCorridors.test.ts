import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { AIRPORT_CORRIDORS, AIRPORT_CITY_FARE_RULE, AIRPORT_DAY_PACKAGE_RULE, airportPinText, renderAirportCorridorsHtml } from '@/data/airportCorridors';
import { parseBookingPrefill } from '@/components/HeroBookingPanel';

const sitemap = readdirSync('public').filter(f => /^sitemap.*\.xml$/.test(f)).map(f => readFileSync(`public/${f}`, 'utf8')).join('\n');
const search = (href: string) => href.slice(href.indexOf('?'), href.indexOf('#'));

describe('airport corridor web', () => {
  it('states the owner-confirmed fixed airport fares', () => {
    expect(airportPinText('CHENNAI_AIRPORT_SRI_CITY')).toBe('Sedan ₹3,000 · SUV ₹4,500 · Innova Crysta ₹5,500 · Tempo Traveller ₹10,500');
    expect(airportPinText('CHENNAI_AIRPORT_TIRUPATI')).toContain('Sedan ₹3,500');
    expect(airportPinText('CHENNAI_AIRPORT_TIRUMALA')).toContain('Sedan ₹4,200');
    expect(airportPinText('CHENNAI_AIRPORT_PONDICHERRY')).toBe('Sedan ₹3,200 · SUV ₹4,800 · Innova Crysta ₹5,500');
    expect(airportPinText('GUMMIDIPOONDI_AIRPORT')).toBe('Sedan ₹1,800 · SUV ₹2,800');
  });

  it('keeps the ₹800 airport and ₹1,300 local package minimums', () => {
    expect(AIRPORT_CITY_FARE_RULE).toContain('sedan ₹800 up to 15 km');
    expect(AIRPORT_DAY_PACKAGE_RULE).toContain('₹1,300 for 4 hours / 40 km');
    expect(AIRPORT_DAY_PACKAGE_RULE).toContain('₹2,300 for 8 hours / 80 km');
  });

  it('books every corridor in both directions', () => {
    for (const c of AIRPORT_CORRIDORS) {
      const out = parseBookingPrefill(search(c.arrival.href));
      const back = parseBookingPrefill(search(c.departure.href));
      expect(out?.pickup).toBe('Chennai Airport');
      expect(back?.drop).toBe('Chennai Airport');
      expect(back?.pickup).toBe(out?.drop);
      expect(back?.serviceType).toBe(out?.serviceType);
    }
  });

  it('links only to pages that exist', () => {
    for (const l of AIRPORT_CORRIDORS.flatMap(c => c.links)) {
      expect(sitemap, l.href).toContain(`<loc>https://cabschennai.in${l.href}</loc>`);
    }
  });

  it('publishes no retired terminal or pickup wording', () => {
    const html = renderAirportCorridorsHtml();
    expect(html).not.toMatch(/Terminal\s*3|flag\s*pole|real[-\s]?time|₹\s?185/i);
    for (const c of AIRPORT_CORRIDORS) expect(html).toContain(c.heading.replace(/&/g, '&amp;'));
  });
});
