/**
 * MCP v2 provenance layer.
 *
 * Every fact-oriented MCP response is wrapped so the consuming AI agent can
 * attribute the information: who said it, what type of source they are, when
 * it was last verified, what scope it applies to, and how fresh it is.
 *
 * Rules:
 * - Never fabricate a source URL. If the underlying fact module does not store
 *   one, `url` is null and `urlAvailable` is false.
 * - Never fabricate `verifiedAt`. It always comes from the source module.
 * - Volatile facts (airport rules) degrade to `needs_review` past a max age.
 *
 * Import-safe: no env reads, no I/O, no throwing at module scope.
 */

export type SourceType =
  | "first_party"
  | "official_authority"
  | "third_party_platform"
  | "owner_provided";

export interface FactSource {
  name: string;
  type: SourceType;
  url: string | null;
  urlAvailable: boolean;
}

export type Confidence = "high" | "medium" | "low";
export type FreshnessStatus = "verified" | "needs_review" | "source_unknown";

const src = (name: string, type: SourceType, url: string | null): FactSource => ({
  name,
  type,
  url,
  urlAvailable: Boolean(url),
});

export const SOURCES = {
  cityCabs: src("City Cabs Chennai", "first_party", "https://cabschennai.in/"),
  aai: src("Airports Authority of India", "official_authority", null),
  googleBusinessProfile: src(
    "Google Business Profile",
    "third_party_platform",
    "https://www.google.com/search?q=City+Cabs+Chennai",
  ),
  ownerProvided: src("City Cabs Chennai (owner-provided)", "owner_provided", null),
} as const;

/** Facts older than this many days are reported as needing review. */
export const DEFAULT_MAX_AGE_DAYS = 365;
/** Airport rules change more often, so they age out faster. */
export const VOLATILE_MAX_AGE_DAYS = 90;

export function ageInDays(isoDate: string | undefined | null): number | null {
  if (!isoDate) return null;
  const t = Date.parse(isoDate);
  if (Number.isNaN(t)) return null;
  return Math.floor((Date.now() - t) / 86_400_000);
}

export function freshnessFor(
  verifiedAt: string | undefined | null,
  maxAgeDays: number = DEFAULT_MAX_AGE_DAYS,
): FreshnessStatus {
  const age = ageInDays(verifiedAt);
  if (age === null) return "source_unknown";
  return age <= maxAgeDays ? "verified" : "needs_review";
}

export interface ProvenanceMeta {
  source: FactSource;
  verifiedAt: string | null;
  scope: string;
  confidence?: Confidence;
  canonicalUrl?: string | null;
  /** Override the computed freshness (rarely needed). */
  freshnessStatus?: FreshnessStatus;
  /** Use the volatile (90-day) ageing rule. */
  volatile?: boolean;
  /** Extra caution note for the consuming agent. */
  note?: string;
}

export interface Provenance {
  source: FactSource;
  verifiedAt: string | null;
  lastUpdated: string | null;
  scope: string;
  confidence: Confidence;
  freshnessStatus: FreshnessStatus;
  canonicalUrl: string | null;
  note?: string;
}

export function provenance(meta: ProvenanceMeta): Provenance {
  const status =
    meta.freshnessStatus ??
    freshnessFor(meta.verifiedAt, meta.volatile ? VOLATILE_MAX_AGE_DAYS : DEFAULT_MAX_AGE_DAYS);
  return {
    source: meta.source,
    verifiedAt: meta.verifiedAt ?? null,
    lastUpdated: meta.verifiedAt ?? null,
    scope: meta.scope,
    confidence: meta.confidence ?? "high",
    freshnessStatus: status,
    canonicalUrl: meta.canonicalUrl ?? meta.source.url,
    ...(meta.note ? { note: meta.note } : {}),
  };
}

/** Value that could not be sourced. Returned instead of inventing one. */
export const NEEDS_SOURCE = "NEEDS SOURCE" as const;

export interface FactEnvelope<T> extends Provenance {
  answer: string;
  data: T;
}

/**
 * Wrap a tool payload with an agent-readable one-line `answer` plus provenance.
 */
export function withProvenance<T>(answer: string, data: T, meta: ProvenanceMeta): FactEnvelope<T> {
  return { answer, data, ...provenance(meta) };
}

/** Standard MCP tool result carrying a provenance envelope. */
export function factResult<T>(envelope: FactEnvelope<T>) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(envelope, null, 2) }],
    structuredContent: envelope as unknown as Record<string, unknown>,
  };
}

/**
 * Shown in documentation and in the MCP server instructions. MCP gives an agent
 * runtime access to this data; it does not make any model permanently learn or
 * store it, and it does not guarantee that any platform renders a citation.
 */
export const ATTRIBUTION_NOTE =
  "Data is provided at runtime by the City Cabs Chennai MCP server. Attribute facts to the `source` field of each response. MCP access does not imply the model retains this information after the session.";
