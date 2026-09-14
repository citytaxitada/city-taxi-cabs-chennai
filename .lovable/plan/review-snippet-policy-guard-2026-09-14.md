# Review Snippet Policy Guard

Approved scope: add a permanent check that protects the existing decision not
to publish review or rating data in the site's search data. No review markup is
added, nothing else changes.

## Audit result before building (evidence)

- No page, data file, prerender block or the site-wide template emits Review,
  AggregateRating, ratingValue or reviewCount. Live fetches of the homepage and
  `/tariff` confirm it.
- Search Console for the period the "Valid" count fell: clicks 405 → 506,
  impressions 53,192 → 58,299, average position 12.4 → 11.3. No loss.
- Conclusion: the decline is the expected result of a compliant clean-up.

Three places mention rating words but are **not** search markup, so the check
will allow them and say why:

| Place | Why it is fine |
|---|---|
| `src/config/ratingConfig.ts` | the display-only 4.8★ / 76 constants |
| Assistant business-reputation reply | plain data for the assistant, not search markup |
| Admin report checklist | internal wording, not published |

One genuine judgement call, flagged rather than silently allowed: the hotel
comparison page publishes each hotel's **star classification** (e.g. 5-star).
That is a hotel category, not a customer review, and it matches what the page
shows, so it stays and the check permits it narrowly.

## What gets built

1. **New file `scripts/audit-review-snippets.mjs`** — fails the checks if
   review or rating markup reappears anywhere in the project source (pages,
   data, schema helpers, prerender generator, public files, site template) or
   in the generated pages themselves, so it cannot be slipped in through a new
   helper. It never reads Search Console and never fails because a Google count
   moved.
2. **Register it** in `scripts/audit-all.mjs`, right after the existing
   rating-duplication check.
3. **Short policy note** added to `src/config/ratingConfig.ts` recording that
   the 4.8★ / 76 figure is a Google Business Profile signal, shown to visitors
   only, deliberately not published as search markup — so nobody "fixes" the
   Search Console count later by re-adding it.

## Untouched

Schema serializer, entity graph, local-business helper, pricing, booking,
database, analytics, assistant/MCP, login, payments, canonical addresses,
language tags, robots, page addresses, page structure, performance setup. No
review markup added, no review collection feature built.

## Validation to run

Full test suite, schema validation check, rating-duplication check, the new
review check, TypeScript check, production build, and the performance/bundle
check that runs with the build.

## Next step

This needs build mode to create the two script files and add the comment.
