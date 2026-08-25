# Homepage Heading Semantic Cleanup v1.1

Audited the live homepage DOM: 43 headings today (1 H1, 9 H2, 13 H3, 20 H4). Under the rule "keep a heading when it introduces a real subsection", almost every remaining heading is already justified — the earlier v1.0 pass had already demoted the locality cards, route cards, feature labels and service feature labels to `<p>`.

## Current heading tree (43)

```text
H1  Cabs in Chennai — Outstation & Airport Drop Taxi Service
H2  Book Your Cab Now                                (booking widget section)
H2  Professional Cab Services in Chennai
  H3  Outstation / Airport / One Way / Full Day / Hourly / Tour / Luxury   (7)
H2  Why customers choose City Cabs Chennai
  H3  Booking Confidence
  H3  Business Support
  H3  City Cabs Chennai at a glance
H2  What happens after you book
H2  Chennai Service Coverage
H2  Chennai's Premier Outstation Cab Service Provider
  H3  Why Choose Our Cab Service?
  H3  Comprehensive Cab Solutions
H2  Popular Outstation Routes
H2  Cab Service Across Tamil Nadu
H2  Frequently Asked Questions
  H3  Booking / Airport / Pricing / Payments & Invoice / More Questions   (5)
    H4  20 FAQ questions (accordion triggers)
```

## Change to make (1 demotion)

| Heading | Action | Reason |
|---|---|---|
| `H3 City Cabs Chennai at a glance` (`src/components/home/ServicePromiseBlock.tsx`, line 77) | `h3` → `p`, identical classes and text | It is a card label over a definition list of facts, not a document subsection. It is also the only H3 in that section that does not head a content group. |

Result: **43 → 42 headings** (1 H1, 9 H2, 12 H3, 20 H4).

## Kept deliberately (rule 18)

- 7 Services H3s — each heads an `<article>` with description, feature list and CTA. Genuine subsections.
- `Booking Confidence` / `Business Support` — each heads a distinct promise list.
- `Why Choose Our Cab Service?` / `Comprehensive Cab Solutions` — each heads a real paragraph column in the About section.
- 5 FAQ group H3s and 20 FAQ question H4s — required for screen-reader navigation of the accordion (rule 7).
- `Book Your Cab Now` H2 — labels the booking panel region.

## Technical notes

Single tag swap: `<h3 className="text-lg font-bold mb-4">` becomes `<p className="text-lg font-bold mb-4">`. No text, class, link, layout, metadata, JSON-LD, pricing or data changes. No imports added or removed, so zero bundle delta.

## Validation

1. Re-dump the live heading tree (before/after) via Playwright.
2. Confirm one `<title>`, one H1, unchanged canonical.
3. Run tests, production build, and the perf budget audit; confirm `index.html` and initial JS sizes unchanged.
4. Visual check of the promise section at mobile width.

If you expected a larger reduction, the honest answer is that the remaining 42 headings are semantically earned; cutting further would only chase a third-party score at the cost of document structure.
