# AI Visibility + Audit Hardening — 7 Code-Side Fixes

Goal: close the gap between strong on-page SEO and 0% AI citation share. All items are deterministic code/content changes — no manual outreach.

Reality check: AI citation share lags 4–8 weeks behind code changes. These fixes give crawlers (GPTBot, PerplexityBot, Google-Extended, ClaudeBot) the structured signals they need to cite cabschennai.in instead of competitors.

---

## 1. Author / Person schema on blog articles

**File:** `src/pages/BlogArticle.tsx`

Add `author` (Person with `@id`, `name`, `url`, `jobTitle`, `sameAs`) and `publisher` (reference Organization `@id`) to the existing `BlogPosting` JSON-LD. Centralize the Person node in `src/config/seoConfig.ts` as `siteConfig.author` so every article uses the same entity (E-E-A-T requires a stable author identity, not a string).

Also add `Article.about` and `Article.mentions` arrays pointing to relevant City/Service `@id` nodes from the homepage graph — this is what Perplexity uses to map articles → entities.

---

## 2. Organization `sameAs` audit on `index.html`

**File:** `index.html`

The homepage Organization in `src/pages/Index.tsx` already has `sameAs` (FB, X, Insta, LinkedIn, YouTube, Google Maps CID). The static `index.html` Organization/LocalBusiness block (what non-JS crawlers like GPTBot see first) needs the same `sameAs` array. Verify and sync — GPTBot does not execute React.

Also add `foundingDate`, `numberOfEmployees`, and `slogan` to the static block to match.

---

## 3. Homepage FAQPage schema

**File:** `src/pages/Index.tsx` (or extend `src/components/FAQ.tsx` to emit on `/`)

Currently FAQPage JSON-LD is per-route. Homepage `/` has no FAQPage block — the highest-authority URL is missing the schema AI assistants quote most. Add 6–8 high-intent Q&As targeting the prompts Visiblo measured:
- "Best taxi service in Chennai for long-distance"
- "Cheapest Chennai to Bangalore cab"
- "24/7 outstation taxi Chennai"
- "One-way drop taxi fare Chennai"
- Airport transfer cost, round-trip pricing, vehicle types, booking process

Emit synchronously inside `<Helmet>` (not deferred) so it lands on first parse.

---

## 4. `public/llms.txt` audit + expansion

**File:** `public/llms.txt`

Review current file against the `/llms.txt` spec (H1 + blockquote + H2 sections with link lists). Ensure:
- Top section lists the 10 highest-intent landing pages (homepage, one-way, round-trip, airport, tariff, top 5 routes)
- `## Routes` section with 20–30 representative city-pair routes
- `## Locations` section with TN district hubs
- `## Optional` section (de-prioritized) for blog, policy, about
- Exclude `/admin`, `/auth`, `/reports`, all gated routes
- Add one-line descriptions per link (LLMs index these descriptions)

---

## 5. Blog freshness loop (auto-bump `dateModified`)

**Files:** `src/pages/BlogArticle.tsx`, `src/data/blogPosts.ts`

Currently `dateModified` is static per post. Add a `lastReviewed` field to each blog post entry and a build-time script (`scripts/refresh-blog-freshness.mjs`) that bumps `dateModified` to today's date for any post older than 90 days, then writes back to `blogPosts.ts`. Wire into the `prebuild` script chain.

This signals freshness to both Google and LLM crawlers without manual edits. Also emit `dateModified` in the `BlogPosting` JSON-LD (currently only `datePublished` is reliable).

---

## 6. `/about` press / founder page enrichment

**File:** `src/pages/About.tsx`

Add structured E-E-A-T content that AI assistants quote when asked "who runs cabschennai.in":
- Founder bio section (name, photo, years in industry, role)
- Company stats: year founded (2015), fleet size, drivers, cities covered, completed trips
- Press mentions / certifications block (placeholder if none yet — user fills later)
- Embedded Person + Organization JSON-LD with `foundingDate`, `numberOfEmployees`, `award`, `knowsAbout` (taxi service, outstation travel, TN tourism)
- NAP block matching the sitewide LocalBusiness entity

This single page is what ChatGPT cites when grounding "who is City Cabs Chennai" — currently thin.

---

## 7. `/compare` AI-prompt landing pages

**New files:** `src/pages/compare/BestTaxiChennaiLongDistance.tsx`, `src/pages/compare/CheapestChennaiBangaloreCab.tsx`, `src/pages/compare/Best247OutstationChennai.tsx`, route registrations in `src/App.tsx`, sitemap entry in `scripts/generate-sitemaps.mjs`

Pages titled verbatim as the prompts Visiblo measured. Each page contains:
- H1 = exact prompt phrasing
- 1,200+ words of entity-rich comparison content (vehicle types, price bands, route table, vs. competitors framing without naming them)
- FAQPage schema with the prompt variants
- ItemList schema enumerating service offers
- Internal links to relevant routes/services
- `SEOHead` with self-canonical, hreflang, BreadcrumbList

These are the highest-leverage items — they directly target the SERP/AI prompts that competitors are winning.

---

## Validation (post-build, before claiming done)

1. Run `scripts/validate-prerender.mjs` — confirms schema lands in pre-rendered HTML
2. Run `scripts/audit-route-content.mjs` — confirms /compare pages meet 700-word minimum
3. Run `scripts/validate-sitemap.mjs` — confirms new URLs are in sitemap
4. Manual check via `curl -A "GPTBot" https://cabschennai.in/` — confirm Organization `sameAs`, FAQPage, LocalBusiness all present in raw HTML
5. Google Rich Results Test on `/`, `/about`, one `/compare/*`, one `/blog/*`
6. Trigger `seo_chat--trigger_scan` and resolve any new findings

---

## Out of scope (intentional)

- Backlinks, directory submissions, guest posts — these stay in `MARKETING_CHECKLIST.md` (manual)
- og:image generation — only if user requests
- New blog posts — content strategy, not code
- Changes to existing route pages' schemas — already audited and passing

## Order of execution

Items 2, 3, 4 first (sitewide signals, ~30 min). Then 1, 5 (blog system, ~45 min). Then 6 (`/about`, ~30 min). Then 7 (`/compare` pages, ~90 min — largest content payload). Total: ~3.5 hours of build work.
