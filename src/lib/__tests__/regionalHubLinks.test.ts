import { describe, expect, it } from 'vitest';
import { REGIONAL_HUBS, getRegionalHubLinks } from '@/data/internalLinksMap';
import { isIndexableTnDistrict } from '@/data/tnIndexableDistricts';
import { KEEP_TN_SLUGS } from '@/data/keepTnSlugs';

describe('regional district navigation', () => {
  it.each(REGIONAL_HUBS)('$slug has at least five distinct source pages without relying on the custom Trichy page', hub => {
    const districtSources = REGIONAL_HUBS.filter(source => source.slug !== hub.slug && source.slug !== 'tiruchirappalli' && getRegionalHubLinks(source.slug).some(link => link.slug === hub.slug));
    expect(districtSources.length + 1 /* service-network */).toBeGreaterThanOrEqual(5);
  });
  it('uses only retained indexable canonical district URLs, with no duplicates or self-links', () => {
    for (const hub of REGIONAL_HUBS) {
      expect(isIndexableTnDistrict(hub.slug)).toBe(true);
      expect(KEEP_TN_SLUGS.has(hub.slug)).toBe(true);
      const links = getRegionalHubLinks(hub.slug);
      expect(new Set(links.map(link => link.href)).size).toBe(links.length);
      for (const link of links) {
        expect(link.slug).not.toBe(hub.slug);
        expect(link.href).toBe(`/tamil-nadu/${link.slug}`);
        expect(isIndexableTnDistrict(link.slug)).toBe(true);
      }
    }
  });
  it('does not invent connections for unknown or retired districts', () => {
    expect(getRegionalHubLinks('unknown')).toEqual([]);
    expect(getRegionalHubLinks('chennai/velachery')).toEqual([]);
  });
});
