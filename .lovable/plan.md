# Soft 404 audit — findings (audit only, no changes made)

Measured live on cabschennai.in on 2026-09-29, fetched as Googlebot.

## A. Current status of the 7 URLs

| URL | HTTP | Canonical | Robots | Title / H1 in raw HTML | Page-specific text before scripts run | Structured data | Status |
|---|---|---|---|---|---|---|---|
| /tamil-nadu/nagapattinam | 200, no redirect | self | index,follow | yes / yes | about 8.2k chars (intro, facts, 4 FAQs) | 2 blocks | HISTORICALLY AFFECTED, NOW FIXED (medium confidence) |
| /tamil-nadu/thoothukudi | 200 | self | index,follow | yes / yes | same template, about 8k chars | 2 | same as above |
| /tamil-nadu/tenkasi | 200 | self | index,follow | yes / yes | same template | 2 | same as above |
| /tamil-nadu/villupuram | 200 | self | index,follow | yes / yes | same template | 2 | same as above |
| /drop-taxi-chennai | 200 | self | index,follow | yes / yes | about 10.7k chars | 2 | SAFE / NOT SOFT 404 (high confidence) |
| /chennai-to-tada-taxi | 200 | self | index,follow | yes / yes | about 10.5k chars | 2 | SAFE / NOT SOFT 404 (high confidence) |
| /book-reliable-cab-in-chennai | 200 (1.2 KB redirect page) | /cab-booking-chennai | noindex,follow | title only, no H1 | 114 chars: "Redirecting to…" | none | EXPECTED, NOT A DEFECT |

None of the pages contains "not found" or "404" text.

## B. Family grouping
- **Family A (districts):** all 4 pages come from the same district template and the same prerender output (about 49.4–49.6 KB, 212 internal links, identical layout). They share one outcome, so one conclusion covers all four.
- **Family B (/drop-taxi-chennai)** and **Family C (/chennai-to-tada-taxi):** both have full, page-specific content in the raw HTML.
- **Family D (/book-reliable-cab-in-chennai):** a retired URL. The site serves a small page that forwards to /cab-booking-chennai immediately and is marked noindex.

## C. Evidence and reasoning
- **Families B and C:** full content, headings, FAQs, fares and structured data all appear before scripts run. Nothing would look empty to Google, so the 2026-09-22 verdict most likely reflects an older crawl.
- **Family A:** each page returns 200 with a real heading, self-canonical and indexing allowed. But the page's own content is short: one paragraph, a line of facts, 4 FAQs. It sits inside roughly 5k+ characters of shared site-wide link lists that are identical on every district page, and Thoothukudi and Tenkasi have no distance or fare in their titles. Google isn't treating these as missing pages. The more likely reading is thin, near-duplicate pages within a set of template pages. That can still trigger "Soft 404" on the next crawl, so the risk is still plausible, not ruled out.
- **Family D:** Google labels a "200 + instant forward + noindex" page as Soft 404 or "Page with redirect". That's the expected result for a retired URL and doesn't hurt the site. Only a real server-side 301 (a hosting-level rule) would clear the label.

## D. Shared root cause
- Nothing in the prerender system causes this across the site, and nothing reproduces as an empty page.
- Family A has one common, template-level factor: little page-specific text compared with the shared boilerplate.
- Separate side finding, not among the 7 URLs: a made-up missing URL (/zzz-nonexistent) also returns **200** instead of 404. Every mistyped or outdated link therefore looks like a Soft 404 to Google. This is a hosting limitation (Lovable serves the app shell for every path) and can't be changed from app code.

## E. Already safe
/drop-taxi-chennai, /chennai-to-tada-taxi.

## F. Pages that may need a Build change
Only Family A (4 district pages), and only if you want to lower the risk of a repeat verdict. No page needs an urgent fix.

## G. Smallest possible Build scope (proposed, not started)
One change to the district template, applied to all 4 pages together:
- Add 2–3 district-specific facts to the prerendered page (key towns or pickup points, route or highway, travel-time notes), using only facts already in the project data.
- Include the distance and starting fare in the title wherever canonical data exists; Thoothukudi and Tenkasi currently have none.

After publishing, you run "Validate fix" in Search Console again. No changes to robots, sitemaps, canonicals, Check 47, fares or redirects.

## H. No action needed
/drop-taxi-chennai, /chennai-to-tada-taxi, /book-reliable-cab-in-chennai (the label is expected; leave it). You can restart validation for these now.

## Limits
- This measures today's live output. I couldn't retrieve the exact HTML Google fetched on 2026-09-22.
- Search Console can take weeks to re-check pages.
