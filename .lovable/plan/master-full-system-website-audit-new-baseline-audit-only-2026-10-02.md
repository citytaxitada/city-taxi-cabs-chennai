# Master full-system website audit — new baseline (audit only)

Nothing changes during this audit: no code, content, database writes, migrations, deletions, configuration, deployment or live payment. Security checks are defensive and non-destructive only. Secrets and customer details are redacted.

Earlier results (including the 2 Oct audit and the 60/60 baseline) are treated as unproven and re-tested against the current source and the live site.

## Deliverables (saved to Files)

- `master-audit-2026-10_v2.md` — follows the 57-section brief, with the report layout from section 54 and the final executive answer from section 57. Versioned so the 2 Oct report isn't overwritten.
- `master-audit-matrix-2026-10.csv` — uses exactly the section 55 columns, with STATUS and SOURCE values from the brief's lists.
- `master-audit-evidence/` — screenshots, crawl exports and audit logs, all redacted.

## How each group is checked


| Brief sections                                                                  | Method                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1–3 Inventory, architecture, infrastructure                                     | Repository and dependency inventory; map which file is the single source for each fact; live DNS, TLS, headers, CDN and redirects                                                                                                                                                                          |
| 4, 42 Security, database                                                        | Security scan, database linter, review of access rules and grants, edge function access settings, secrets present (names only), exposed keys in client code, response headers. No attacks                                                                                                                  |
| 5–7, 43–44 Booking, leads, analytics, payment, notifications                    | Live booking flow on desktop and mobile, run up to submission. Failure cases (Maps/reCAPTCHA blocked, double submit) tested without paying. Razorpay order/verify/webhook code plus database rows. Read-only lead/booking counts and event map. Notification status fields                                 |
| 8, 11–12, 17, 20–21, 32, 45 Technical SEO                                       | Full crawl of the live sitemap plus the built pages. Checks: status codes, canonicals, robots, AI-crawler access, hreflang, soft-404, headings, metadata, images, internal links, orphan pages                                                                                                             |
| 9–10 Search Console, Bing                                                       | Search Console snapshot and queries through the connected account. Bing is marked NOT_VERIFIED unless access exists                                                                                                                                                                                        |
| 13–14, 39–40 Performance, UX, design, code                                      | PageSpeed Insights (retry; NOT_VERIFIED if the quota is still exhausted); production build sizes; existing performance budget audits; mobile screenshots                                                                                                                                                   |
| 15–16, 19, 33–35, 38 Content quality, homepage, freshness, keywords, page types | Word counts, duplicates, freshness dates, E-E-A-T signals; Semrush keyword and domain data for India where available                                                                                                                                                                                       |
| 18, 46 Structured data                                                          | Every JSON-LD block checked against Google-supported types, duplicates, and prices compared with the fare sources                                                                                                                                                                                          |
| 22–24, 47–50 Backlinks, social, local, entity, SERP                             | Semrush backlinks; consistency of business name, address and phone; sameAs links; areaServed. No invented locations                                                                                                                                                                                        |
| 25–31, 37 AEO, AI search, voice, chatbot, WhatsApp, MCP, agents                 | Score direct answers on key pages; web-search spot checks; call the MCP endpoint read-only; accessibility-tree check of the booking flow. AI citations are reported only when observed; ChatGPT, Gemini, Perplexity, Claude, Grok and Copilot answers are marked NOT_VERIFIED where they cannot be queried |
| 41 File cleanup                                                                 | List unused files, scripts and old audit/plan clutter as removal candidates only. Nothing is removed                                                                                                                                                                                                       |
| 51–53, 56 Completion, estimate, roadmap, verifying completed work               | Weighted completion per area. Each item listed in section 56 is re-verified and, if still correct, marked "already complete / do not rebuild". Development days and external waiting days come from matrix effort hours and dependencies                                                                   |


## Ground rules

- PASS only with production or tool evidence; anything else is NOT_VERIFIED with the reason.
- Gaps are labelled as Google requirement, documented recommendation, industry practice, or optional enhancement. llms.txt is never called a Google requirement.
- No fixes, even small ones, until you have reviewed the report.

## Technical notes

- Tools used: live Playwright scripts under /tmp/browser, curl, read-only SQL, the project's existing `scripts/audit-*.mjs` scripts, Search Console diagnose and read-only gateway calls, Semrush, security scan and linter.
- Effort estimate: hours per matrix row, added up per batch. External waits (re-crawl, Razorpay or WhatsApp setup, review acquisition) are tracked separately to give best / realistic / conservative dates.  
  
1. Add production-build identity
  Under sections 1–3, add:
  > **Record the current production deployment/build identifier (commit/build hash/version/timestamp where available) and compare it with the source/repository state. Report any source-versus-production mismatch before evaluating functionality.**
  This is important because you have already had situations where a verified build and the publicly deployed version could differ.
  ### 2. Add explicit booking regression status
  Under sections 5–7, add:
  > **Explicitly test and report the complete normal booking path separately from the lead/enquiry path: search → quote → booking form →** `create_public_booking` **→ booking reference → payment handoff. Do not infer booking health from lead tests.**
  This closes the exact proof gap we identified earlier.
  ### 3. Make the final completion estimate dependency-aware
  Under sections 51–53, add:
  > **Separate remaining work into development effort, QA/release effort, external-account work, and unavoidable waiting periods. Do not convert effort hours directly into calendar days without accounting for dependencies and parallel work.**
  That will make the final “how many days to completion?” answer much more realistic.