// Reusable knowledge module types — Knowledge Asset Engineering v3.1
//
// These shapes are deliberately route-agnostic: any page (reverse route,
// forward route, locality hub, airport landing page) can supply them and get
// the same rendering from src/components/knowledge/*. Nothing here mentions a
// specific town, so adding a destination is a data change, never a JSX change.

/** Canonical entity definition — one entity, defined once, reused verbatim. */
export interface KnowledgeEntityDefinition {
  term: string;
  /** Alternate spellings/abbreviations AI systems may encounter. */
  alsoKnownAs?: string[];
  definition: string;
  sameAs?: string;
}

/** "If … then choose …" decision flow for one traveller persona. */
export interface KnowledgeDecisionTree {
  id: string;
  persona: string;
  branches: Array<{ condition: string; recommendation: string }>;
  fallback?: string;
}

/** A commonly held wrong belief, corrected plainly. */
export interface KnowledgeMisconception {
  misconception: string;
  correction: string;
  evidenceRef?: string;
}

/** Hour-of-day / season-of-year travel load. */
export interface KnowledgeTimelineEntry {
  period: string;
  scale: 'hour' | 'season';
  pattern: string;
  advice: string;
}

/** Travel purpose as semantic intent — why people move on this corridor. */
export interface KnowledgeTravelPurpose {
  purpose: string;
  who: string;
  typicalTrip: string;
}

/** Search-intent coverage checklist row. Any uncovered intent is a defect. */
export interface KnowledgeIntentRow {
  intent: string;
  sampleQuery: string;
  coveredBy: string;
  covered: boolean;
}

/** Traveller relationship chain rendered alongside the place chain. */
export interface KnowledgeTravellerChain {
  visitor: string;
  purpose: string;
  destination: string;
  vehicle: string;
  travelTime: string;
  route: string;
  nearbyEntities: string[];
  relatedPages: Array<{ label: string; href: string }>;
}

/** A gap from the retrieval test set — tracked as a defect, not a backlog idea. */
export interface KnowledgeGap {
  question: string;
  answered: boolean;
  citationReady: boolean;
  needsMoreData: boolean;
  owner: string;
}

/**
 * A single verified accommodation property, described only in transport terms.
 * No ratings, prices, facilities, distances or marketing adjectives are carried
 * here by design — only facts confirmed against independent current sources.
 */
export interface KnowledgeAccommodationProperty {
  name: string;
  alsoKnownAs?: string[];
  locality: string;
  address?: string;
  /** Industrial areas this property sits near, by name. */
  nearbyIndustrialAreas?: string[];
  nearestRailwayStation?: string;
  /** Plain relationship to the origin town (e.g. "in Gummidipoondi town"). */
  relationToTown: string;
  /** Only when objectively supported by the visit pattern, not a review claim. */
  suitableFor?: string;
  /** Airport / Chennai connectivity in operational terms. */
  connectivity: string;
  /** ISO date the property identity was last confirmed. */
  verifiedOn: string;
  /** Two or more independent current sources; official source preferred first. */
  sources: Array<{ label: string; url: string }>;
}

/** Accommodation + industrial-visitor transportation knowledge layer. */
export interface KnowledgeAccommodation {
  /** Question-led heading rendered as the section H2. */
  heading: string;
  /** 25–60 word answer-first opening, safe to quote standalone. */
  answer: string;
  properties: KnowledgeAccommodationProperty[];
  /** Ordered hotel ↔ factory ↔ airport journey stages. */
  journey?: Array<{ stage: string; note: string }>;
  /** Clearly labelled first-party operational observations. */
  firstParty?: string[];
  /** Named properties that could not be confirmed — disclosed, not published as fact. */
  unverified?: string[];
  /** Contextual links to existing pages only. */
  relatedPages?: Array<{ label: string; href: string }>;
}
