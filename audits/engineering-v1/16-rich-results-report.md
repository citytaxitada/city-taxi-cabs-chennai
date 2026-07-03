# 16 · Rich Results Report

## Eligibility Matrix

| Type | Emitted | Eligible? | Notes |
|---|---|---|---|
| Organization | ✓ sitewide | ✓ | Passes |
| LocalBusiness | ✓ sitewide | ✓ | With AggregateRating |
| TaxiService | ✓ sitewide | ✓ | No SERP treatment but AI-useful |
| WebSite + SearchAction | ✓ | ✓ | Sitelinks Search Box eligible |
| BreadcrumbList | Partial | ✓ where present | Extend to all templates |
| FAQPage | ✓ where visible | Deprecated for SERP | Retained for AI Overviews |
| Review / AggregateRating | ✓ sitewide only | ✓ | Correct — no per-page duplication |
| CollectionPage | ✓ ServiceNetwork | ✓ | Phase 2.5 |
| Speakable | ServiceNetwork only | ✓ | Extend to top routes |
| TaxiReservation (ReserveAction) | ✓ per route | Emerging | Booking action markup |

## Findings

### RR1 · Breadcrumb everywhere (Medium)
Confirm every prerendered URL emits BreadcrumbList.

### RR2 · Deprecated FAQ (Info)
Per `mem://seo/faq-rich-result-deprecation`, expect no FAQ rich thumbnails; do not remove markup — it fuels AI Overviews.

## Severity Roll-up
Critical 0 · High 0 · Medium 1 · Low 0
