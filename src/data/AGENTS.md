# src/data rules
- Forward-only, non-inclusive owner fares (MAA → Sriperumbudur, Chennai → Madurai) live in src/data/ownerDirectionalFares.ts and reach quotes through pinnedFareFor; locality title/description overrides live in src/data/localityMeta.ts — why: these are not all-inclusive pins and must not enter PUBLISHED_PINS or diverge between React and prerender.
