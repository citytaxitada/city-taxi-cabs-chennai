---
name: FAQ rich-result deprecation (May 7 2026)
description: FAQ rich results are being removed from Google Search; the GSC FAQ valid count will naturally fall toward zero — keep FAQPage JSON-LD for AI Overviews / Perplexity / ChatGPT Search.
type: constraint
---

**Rule:** the GSC "FAQ" rich-result panel is being decommissioned. Per Google's own banner in Search Console: *"As of May 7, 2026, FAQ rich results are no longer appearing in Google Search. The FAQ rich result report will be removed in June 2026."*

- **Do NOT** treat a falling FAQ valid count as a regression — it tracks Google's deprecation, not our code.
- **Do NOT** remove `FAQPage` JSON-LD from pages. It is still consumed by AI Overviews, Perplexity, ChatGPT Search, and Bing — losing it would hurt AI-answer citations.
- Keep the `.faq-answer` CSS class on `AccordionContent` so the `SpeakableSpecification` selector continues to target answers.
