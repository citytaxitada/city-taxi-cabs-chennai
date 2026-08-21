# 10 · Final Findings

Generated 2026-08-21 · AUDIT ONLY. No remediation is proposed. Findings are stated as FINDING / EVIDENCE / CONFIDENCE / RISK / QUESTION TO RESOLVE.

---

## F-01 · The two-brand relationship exists in owner statement and in repository data, but not in any public machine-readable signal

- **EVIDENCE:** `officialProfiles.ts` labels citytaxi.co.in "Sister brand — same operator, same fleet, alternate booking channel" (EV-18) and `businessFacts.sameAs` lists it (EV-20). The live rendered `Organization.sameAs` on cabschennai.in contains six URLs and citytaxi.co.in is not one of them (EV-19). Neither domain hyperlinks the other (EV-17). Neither publishes `parentOrganization`, `brand`, `identifier` or a cross-referencing `sameAs` (04-schema-comparison.csv).
- **CONFIDENCE:** HIGH
- **RISK:** Any consumer of public data — crawler, knowledge graph, LLM — has no basis to treat the two brands as one business.
- **QUESTION TO RESOLVE:** Is the divergence between repo data and live output intentional, or an unnoticed rendering gap?

## F-02 · The two domains publish two different postal addresses

- **EVIDENCE:** Anna Nagar West Extension 600101 (EV-06) vs Pazhavanthangal 600061 (EV-05); geo coordinates ~11 km apart. Neither site labels either address as a branch.
- **CONFIDENCE:** HIGH
- **RISK:** Contradictory NAP is a recognised suppressor of local entity confidence.
- **QUESTION TO RESOLVE:** Which address is the operating address of record, and is the other a live branch, a former office, or stale template data?

## F-03 · The strongest shared identity signal is broken in City Taxi's structured data

- **EVIDENCE:** Both sites display +91 84282 97982 (EV-03), but the City Taxi `LocalBusiness.telephone` value is the literal template token `!PHONE_NUMBER!` (EV-04).
- **CONFIDENCE:** HIGH
- **RISK:** The one field that would let a parser connect the brands is unreadable to parsers.
- **QUESTION TO RESOLVE:** Is citytaxi.co.in maintained on a template platform that the owner can edit?

## F-04 · A material public rating conflict exists

- **EVIDENCE:** citytaxi.co.in publishes `aggregateRating` 4.9 / 1264 reviews plus an anonymous "Verified Customer" review node (EV-07, EV-26). The approved register is 4.8 / 76 Google reviews (EV-08).
- **CONFIDENCE:** HIGH
- **RISK:** Highest-severity factual conflict found. It contradicts the correction already executed across the City Cabs estate and is attributable to the same owner.
- **QUESTION TO RESOLVE:** What is the provenance of 4.9 / 1264 — a different platform, an aggregate across channels, or template defaults?

## F-05 · Google's view of the relationship cannot be determined from public signals

- **EVIDENCE:** One CID (15051048667743216335) is claimed, by cabschennai.in only (EV-10). citytaxi.co.in claims none, publishing only a bare `maps.google.com/` stub (EV-09). The CID URL returns 302 to a consent gate and could not be read (EV-11). No Place ID is published anywhere (EV-28).
- **CONFIDENCE:** HIGH for the observation, LOW for any conclusion about Google's internal state.
- **RISK:** Whether a second City Taxi listing exists can be neither confirmed nor excluded.
- **QUESTION TO RESOLVE:** What name, website and address does the CID listing actually carry, and does a separate City Taxi listing exist?

## F-06 · Across the ten observed Gemini results, City Taxi is the surfaced brand and City Cabs is never cited

- **EVIDENCE:** City Taxi cited or mentioned in AP-01, AP-09, AP-11, AP-28; cabschennai.in cited in 0 of 10; aggregators (Savaari, MakeMyTrip) cited in AP-09 (EV-27). Notably AP-28 (Chennai–Sri City fare) and AP-11 (Chennai–Pondicherry) are corridors where City Cabs publishes the deeper content, yet City Taxi received the citation.
- **CONFIDENCE:** MEDIUM (ten observations, one platform, one point in time)
- **RISK:** Concluding causation from screenshots would be unsound; the factor set in 07-gemini-attribution-analysis.csv is a hypothesis list, not a diagnosis.
- **QUESTION TO RESOLVE:** Does the City Taxi preference persist across a larger prompt set and other platforms?

## F-07 · MCP is the most conservative and the only provenance-bearing channel, and it was not reachable during the observations

- **EVIDENCE:** MCP returns qualified hours "24/7 reservations; office 09:00–21:00 IST" (EV-23) and sourced, dated airport facts (EV-24) while citytaxi.co.in asserts unqualified 24/7 operation and licensing without an identifier (EV-22). MCP was not connected during any Gemini observation.
- **CONFIDENCE:** HIGH
- **RISK:** The estate's most reliable facts are on the channel public AI did not use; the weakest claims are on the channel it did.
- **QUESTION TO RESOLVE:** None for this audit — recorded as a structural observation only.

---

## Required answers

1. **Are the two brands currently represented consistently as one business with two brands?** No. **PARTIALLY CONSISTENT** at best: shared phone, WhatsApp, Facebook, X and service corridor point one way; conflicting address, email, Instagram, ratings and the total absence of any declared relationship point the other way.
2. **Evidence supporting the relationship:** identical primary phone and WhatsApp (EV-03), shared Facebook and X accounts (EV-12, EV-13), a LinkedIn profile slugged "city-taxi" linked from City Cabs (01-domain-identity.csv), heavily overlapping Sri City / Sullurupeta / Gummidipoondi / Tada corridor (EV-30), and repo data explicitly naming citytaxi.co.in a sister brand (EV-18, EV-20).
3. **Evidence conflicting with it:** two different addresses (EV-05, EV-06), two different emails (EV-15), separate Instagram accounts (EV-14), conflicting ratings (EV-07 vs EV-08), no mutual link (EV-17), no `parentOrganization` / `brand` / shared identifier in either schema, and citytaxi.co.in missing from the live `sameAs` (EV-19).
4. **Which Google entity is being surfaced publicly?** NOT ESTABLISHED. Only one CID is claimed and only by cabschennai.in; the listing itself was not readable (EV-11).
5. **Which domain does public AI prefer?** citytaxi.co.in / the City Taxi brand, in 4 of 10 observed prompts, with cabschennai.in cited in none (EV-27). Confidence MEDIUM.
6. **Why may cabschennai.in be under-attributed?** Candidate observable factors only, in rough order of support: entity identity (no declared relationship, split signals), citation availability (no observed citation despite deep corridor content), competitor authority (aggregators), brand recall (City Taxi is the older public name), conflicting signals (address and rating divergence). Causation is not claimed.
7. **Are public web facts aligned with the controlled MCP facts?** Partially. Phone matches everywhere. Address, hours qualification, rating and licensing all diverge, with citytaxi.co.in consistently carrying the stronger, less-supported claim (06-mcp-vs-public-web.csv).
8. **Are there material factual conflicts?** Yes — four: rating/review count, postal address, email identity, and 24/7 / licensing wording.
9. **Entity, citation, content or combination?** **G — a combination**, dominated by **B (entity identity)** and **D (citation availability)**. It is not primarily A: City Cabs content volume and depth exceed City Taxi's on every corridor examined, yet it received zero citations. **F (public fact conflicts)** is a material aggravating factor.
10. **Unresolved facts:** the true operating address of record; the provenance of 4.9 / 1264; the name/website/address on CID 15051048667743216335; whether a second Google listing exists for City Taxi; whether any legal-entity identifier (GSTIN/CIN/Udyam) exists that could bind the brands; whether the City Taxi platform is editable by the owner; and whether the City Taxi citation preference holds across a wider prompt set.

---

NO PRODUCTION CHANGES MADE.
NO MCP CHANGES MADE.
NO GOOGLE PROFILE CHANGES MADE.
NO SCHEMA CHANGES MADE.

STOP.
