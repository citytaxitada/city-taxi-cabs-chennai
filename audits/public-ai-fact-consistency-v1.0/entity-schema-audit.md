# Entity & Structured-Data Audit

- One canonical business entity: `https://cabschennai.in/#organization` /
  `#localbusiness`, Chennai as primary CORE geography — unchanged, no destination
  sub-entities created.
- Organization / LocalBusiness / Service / Offer / FAQPage / BreadcrumbList blocks
  parse cleanly on all prerendered pages (`validate-prerender` script-body check passed).
- Only factual defect found: `areaServed` asserted the State "Kerala" on three
  service schemas — corrected (see geographic-conflicts.md).
- Sri City: verified physical operating location retained in the branch record and
  authority node; described as a corridor operating location, not as a second entity
  and not as CORE.
- No schema was added for volume. No FAQPage added or removed.
