# Customer Evidence Mapping (Section 7)

Generated 2026-08-18 · audit-only, no production source modified.

Google Business Profile: **76 reviews, 4.8/5**. Google displays these topic clusters:

- professional drivers
- prompt response
- pick up on time
- well maintained car
- comfortable drive
- safe driver
- courteous staff
- courtesy and manners
- clean vehicle

These clusters are treated as **leads for evidence review**, not automatic proof of any specific website claim. Nothing has been rewritten.

| Claim ID | Claim | Support class | Occurrences |
| --- | --- | --- | --- |
| CE-001 | comfortable ride | A/B — partially matches a GBP topic cluster; confirm scope with operational records | 2 |
| CE-002 | Cost-effective | C — marketing statement only | 4 |
| CE-003 | courteous driver | A/B — partially matches a GBP topic cluster; confirm scope with operational records | 1 |
| CE-004 | on-time pickup | A — supported by genuine Google reviews (GBP topic cluster) | 5 |
| CE-005 | reliable service | C — marketing statement only | 1 |
| FL-030 | background-checked | B — requires first-party operational evidence (HR/telematics/insurance records) | 5 |
| FL-031 | background-verified | B — requires first-party operational evidence (HR/telematics/insurance records) | 14 |
| FL-032 | clean vehicles | A — supported by genuine Google reviews (GBP topic cluster) | 8 |
| FL-036 | experienced driver | A/B — partially matches a GBP topic cluster; confirm scope with operational records | 10 |
| FL-037 | experienced drivers | A/B — partially matches a GBP topic cluster; confirm scope with operational records | 16 |
| FL-049 | police-verified | B — requires first-party operational evidence (HR/telematics/insurance records) | 154 |
| FL-050 | professional driver | A — supported by genuine Google reviews (GBP topic cluster) | 3 |
| FL-051 | professional drivers | A — supported by genuine Google reviews (GBP topic cluster) | 24 |
| FL-052 | sanitised | C — marketing statement only | 5 |
| FL-053 | sanitized | C — marketing statement only | 13 |
| FL-056 | trained driver | A/B — partially matches a GBP topic cluster; confirm scope with operational records | 1 |
| FL-057 | trained drivers | A/B — partially matches a GBP topic cluster; confirm scope with operational records | 3 |
| FL-058 | verified driver | A/B — partially matches a GBP topic cluster; confirm scope with operational records | 31 |
| FL-059 | Verified drivers | A/B — partially matches a GBP topic cluster; confirm scope with operational records | 753 |
| FL-060 | well-maintained | A/B — partially matches a GBP topic cluster; confirm scope with operational records | 38 |

## Notes

- Class **A** claims may be described as reflected in Google reviews — but must never be emitted as first-party `Review`/`AggregateRating` schema.
- Class **B** claims need an internal record (driver verification file, maintenance log, insurance policy) before they can be presented as facts.
- Class **C** claims should stay clearly marketing-toned.
