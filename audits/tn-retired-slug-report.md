# Retired Tamil Nadu Slugs — Classification Report

Generated: 2026-08-15

| Metric | Count |
| --- | --- |
| Total retired URLs (DROP_TN_SLUGS) | 256 |
| Class 1 — permanent redirect | 256 |
| Class 2 — gone (no destination) | 0 |
| Class 3 — still valid, retained | 0 |
| Class 4 — ambiguous, untouched | 0 |

## HTTP status capability

Deployment layer: Lovable hosting serves `dist/` as static files with an SPA
fallback. Status-code config files detected in repo: none.

**Real HTTP 404/410 emission from the build: NOT available.**
Class-2 URLs therefore receive a 200 response carrying `noindex, follow`. This is
explicitly NOT a 410 or 404 — it is a 200 document with a noindex directive, and
no destination is invented for it.

## Destination distribution (class 1)

- `/tamil-nadu/salem` — 13 URL(s)
- `/tamil-nadu/pudukkottai` — 11 URL(s)
- `/tamil-nadu/thiruvannamalai` — 11 URL(s)
- `/tamil-nadu/erode` — 10 URL(s)
- `/tamil-nadu/cuddalore` — 9 URL(s)
- `/tamil-nadu/dindigul` — 9 URL(s)
- `/tamil-nadu/thoothukudi` — 9 URL(s)
- `/tamil-nadu/tiruchirappalli` — 9 URL(s)
- `/tamil-nadu/virudhunagar` — 9 URL(s)
- `/tamil-nadu/coimbatore` — 8 URL(s)
- `/tamil-nadu/sivaganga` — 8 URL(s)
- `/tamil-nadu/villupuram` — 8 URL(s)
- `/tamil-nadu/chennai` — 7 URL(s)
- `/tamil-nadu/madurai` — 7 URL(s)
- `/tamil-nadu/namakkal` — 7 URL(s)
- `/tamil-nadu/ramanathapuram` — 7 URL(s)
- `/tamil-nadu/tenkasi` — 7 URL(s)
- `/tamil-nadu/thanjavur` — 7 URL(s)
- `/tamil-nadu/thiruvarur` — 7 URL(s)
- `/tamil-nadu/tirupur` — 7 URL(s)
- `/tamil-nadu/dharmapuri` — 6 URL(s)
- `/tamil-nadu/kanniyakumari` — 6 URL(s)
- `/tamil-nadu/karur` — 6 URL(s)
- `/tamil-nadu/ranipet` — 6 URL(s)
- `/tamil-nadu/tirunelveli` — 6 URL(s)
- `/tamil-nadu/kallakurichi` — 5 URL(s)
- `/tamil-nadu/krishnagiri` — 5 URL(s)
- `/tamil-nadu/vellore` — 5 URL(s)
- `/tamil-nadu/chengalpattu` — 4 URL(s)
- `/tamil-nadu/kanchipuram` — 4 URL(s)
- `/tamil-nadu/nagapattinam` — 4 URL(s)
- `/tamil-nadu/nilgiris` — 4 URL(s)
- `/tamil-nadu/theni` — 4 URL(s)
- `/tamil-nadu/ariyalur` — 3 URL(s)
- `/tamil-nadu/mayiladuthurai` — 3 URL(s)
- `/tamil-nadu/perambalur` — 3 URL(s)
- `/tamil-nadu/tirupathur` — 3 URL(s)
- `/chennai/adyar` — 1 URL(s)
- `/chennai/anna-nagar` — 1 URL(s)
- `/chennai/egmore` — 1 URL(s)
- `/chennai/guindy` — 1 URL(s)
- `/chennai/mylapore` — 1 URL(s)
- `/chennai/perambur` — 1 URL(s)
- `/chennai/sholinganallur` — 1 URL(s)
- `/chennai/t-nagar` — 1 URL(s)
- `/chennai/velachery` — 1 URL(s)

## Verification

PASS — every class-1 URL emits a single-hop redirect to a live, indexable, sitemap-listed, non-redirecting destination. No chains, no loops, no homepage/generic redirects, no live URL retired.

Full per-URL mapping: `audits/tn-retired-slug-map.csv`.
