import { describe, expect, it } from 'vitest';
import { sriCityEmployeeQuoteUrl, SRI_CITY_EMPLOYEE_CONTENT } from '@/data/sriCityEmployeeContent';
import { companyNAP } from '@/config/seoConfig';
import { ownerConfirmedTransferConnections, regionalStates } from '@/data/regionalAuthority';

describe('Sri City quote-only transfer rules', () => {
  it('sends the requested corridor and both journey directions to the authoritative WhatsApp contact', () => {
    const url = new URL(sriCityEmployeeQuoteUrl('Sri City / Tada to Hyderabad or Hyderabad pickup to Sri City / Tada'));
    expect(url.origin).toBe('https://wa.me');
    expect(url.pathname).toBe(`/${companyNAP.telephone.replace(/\D/g, '')}`);
    expect(url.searchParams.get('text')).toContain('Hyderabad pickup to Sri City / Tada');
    expect(url.searchParams.get('text')).toContain('One-way / round trip / shift roster: __');
    expect(url.searchParams.get('text')).toContain('Return date/time if needed: __');
  });
  it('encodes ampersands and punctuation as message text, not additional URL parameters', () => {
    const url = new URL(sriCityEmployeeQuoteUrl('Tirupati Airport (TIR) & railway / return'));
    expect([...url.searchParams.keys()]).toEqual(['text']);
    expect(url.searchParams.get('text')).toContain('Tirupati Airport (TIR) & railway / return');
  });
  it('does not publish price entries or amounts for the employee hub', () => {
    expect(SRI_CITY_EMPLOYEE_CONTENT.fares).toEqual([]);
    expect(JSON.stringify(SRI_CITY_EMPLOYEE_CONTENT)).not.toMatch(/₹|\bINR\b|Rs\.?\s*\d/);
  });
  it('supports the confirmed Hyderabad corridor without promoting Telangana or local Hyderabad dispatch', () => {
    const corridor = ownerConfirmedTransferConnections.find(c => c.destination === 'Hyderabad')!;
    expect(corridor.originPlaces).toEqual(['Sri City', 'Tada']);
    expect(corridor.directionality).toBe('BIDIRECTIONAL');
    expect(corridor.pickupAndDropSupported).toBe(true);
    expect(corridor.localServiceSupported).toBe(false);
    expect(regionalStates.some(s => s.name === 'Telangana')).toBe(false);
  });
});
