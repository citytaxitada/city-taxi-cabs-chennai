# Retired Tamil Nadu Slugs — Classification Report

Generated: 2026-08-15

| Metric | Count |
| --- | --- |
| Total retired URLs (DROP_TN_SLUGS) | 256 |
| Class 1 — permanent redirect | 163 |
| Class 2 — gone (no destination) | 93 |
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
- `/tamil-nadu/erode` — 10 URL(s)
- `/tamil-nadu/cuddalore` — 9 URL(s)
- `/tamil-nadu/dindigul` — 9 URL(s)
- `/tamil-nadu/thoothukudi` — 9 URL(s)
- `/tamil-nadu/tiruchirappalli` — 9 URL(s)
- `/tamil-nadu/virudhunagar` — 9 URL(s)
- `/tamil-nadu/coimbatore` — 8 URL(s)
- `/tamil-nadu/villupuram` — 8 URL(s)
- `/tamil-nadu/madurai` — 7 URL(s)
- `/tamil-nadu/ramanathapuram` — 7 URL(s)
- `/tamil-nadu/tenkasi` — 7 URL(s)
- `/tamil-nadu/thanjavur` — 7 URL(s)
- `/tamil-nadu/tirupur` — 7 URL(s)
- `/tamil-nadu/kanniyakumari` — 6 URL(s)
- `/tamil-nadu/karur` — 6 URL(s)
- `/tamil-nadu/tirunelveli` — 6 URL(s)
- `/tamil-nadu/kallakurichi` — 5 URL(s)
- `/tamil-nadu/krishnagiri` — 5 URL(s)
- `/tamil-nadu/vellore` — 5 URL(s)
- `/tamil-nadu/kanchipuram` — 4 URL(s)
- `/tamil-nadu/nagapattinam` — 4 URL(s)
- `/tamil-nadu/tirupathur` — 3 URL(s)

## Verification

(run with --dist after a build)

Full per-URL mapping: `audits/tn-retired-slug-map.csv`.
