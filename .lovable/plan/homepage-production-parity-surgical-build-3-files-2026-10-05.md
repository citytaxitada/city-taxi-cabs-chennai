# Homepage Production Parity — Surgical Build (3 files)

## 1. src/components/home/ServicePromiseBlock.tsx (line 33)
- Before: `value: "24×7 · Advance booking supported"`
- After: `value: businessFacts.hoursOfOperation` (already imported; renders "24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support.")

## 2. src/components/Footer.tsx
- Line 256: "Contact Us - Available 24/7" -> "Contact Us"
- Line 286: "Operating Hours: 24 Hours, 7 Days a Week | Response Time: Within 5 minutes" -> "24/7 on advance booking (05:00–22:00 human support)". Response-time claim removed; no replacement claim.

## 3. scripts/vite-plugin-prerender.mjs (line 85, STATIC_PAGE_META['/'] only)
- h1: "City Cabs Chennai – Trusted Taxi Service" -> "Cabs in Chennai — Outstation & Airport Drop Taxi Service"
- intro: replaced with the exact Hero.tsx:80 / index.html intro string (byte-identical, includes ₹15/km one-way, ₹14/km round-trip, canonical support hours). Removes "trusted", "driven by chauffeurs", "operate 24/7".
- title/description untouched. No other route touched (/airport-transfers, /sri-city untouched).

## Validation (single pass, no retry loop)
- tsgo typecheck
- rg the three files for the approved strings and absence of the old ones
- Compare prerender '/' h1/intro to Hero.tsx strings
- No full test suite, no repeated builds. Report before/after, result, publish readiness, then stop.
