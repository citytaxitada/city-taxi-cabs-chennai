import { describe, expect, it } from 'vitest';
import { searchSite } from '../search/siteSearchIndex';
import { SRI_CITY_CHENNAI_DROP_POLICY } from '@/data/sriCityAuthority';
import { PONDY_BOOKING_PATHS } from '@/data/pondyAiStacks';
import bangalore from '@/data/bangaloreHubContent';
import kanchipuram from '@/data/kanchipuramHubContent';
import pondicherry from '@/data/pondyRoundTripContent';

describe('location spelling and hub handoffs', () => {
  it.each([
    ['bengaluru', '/chennai-to-bangalore-taxi'],
    ['bangalore', '/chennai-to-bangalore-taxi'],
    ['sri city', '/sri-city'],
    ['sricity', '/sri-city'],
    ['puducherry', '/chennai-to-pondicherry-round-trip-taxi'],
    ['pondicherry', '/chennai-to-pondicherry-round-trip-taxi'],
    ['gummidipundi', '/gummidipoondi'],
    ['gummidipoondi', '/gummidipoondi'],
    ['kancheepuram', '/chennai-to-kanchipuram-taxi'],
    ['manallur', '/gummidipoondi'],
    ['manellore', '/gummidipoondi'],
  ])('finds the existing destination for %s', (query, href) => {
    expect(searchSite(query, 100).map(r => r.href)).toContain(href);
  });

  it('keeps the owner-confirmed Chennai sedan fare and radius', () => {
    expect(SRI_CITY_CHENNAI_DROP_POLICY.sedanFare).toBe(3000);
    expect(SRI_CITY_CHENNAI_DROP_POLICY.radiusKm).toBe(90);
  });

  it.each([bangalore, kanchipuram])('preserves the reverse pickup for $name', hub => {
    const reverse = hub.links.find(l => l.href.startsWith('/?pickup='))!;
    const url = new URL(reverse.href, 'https://cabschennai.in');
    expect(url.searchParams.get('pickup')).toBe(hub.name);
    expect(url.searchParams.get('drop')).toBe('Chennai');
    expect(url.searchParams.get('serviceType')).toBe('outstation-oneway');
  });

  it('retains the existing Pondicherry round-trip selection', () => {
    expect(pondicherry.links[0].href).toBe(PONDY_BOOKING_PATHS.roundTrip);
    expect(new URL(pondicherry.links[0].href, 'https://cabschennai.in').searchParams.get('serviceType')).toBe('outstation-roundtrip');
  });
});