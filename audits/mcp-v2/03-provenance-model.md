# MCP v2 — Provenance and Freshness Model

Implementation: `src/lib/mcp/provenance.ts`.

## Envelope

Every v2 fact tool returns:

```json
{
  "answer": "one-sentence, directly quotable statement",
  "data": { "...structured fields..." },
  "source": { "name": "...", "type": "...", "url": null, "urlAvailable": false },
  "verifiedAt": "YYYY-MM-DD",
  "lastUpdated": "YYYY-MM-DD",
  "scope": "what this fact applies to",
  "confidence": "high | medium | low",
  "freshnessStatus": "verified | needs_review | source_unknown",
  "canonicalUrl": "https://cabschennai.in/..."
}
```

The four preserved v1 tools carry the same block as an additive `provenance` field so no
existing consumer breaks.

## Source registry

| Key | Name | Type | URL |
| --- | --- | --- | --- |
| `cityCabs` | City Cabs Chennai | `first_party` | `https://cabschennai.in/` |
| `aai` | Airports Authority of India | `official_authority` | not stored → `null`, `urlAvailable: false` |
| `googleBusinessProfile` | Google Business Profile | `third_party_platform` | Google Maps CID URL |
| `ownerProvided` | City Cabs Chennai (owner-provided) | `owner_provided` | `null` |

URLs are never fabricated. When a source URL is unknown the tool returns the source name and
type with `url: null`.

## Freshness rules

- `verifiedAt` always comes from the underlying module (`businessFacts.lastVerified`,
  `GOOGLE_RATING.lastVerified`, `MAA_FACTS_VERIFIED_AT`). It is never generated at runtime.
- Standard facts age out after **365 days** → `needs_review`.
- Airport facts are volatile and age out after **90 days** → `needs_review`.
- Missing/unparseable date → `source_unknown`.
- Nothing is ever described as "live". Airport facts are periodically verified, not streamed,
  and are never auto-updated from arbitrary web sources.

## Attribution discipline

`get_airport_pickup_guidance` returns `airportAuthorityRule` and `cityCabsProcedure` as
separate objects, each with its own source name and type, so a consuming agent cannot
attribute a City Cabs procedure to AAI or vice versa.

## What MCP does not do

MCP provides runtime access to this data for a connected, authorized agent. It does not make
any model permanently learn or store City Cabs facts, and strong provenance metadata does not
guarantee that a platform renders a clickable citation.
