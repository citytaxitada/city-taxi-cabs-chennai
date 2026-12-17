import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import {
  HOME_FLEET_CARDS, HOME_BILLING, HOME_INCLUSION_ROWS, HOME_ALL_INCLUSIVE_EXAMPLES, HOME_FLEET_LINKS, HOME_INCLUSION_NOTES, HOME_FLEET_INTRO, HOME_BILLING_TIP,
} from '@/data/homepageFleetFares';

const sitemap = readdirSync('public').filter(f => /^sitemap.*\.xml$/.test(f)).map(f => readFileSync(`public/${f}`, 'utf8')).join('\n');
const card = (id: string) => HOME_FLEET_CARDS.find(c => c.id === id)!;

describe('homepage fleet and fares section', () => {
  it('shows the owner tariff per vehicle', () => {
    expect(card('sedan').outstation).toBe('One-way ₹15/km · round trip ₹14/km');
    expect(card('suv').outstation).toBe('One-way ₹22/km · round trip ₹18/km');
    expect(card('crysta').outstation).toContain('round trip: ₹21/km, 250 km/day minimum');
    expect(card('tempo').outstation).toContain('round trip: ₹24/km');
    expect(HOME_FLEET_CARDS.map(c => c.local.match(/₹[\d,]+/)![0])).toEqual(['₹2,300', '₹3,300', '₹4,300', '₹7,500']);
  });

  it('keeps booking capacities at 4, 6, 6 and 12', () => {
    expect(HOME_FLEET_CARDS.map(c => c.capacity)).toEqual(['4 passengers', '6 passengers', '6 passengers', '12 passengers']);
  });

  it('quotes the fixed Pondicherry one-way and one-day round-trip fares', () => {
    expect(HOME_BILLING[0].example).toContain('(150 km) is a fixed all-inclusive fare — Sedan ₹3,200, SUV ₹4,800');
    expect(HOME_BILLING[0].answer).toContain('130 km minimum');
    expect(HOME_BILLING[1].example).toContain('Sedan ₹5,680, SUV ₹8,000, up to 300 km');
  });

  it('marks tolls, permits and parking included only on all-inclusive fares', () => {
    const [fixed, perKm, airport] = HOME_INCLUSION_ROWS;
    expect([fixed.toll, fixed.permit, fixed.parking, fixed.bata]).toEqual(['Included', 'Included', 'Included', 'Included']);
    for (const r of [perKm, airport]) expect([r.toll, r.permit, r.parking]).toEqual(['At actuals', 'At actuals', 'At actuals']);
    expect(HOME_ALL_INCLUSIVE_EXAMPLES).toEqual(['Chennai → Pondicherry Sedan ₹3,200', 'Chennai → Bengaluru Sedan ₹6,500', 'Chennai Airport → Sri City Sedan ₹3,000']);
  });

  it('links only to published pages and makes no unverified claims', () => {
    const links = [...HOME_FLEET_CARDS.map(c => c.link), ...HOME_BILLING.map(b => b.link), ...HOME_FLEET_LINKS];
    for (const l of links) expect(sitemap, l.href).toContain(`<loc>https://cabschennai.in${l.href}</loc>`);
    const html = JSON.stringify([HOME_FLEET_CARDS, HOME_BILLING, HOME_INCLUSION_ROWS, HOME_INCLUSION_NOTES, HOME_FLEET_INTRO, HOME_BILLING_TIP]);
    expect(html).not.toMatch(/₹185|save \d+%|suitcase|litre|airbag/i);
  });
});
