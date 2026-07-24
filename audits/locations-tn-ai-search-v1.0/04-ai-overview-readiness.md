# AI Overview Readiness

_Signals AI Overviews and AI Mode use to decide whether to quote a page: TLDR answer-first block, Speakable JSON-LD, freshness (`dateModified`), entity grounding, quotable 40–80 word passages._

## Chennai locality template (`src/pages/LocalityPage.tsx`)

| Signal | Present | Impact |
|---|---|---|
| WebPage JSON-LD | YES | Baseline |
| BreadcrumbList | YES | Baseline |
| `dateModified` field | YES (dynamic — churn risk) | Freshness |
| TLDR block | **NO — P0 gap** | AIO citation |
| AICitationStack | **NO — P0 gap** | Quick Facts / Takeaways |
| SpeakableSpecification | **NO — P0 gap** | Voice + AI |
| FAQPage schema | YES | Question retrieval |
| Place / LocalBusiness | YES | Entity grounding |
| Wikidata sameAs | **NO — P0 gap** | KG disambiguation |
| LocalityKnowledgeBlock | YES | Content depth |

## TN district template (`src/pages/TNLocationPage.tsx`)

| Signal | Present |
|---|---|
| WebPage JSON-LD | YES |
| BreadcrumbList | YES |
| `dateModified` | YES |
| TLDR block | **NO — P0 gap** |
| AICitationStack | **NO — P0 gap** |
| Speakable | **NO — P0 gap** |
| FAQPage | YES |
| Place schema | YES |
| Wikidata sameAs | **NO — P0 gap** |
| DistrictKnowledgeBlock | YES |
| Indexability gate | YES |
| noindex fallback | YES |

## Verdict

Both templates ship strong baseline schema (WebPage + Breadcrumb) but lack the **AI-search stack** (TLDR + AICitationStack + Speakable + Wikidata sameAs) that we shipped for reverse-route pages in v1.0. Adding these — additive-only, template-level — would unlock AI Overview citation eligibility for **66** URLs simultaneously.
