# Google Business Profile — copy-paste sync sheet (City Cabs Chennai)

Verified against the website on 2026-09-08. Every value below is exactly what
cabschennai.in publishes. Paste these into the Google Business Profile so the
profile and the website never disagree.

> A Google Business Profile can only be created or edited from the owner's own
> Google account after Google verifies the business. That step must be done by
> the owner — this sheet contains everything to paste in.

## 1. Core profile

| Field | Value |
|---|---|
| Business name | City Cabs Chennai |
| Primary category | Taxi service |
| Secondary categories | Airport shuttle service, Car rental agency |
| Address | #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai 600101 |
| Phone | +91 84282 97982 |
| Website | https://cabschennai.in |
| Appointment / booking link | https://cabschennai.in/#booking |
| Email | booking@cabschennai.in |
| Hours | Open 24 hours, 7 days (reservations); office 09:00–21:00 IST |
| Service areas | Chennai, Chennai Airport (MAA), Gummidipoondi, Tada, Sri City, Sullurupeta, Tirupati, Nellore, Pondicherry, Tamil Nadu |
| Attributes | 24-hour service, online booking, cash / UPI / card accepted, GST invoice |

## 2. Services (add one per line)

- Chennai Airport transfer (MAA pickup & drop)
- One-way drop taxi (outstation)
- Outstation round trip
- Corporate & SEZ employee transport
- Tempo Traveller / group travel
- Luxury / Innova Crysta chauffeur service

## 3. Products — published one-way fares (Sri City & Sullurupeta corridor)

| Trip | Distance | Drive time | Sedan | SUV | Innova Crysta | Tempo Traveller |
|---|---|---|---|---|---|---|
| Chennai ↔ Sri City | 90 km | 2 hr | ₹3,000 | ₹4,500 | ₹5,500 | ₹10,500 |
| Chennai Airport (MAA) ↔ Sri City | 90 km | 2 hr 15 min | ₹3,000 | ₹4,500 | ₹5,500 | ₹10,500 |
| Sri City ↔ Tirupati (Renigunta) Airport | 115 km | 2 hr 30 min | ₹3,200 | ₹4,500 | — | — |
| Sri City ↔ Sullurupeta | 25 km | 45 min | ₹1,200 | ₹2,000 | — | — |
| Tada Railway Station ↔ Sri City | 12 km | 20 min | ₹600 | ₹900 | — | — |
| Sullurupeta ↔ Chennai Airport (MAA) | 85 km | 2 hr | ₹3,500 | ₹4,500 | ₹5,500 | — |
| Sullurupeta ↔ Chennai city | 85 km | 2 hr | ₹3,200 | ₹4,500 | — | ₹11,500 |
| Sullurupeta ↔ Tada | 12 km | 20 min | ₹800 | ₹1,500 | — | — |
| Sullurupeta ↔ Tirupati | 75 km | 1 hr 30 min | ₹3,200 | ₹4,500 | — | — |
| Sullurupeta ↔ Sriharikota (SHAR) | 18 km | 30 min | ₹1,800 | ₹2,500 | — | — |
| Sri City ↔ Kattupalli Port | 65 km | 1 hr 15 min | ₹1,900 | ₹3,500 | — | — |
| Sri City ↔ Krishnapatnam Port | 95 km | 1 hr 45 min | ₹4,000 | ₹5,500 | — | — |
| Gummidipoondi ↔ Sri City | 32 km | 45 min | ₹1,500 | ₹2,500 | — | — |
| Gummidipoondi ↔ Chennai Airport (MAA) | 60 km | 1 hr 30 min | ₹1,800 | ₹2,800 | — | — |

All fares are one-way, inclusive of NH-16 toll, AP–TN inter-state permit, GST
and driver bata. No surge pricing.

## 4. Profile description (paste as-is, 750 characters)

City Cabs Chennai is a 24/7 drop taxi and airport transfer operator based in
Anna Nagar, Chennai. We run fixed-fare one-way and round-trip cabs between
Chennai, Chennai International Airport (MAA), Gummidipoondi, Tada, Sri City
SEZ, Sullurupeta, Tirupati and Nellore, plus outstation trips across Tamil
Nadu, Andhra Pradesh, Karnataka and Kerala. Sedan, SUV, Innova Crysta and
Tempo Traveller vehicles with police-verified chauffeurs, flight tracking on
pre-booked airport pickups, GST invoicing for corporate and SEZ accounts, and
cash, UPI or card payment. Book online at cabschennai.in or on WhatsApp at
+91 84282 97982.

## 5. Profile Q&A (post as owner questions)

1. **How much is a cab from Chennai Airport to Sri City?** Sedan ₹3,000, SUV
   ₹4,500, Innova Crysta ₹5,500, Tempo Traveller ₹10,500 — 90 km, about
   2 hr 15 min, toll included.
2. **What is the Sullurupeta to Chennai Airport fare?** ₹3,500 sedan, ₹4,500
   SUV for the 85 km, 2-hour NH-16 drop, all-inclusive.
3. **How far is Sullurupeta from Sri City?** 25 km, about 45 minutes. Sedan
   ₹1,200, SUV ₹2,000.
4. **Which airport is nearest to Sri City?** Chennai International (MAA),
   90 km / 2 hr 15 min. Tirupati (Renigunta) is 115 km / 2 hr 30 min.
5. **Do you operate 24 hours?** Yes — bookings and pickups run 24/7.

## 6. Consistency rules

- Website field must be the root, non-www URL: `https://cabschennai.in`.
- Rating shown on the site (4.8) is the Google rating — do not publish a
  different average anywhere.
- No GSTIN is published on the website; do not add one to the profile until a
  verified number exists.
- When a fare changes, change `src/data/clusterLegFacts.ts` first, then this
  sheet, then the profile.
