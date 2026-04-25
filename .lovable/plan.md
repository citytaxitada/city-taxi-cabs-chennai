# Fix Contact Page Map Embeds — Anna Nagar, Sri City, Sullurupeta

## Problem

On the Contact page, branch maps for **Anna Nagar HQ**, **Sri City**, and **Sullurupeta** do not render properly (blank tile, "for development purposes only", or wrong location pin) while **Gummidipoondi** and **Ponneri** render correctly.

Root cause (in `src/pages/Contact.tsx`, `branchOffices` array, lines 61–91):

- **Anna Nagar (line 65)** — coordinates `13.095, 80.1995` point to south Chennai, not Anna Nagar West Extension (~`13.0850, 80.2101`). The place-ID fragment `1s0x3a5264` is malformed.
- **Sri City (line 75)** — fabricated place ID `0x3a4d3d7f8c9e1b2d:0x5e4a9f8c7b6d5e4a` is rejected by Google's embed signing, so the iframe falls back to a broken map.
- **Sullurupeta (line 80)** — uses placeholder place ID `0x0:0x0`, which Google treats as invalid; pin coordinate `13.7009` is also off (actual Sullurupeta ~`13.6800`).

Gummidipoondi and Ponneri work because their pb strings, while also using `0x0:0x0` for some, contain a valid `q=` location name that Google's embed renderer geocodes. Anna Nagar's malformed place ID and Sri City's fake ID cause hard failures.

## Fix

Replace the three failing `mapEmbed` URLs in `src/pages/Contact.tsx` with the same simple, reliable embed pattern used by Gummidipoondi/Ponneri — but with **accurate coordinates** and **clean placeholder place IDs**:

1. **Anna Nagar HQ** → center `13.0878, 80.2089` (Anna Nagar West Extension, C-Sector), zoom-equivalent `!1d3886.5`, query `Anna+Nagar+West+Extension+Chennai`.
2. **Sri City** → center `13.5560, 79.9895` (KREA University / Sri City), query `Sri+City+Andhra+Pradesh`.
3. **Sullurupeta** → center `13.6800, 80.0250` (NH-16 near bus stand), query `Sullurupeta+Andhra+Pradesh`.

Each new URL will follow the working Ponneri/Gummidipoondi structure (`!1m14!1m8!1m3!1d3886.5!2d{lng}!3d{lat}...!2s{Place}!5e0!3m2!1sen!2sin`), so all five branch maps render with consistent zoom level and visual treatment.

## No other changes

- Schema markup, addresses, and surrounding layout remain untouched.
- No styling/iframe wrapper changes — Gummidipoondi/Ponneri already prove the existing wrapper is correct.

## Files touched

- `src/pages/Contact.tsx` — update 3 `mapEmbed` strings (lines 65, 75, 80).
