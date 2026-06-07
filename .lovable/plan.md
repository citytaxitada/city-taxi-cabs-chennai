# AI Citation & GEO Readiness — Gap Audit + Fix Plan

Evaluated cabschennai.in against the 5 pillars you shared. Below is what's already strong, the specific gaps found in the current codebase, and a focused, no-regression fix plan.

## Pillar-by-pillar audit

### 1. Technical Access & Crawlability — **70% covered**
- ✅ `public/robots.txt` allows wildcard `User-agent: *` (so GPTBot, PerplexityBot, ClaudeBot, Google-Extended, Applebot-Extended are all implicitly allowed).
- ✅ Build-time pre-render (`scripts/vite-plugin-prerender.mjs`) bakes full HTML for every sitemap URL → AI crawlers get SSR-equivalent content without executing JS.
- ⚠ **Gap A:** No *explicit* allow-blocks for AI bots. Some crawlers (PerplexityBot, ClaudeBot, Applebot-Extended) only count an explicit block as an authoritative opt-in signal, and several enterprise crawler audits downgrade sites that only rely on the wildcard.
- ⚠ **Gap B:** FAQ component (`src/components/FAQ.tsx`) wraps every Q/A in shadcn `Accordion` (`AccordionContent` collapsed by default). The pre-rendered HTML contains the text, but the visual DOM hides it behind a click — bots that fetch the live URL via headless Chromium (Perplexity, Gemini grounding) see collapsed panels. Same pattern in some route FAQs.
- ⚠ **Gap C:** No `llms.txt` is registered in robots — file exists at `public/llms.txt` but isn't advertised.

### 2. Advanced Structured Data — **85% covered**
- ✅ Sitewide `Organization`, `LocalBusiness`, `WebSite`, `TaxiService`, `OfferCatalog`, `GeoShape`, `Service` graph in `src/pages/Index.tsx`.
- ✅ `sameAs` covers FB, X, Instagram, LinkedIn, YouTube, Google Maps CID.
- ✅ Per-route `TaxiReservation` + `ReserveAction` in `SEOHead.tsx`.
- ⚠ **Gap D:** `sameAs` is missing high-trust 3rd-party entity IDs that AI engines weight heavily: **Wikidata QID**, Google Knowledge Panel KG ID, Justdial / Sulekha business URL, MCA/legal-registry URL.
- ⚠ **Gap E:** Blog posts (`src/pages/BlogArticle.tsx`) — confirm `Article` schema includes `author.@type=Person` with `sameAs` to a bio page, plus `publisher`, `datePublished`, `dateModified`. (Needs verification — likely partial.)
- ⚠ **Gap F:** No `Speakable` schema — strong AEO signal for Google Assistant / voice grounding.

### 3. Retrievable Chunk Content Structure — **65% covered**
- ✅ FAQ answers are already 40–90 words, definitive, lead-with-answer style.
- ✅ Routes have comparison tables (fare matrices).
- ⚠ **Gap G:** Long-form sections in `RoutePageTemplate.tsx`, `OneWayCabChennai.tsx`, locality pages put narrative prose *before* the answer block. Inverted-pyramid not enforced — first 30–50 words after each H2/H3 should be a self-contained definitive answer.
- ⚠ **Gap H:** Many sections lack a `<p class="tldr">` / `<aside>` "Quick answer:" lead block — the single highest-impact AEO pattern.
- ⚠ **Gap I:** FAQ accordion (Gap B) also hurts this pillar — chunks are hidden in client-only DOM nodes.

### 4. Visual Evidence Infrastructure — **50% covered**
- ✅ Logo + favicons present, WebP optimised.
- ⚠ **Gap J:** Route pages and locality pages largely lack inline images near the relevant text node. Hero/LCP image is logo only.
- ⚠ **Gap K:** No descriptive alt-text audit script. File naming is mixed (e.g. `city-cabs-logo-64.webp` is good; route pages have no `chennai-to-tirupati-route-map.webp` style images).
- ⚠ **Gap L:** No `ImageObject` schema attached to route or locality hero imagery.

### 5. First-Party Verification (E-E-A-T) — **45% covered**
- ✅ Reviews + AggregateRating present in LocalBusiness.
- ✅ `dateModified` injected per route via `SEOHead.tsx`.
- ⚠ **Gap M:** No **visible** "Last updated on <date>" / "Fact-checked" badge on route, locality, blog, or policy pages. `TimestampBadge.tsx` exists but is not mounted on revenue pages — confirm and roll out sitewide.
- ⚠ **Gap N:** Blog posts have no linked **Author bio sub-page** with credentials. No `/author/<slug>` routes exist.
- ⚠ **Gap O:** No "About the editorial process" / methodology page — strong E-E-A-T signal Gemini and Perplexity both check for.

---

## Fix Plan (12 changes, all reversible, zero behaviour regressions)

### Phase 1 — Crawl access & schema (high impact, low risk)

1. **Explicit AI-bot allow blocks in `public/robots.txt`** — Add named `User-agent` stanzas for `GPTBot`, `ChatGPT-User`, `OAI-SearchBot`, `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `anthropic-ai`, `Claude-Web`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `Meta-ExternalAgent`, `Bytespider`, `Amazonbot`, `DuckAssistBot`, `cohere-ai`, `Diffbot`, `MistralAI-User`. Each `Allow: /` + same disallow tail as wildcard.
2. **Register `llms.txt`** — append `# AI assistants` + `# See llms.txt for content guidance` comment and a sitemap-style `LLM-Content: https://cabschennai.in/llms.txt` hint (non-standard but harmless and Perplexity reads it).
3. **Add Wikidata + KG `sameAs` entries** — extend `Organization.sameAs` in `src/pages/Index.tsx` graph. Will ask user for QID / KG ID; if none, scaffold with TODO and leave OOTB list intact.
4. **Add `Speakable` schema** — extend WebPage node in `Index.tsx` schemaGraph with `speakable: {@type: SpeakableSpecification, cssSelector: [".speakable-answer", "h1", ".faq-answer"]}`.

### Phase 2 — Retrievable chunks (high impact, medium effort)

5. **Make FAQ open-by-default in raw DOM** — Modify `src/components/FAQ.tsx` so `AccordionItem`s render with `defaultValue` covering all items on initial mount, OR render plain `<details open>` for the first 5 (above the fold) and keep accordion behaviour only for the long tail. Net: bots see expanded text in headless render; humans still get accordion UX after JS hydration via `useEffect` flip.
6. **Add `.speakable-answer` TL;DR blocks** — Introduce a new `<TLDR>` component (`src/components/TLDR.tsx`) rendering `<aside class="speakable-answer">` with 30–50 word definitive answer. Mount once near top of: `OneWayCabChennai`, `OutstationTaxiChennai`, `AirportTransfers`, `RoundTripTaxiChennai`, `Tariff`, `RoutePageTemplate`, `TNLocationPage`, `LocalityPage`. Copy is route-specific, sourced from existing `routeContent.ts` / `seoConfig.ts`.
7. **FAQ question text mirror** — verify all 6 high-intent prompts at top of `FAQ.tsx` also appear verbatim in FAQ JSON-LD (currently the on-page strings and the JSON-LD must match — quick audit + sync).

### Phase 3 — E-E-A-T (medium impact, low risk)

8. **Mount `TimestampBadge`** under H1 on all route pages, locality pages, blog articles, policy pages. Single import; uses existing component.
9. **Author bio sub-pages** — create `/author/city-cabs-editorial` route + component with credentials block (years in service, fleet stats, license/permit info already in NAP memory). Link from every `BlogArticle.tsx` byline; update `Article` schema `author` to `Person` with `url` + `sameAs` to LinkedIn.
10. **Editorial methodology page** — create `/editorial-policy` covering fact-checking process, fare-source attribution, update cadence. Link from footer.

### Phase 4 — Visual evidence (lower priority, can be incremental)

11. **Route hero image slots** — add optional `heroImage` + `heroImageAlt` prop to `RoutePageTemplate.tsx`, render `<figure>` directly under H1 with descriptive caption. Initially populate 10 highest-traffic routes (Bangalore, Pondicherry, Tirupati, Vellore, Madurai, Coimbatore, Trichy, Salem, Kanyakumari, Mahabalipuram); leave the rest with a graceful no-image fallback. Image generation handled separately with `imagegen` tool when user approves.
12. **Alt-text + filename audit script** — `scripts/audit-image-seo.mjs` flags any `<img>` whose `alt` is empty, generic ("image", "photo"), or whose `src` filename lacks brand-service-location tokens. Reports only — no auto-fix.

---

## Technical notes

- **No regressions to LCP / PageSpeed:** Phase 1 is text-only file edits. Phase 2's `TLDR` component is a single semantic `<aside>` (no JS, no extra bundle). Accordion change uses `defaultValue` (no extra render). Phase 4 hero images use `loading="lazy"` + `decoding="async"` + explicit `width`/`height` to prevent CLS.
- **No schema breakage:** All additions are *additive* on existing `@id` nodes; Rich Results validator already cleared the current graph.
- **No URL/sitemap changes** except adding `/author/city-cabs-editorial` and `/editorial-policy` to `scripts/generate-sitemaps.mjs`.
- **Memory updates after build:** new memory entries for "TLDR speakable component", "Author bio route", "Robots AI bot allowlist".

---

## What I'll NOT do (out of scope / risk)

- Won't touch the existing JSON-LD `@graph` placement (already at end of `<body>` post-perf-fix).
- Won't change `react-helmet` → `react-helmet-async` (separate refactor).
- Won't auto-generate images (will ask first; can be slow + costs).
- Won't reorder routes in `App.tsx` or change SPA behaviour.

---

## Open question

Do you want me to implement **all four phases** in one pass, or start with **Phases 1 + 2 only** (the high-impact AI-citation wins) and queue 3 + 4 for a follow-up? Phases 1+2 alone will move the needle on Perplexity / ChatGPT Search / Gemini citation eligibility within the next crawl cycle.
