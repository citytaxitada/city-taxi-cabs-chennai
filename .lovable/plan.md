# Master audit: online booking, SEO, AEO/GEO, AI, entity (audit only)

Nothing on the site changes during this audit: no code, content, database, schema, configuration, fares, route facts or 60-page baseline. The only output is a report saved to Files: `master-audit-2026-10.md`, plus a CSV of the matrix.

## How each area will be checked

| Area | Method |
|---|---|
| A. Online booking | Playwright on desktop (1280px) and mobile (390px) against the local preview and the live cabschennai.in. Steps covered: search, quote, quote callback, booking form, validation errors, double-click submit, network failure (blocked requests), Maps and reCAPTCHA blocked, booking reference, quote-to-booking price match. Razorpay order creation, webhook signature handling and retry are reviewed in code and backend logs. No real payment is made. Cancellation and refund paths are reviewed in code and the admin flow. |
| B. Funnel analytics | Capture every analytics event fired along the funnel in the browser, then compare against the required chain from landing to payment success. Check that phone and WhatsApp taps stay separate from leads. Check the GA4 buffering and that attribution survives to submission. |
| C. Technical SEO | Crawl the built site and the live sitemap. Covers status codes, canonical tags, robots rules, noindex, redirects, orphan pages, thin and duplicate pages, H1 headings, metadata length, image alt text, prerender-versus-React match, console errors, HTTPS. Core Web Vitals including INP come from PageSpeed Insights (live), where reachable. |
| D. Commercial truth | Re-run the existing fare-truth, commercial-facts and pricing-consistency audits. Also scan booking, quote, route, service and location pages against the canonical fare and route sources. |
| E. Local / entity / GEO | Extract every Organization, LocalBusiness, Service and areaServed block and every address, phone and sameAs link. Compare against the business facts source and the coverage authority. Flag duplicates and any implied physical location that is not a real office. |
| F. AEO / AI search | Score direct-answer blocks, citation-ready facts, freshness dates and query coverage on key commercial pages. Read Search Console performance through the connected account. Bing/Copilot and Google AI answers are tested by web search where possible. Search Console Generative AI and Bing Webmaster AI data are reported only if accessible; otherwise marked "not accessible", never guessed. |
| G. Agent-ready booking | Use the accessibility tree to check whether every booking step has labelled, standard controls an AI agent could operate. Covers location pickers, date and time pickers, vehicle selection and payment hand-off, and any step that needs human-only visual interaction. |
| H. Structured data | Check every JSON-LD type against current Google-supported types. Look for duplicates, stale prices, mismatches with visible content, hidden-content markup, and Product or Merchant markup misuse. |
| I. Trust / E-E-A-T | Review About, Contact, official profiles, policies, support details, authorship and freshness signals, and first-party evidence. |
| J. Market-standard gaps | Compare against mature cab-booking sites. Each gap is labelled as one of: Google-supported requirement, documented recommendation, industry practice, or optional enhancement. |

## Report layout

1. Master matrix with these columns: Area, Check, PASS/FAIL/PARTIAL, Evidence, URL/File, Severity P0–P3, Market-standard basis, Recommended action.
2. Critical blockers affecting online bookings.
3. SEO and indexing blockers.
4. AEO, GEO and AI visibility gaps.
5. Local and entity gaps.
6. Analytics and attribution gaps.
7. Agent-ready booking gaps.
8. Already completed, so no rebuild needed. This includes: lead capture and CRM, the six lead controls, the Bangalore, Sullurupeta and Sri City fact sources, the 60/60 baseline, and attribution.
9. Final prioritised roadmap, as small build batches.

## Ground rules

- llms.txt is not treated as a Google requirement.
- No unsupported schema and no invented locations or entity signals are recommended.
- Any check that cannot be run is marked "not verified", with the reason. Examples: a real Razorpay payment, inaccessible Bing data.
- Implementation starts only after you review the report.

## Already known going in (to be confirmed in the report)

- WhatsApp Business alerts fail because WhatsApp rejects the configured phone number ID.
- A public test enquiry and an earlier homepage audit flagged `/` as thin (93 words) in one prior audit file. This will be re-measured, not assumed.
