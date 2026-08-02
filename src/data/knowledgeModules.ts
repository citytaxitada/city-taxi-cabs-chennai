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
