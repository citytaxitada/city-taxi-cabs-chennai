/**
 * Published commercial copy — READ-ONLY derivation layer.
 *
 * This module defines NO prices. It reads the owner-pinned authority in
 * `canonicalFacts.ts` (which itself derives from `pricing.ts`) and turns it
 * into the exact strings that pages, prerendered HTML, FAQ blocks, JSON-LD
 * offers and `llms.txt` publish.
 *
 * Rule: if a value is not pinned in `PUBLISHED_PINS` / `PUBLISHED_DISTANCES`,
 * `getPublishedRouteCopy` returns `null` and the caller MUST keep its existing
 * literal. Never add a fare here.
 */

import {
  ALL_INCLUSIVE_ROUTES,
  PUBLISHED_DISTANCES,
  PUBLISHED_PINS,
  pricingModelFor,
  type PricingModel,
} from "./canonicalFacts";

export interface PublishedRouteCopy {
  routeId: string;
  sedan: number;
  suv: number;
  crysta: number;
  distanceKm: number;
  allInclusive: boolean;
  /** "₹3,200" */
  sedanText: string;
  suvText: string;
  crystaText: string;
  /** Formatted published distance, e.g. `"150 km"`. */
  distanceText: string;
  /** "Sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500" */
  fareSentence: string;
  /** Full published statement used in FAQ answers and intros. */
  inclusiveSentence: string;
  /** How the fare must be presented. */
  pricingModel: PricingModel;
  /**
   * False for a fixed published one-way fare: showing a per-km rate next to the
   * published total implies an arithmetic that produces a different number.
   */
  showPerKm: boolean;
  /**
   * Extra-charge line for this route, or `null` when the published fare is
   * all-inclusive and no extras may be advertised.
   */
  extrasSentence: string | null;
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/**
 * Returns the published copy for a canonical route id, or `null` when the
 * route is not owner-pinned (all three vehicles + distance are required).
 */
export function getPublishedRouteCopy(routeId: string): PublishedRouteCopy | null {
  const pin = PUBLISHED_PINS[routeId];
  const distanceKm = PUBLISHED_DISTANCES[routeId];
  if (!pin || !distanceKm) return null;

  const sedan = pin.sedan?.fare;
  const suv = pin.suv?.fare;
  const crysta = pin.crysta?.fare;
  if (!sedan || !suv || !crysta) return null;

  const allInclusive = ALL_INCLUSIVE_ROUTES.has(routeId);
  const fareSentence = `Sedan ${inr(sedan)}, SUV ${inr(suv)}, Innova Crysta ${inr(crysta)}`;
  const pricingModel = pricingModelFor(routeId);

  return Object.freeze({
    routeId,
    sedan,
    suv,
    crysta,
    distanceKm,
    allInclusive,
    sedanText: inr(sedan),
    suvText: inr(suv),
    crystaText: inr(crysta),
    distanceText: `${distanceKm} km`,
    fareSentence,
    inclusiveSentence: allInclusive
      ? `${fareSentence} — one-way, inclusive of all charges. No hidden charges.`
      : `${fareSentence} — one-way.`,
    pricingModel,
    showPerKm: pricingModel !== "PUBLISHED_FIXED_ONE_WAY",
    extrasSentence: allInclusive
      ? null
      : "Toll, parking, inter-state permit and GST extra at actuals.",
  });
}

/**
 * The single published authority for the forward Chennai → Pondicherry leg.
 * All figures are read from the owner-confirmed pin — none are written here.
 *
 * Reverse (Pondicherry → Chennai), MAA → Pondicherry, round-trip, tour package
 * and Tempo fares are SEPARATE commercial products and are NOT derived here.
 */
export const pondicherryForwardCopy = getPublishedRouteCopy("CHENNAI_PONDICHERRY");
