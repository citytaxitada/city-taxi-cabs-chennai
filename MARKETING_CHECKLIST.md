# Off-Page SEO Checklist — Path to #1 for "Chennai Drop Taxi"

The site is now technically optimised for #1 (lean sitemap, tiered priorities,
rich-result schema on every route, reciprocal internal links, CTR titles with
price hooks, sticky mobile CTA, `/review` GBP redirect). The remaining unlocks
are **off-page** — they cannot be done in code. Track them here.

## 1. Google Business Profile (highest ROI for Maps #1)

- [ ] Get the **Place ID** from the GBP dashboard and replace `GBP_REVIEW_URL`
      in `src/pages/Review.tsx` with the real `placeid=...` value.
- [ ] Print 200 QR-code stickers pointing to `https://cabschennai.in/review`
      and stick one in every cab on the dashboard.
- [ ] Train drivers to verbally request a review at drop-off ("If you had a
      good trip, please scan the QR for a Google review — it really helps us").
- [ ] Post 3-5 GBP updates per week: route highlights, fare offers, photos
      of vehicles, customer testimonials.
- [ ] Reply to **every** review within 24 hours. Use the destination keyword
      in the reply ("Glad your Chennai-to-Tirupati drop taxi was smooth…").
- [ ] Target: 10 new 5★ reviews per week → 50–150 within 3 months.

## 2. Citations (NAP consistency — critical for Maps trust)

Submit the **exact** NAP everywhere:

```
Name:    City Cabs Chennai
Phone:   +91 84282 97982
Address: #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai 600101
Website: https://cabschennai.in
```

- [ ] Justdial — premium listing
- [ ] Sulekha — verified business
- [ ] IndiaMART
- [ ] TripAdvisor (taxi service)
- [ ] Yellow Pages India
- [ ] Asklaila
- [ ] Yelp
- [ ] Foursquare
- [ ] Bing Places
- [ ] Apple Maps Connect

## 3. Backlinks (the #1 ranking unlock that code cannot fix)

Aim: 30 quality referring domains in 90 days.

- [ ] Guest posts on Chennai travel blogs (5)
- [ ] Tamil Nadu tourism forums + thread participation (10)
- [ ] Reddit r/chennai, r/india, r/IndiaTravel — helpful answers with link in
      profile / signature
- [ ] Quora answers on every "Chennai to {destination}" question (20)
- [ ] Local Chennai news outlets — sponsor a small piece
- [ ] HARO / Qwoted — respond to travel-journalist queries
- [ ] Hotel partnerships in Pondicherry, Tirupati, Mahabalipuram — get a
      "preferred taxi partner" backlink

## 4. WhatsApp post-trip review nudge (semi-automated)

Add a 24-hour-after-pickup follow-up message via the existing
`send-whatsapp-message` edge function. Template:

> Thanks for choosing City Cabs for your Chennai → {destination} drop taxi!
> If the trip was good, would you mind sharing a quick Google review?
> 👉 https://cabschennai.in/review

Schedule via `pg_cron` once GBP Place ID is set.

## 5. Track weekly

| Metric | Tool | Target (90 days) |
|---|---|---|
| Indexable URLs | Google Search Console | ~135 (lean) |
| Top-3 keywords | Search Console / Ahrefs | 25+ |
| GBP reviews | GBP dashboard | 50+ new |
| GBP profile views | GBP Insights | 5,000+/mo |
| Direct calls from Maps | GBP Insights | 200+/mo |
| Referring domains | Ahrefs / Semrush | 30+ |

---

**Bottom line:** the website now does its job. From here, ranking #1 is a
function of **reviews + citations + backlinks** — three off-page workstreams
the user/marketing team owns.
