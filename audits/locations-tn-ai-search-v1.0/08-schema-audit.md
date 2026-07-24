# Schema Audit — Locations & Tamil Nadu

## `/locations` (`src/pages/Locations.tsx`)
- **@graph:** WebPage, BreadcrumbList, ItemList (30 entries), LocalBusiness with `areaServed` from all localities.
- **Missing:** No Speakable, no TLDR/AI stack. `dateModified` recomputed at render.
- **Pass:** ItemList is complete and ordered; LocalBusiness includes `sameAs` social profiles + hours.

## `/chennai/{locality}` (`src/pages/LocalityPage.tsx`)
- **@graph:** WebPage, BreadcrumbList only.
- **Missing:** FAQPage, LocalBusiness/Place with Wikidata sameAs, Speakable.
- **Recommendation:** Wrap FAQ Accordion with FAQPage JSON-LD; add `Place` node with `geo` + `sameAs` from `areaEntities`.

## `/tamil-nadu` (`src/pages/TNLocationsIndex.tsx`)
- **@graph:** present
- **Recommendation:** Add WebPage + BreadcrumbList + ItemList mirroring `/locations`.

## `/tamil-nadu/{district}` (`src/pages/TNLocationPage.tsx`)
- **@graph:** WebPage, BreadcrumbList. DistrictKnowledgeBlock renders content only, no schema.
- **Missing:** FAQPage, Place schema with Wikidata, TouristDestination for pilgrimage districts.

## FAQ collisions (Chennai localities)
None detected.


