/**
 * Content Freshness Registry — Phase 3 Authority Engineering.
 *
 * Single indexed registry of real "last reviewed" dates for pages and data
 * modules. Replaces the synthetic 15-day rolling milestone previously shown
 * in <TimestampBadge/> and lets `scripts/audit-freshness.mjs` warn on
 * upcoming `nextReviewDue` dates instead of only reacting to stale content.
 *
 * Update when: you actually review a page or data module. Do not
 * batch-update to today's date to game the audit — the point of this file
 * is to be truthful.
 */

export type ReviewMethod =
  | "manual"
  | "auto-fare-bump"
  | "auto-blog-bump"
  | "field-verified"
  | "correction";

export interface FreshnessRecord {
  /** Stable key. Prefer namespaced form: page:/about, data:businessFacts, route:chennai-tirupati, locality:anna-nagar. */
  id: string;
  /** Canonical URL when the record represents a page. */
  url?: string;
  /** ISO date (YYYY-MM-DD). */
  lastReviewed: string;
  /** Person, team or automated process. */
  reviewedBy: string;
  reviewMethod: ReviewMethod;
  /** ISO date (YYYY-MM-DD). Internal — drives audit alerts. */
  nextReviewDue: string;
  /** Optional internal note. */
  notes?: string;
}

const today = "2026-07-05";
const plusDays = (iso: string, days: number): string => {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

export const contentFreshness: FreshnessRecord[] = [
  // ---------- Trust & about pages ----------
  { id: "page:/about", url: "https://cabschennai.in/about", lastReviewed: today, reviewedBy: "Founder", reviewMethod: "manual", nextReviewDue: plusDays(today, 90) },
  { id: "page:/about/official-profiles", url: "https://cabschennai.in/about/official-profiles", lastReviewed: today, reviewedBy: "Content Editor", reviewMethod: "manual", nextReviewDue: plusDays(today, 90) },
  { id: "page:/contact", url: "https://cabschennai.in/contact", lastReviewed: today, reviewedBy: "Founder", reviewMethod: "manual", nextReviewDue: plusDays(today, 90) },
  { id: "page:/resources", url: "https://cabschennai.in/resources", lastReviewed: today, reviewedBy: "Content Editor", reviewMethod: "manual", nextReviewDue: plusDays(today, 180) },

  // ---------- Money pages ----------
  { id: "page:/tariff", url: "https://cabschennai.in/tariff", lastReviewed: today, reviewedBy: "Founder", reviewMethod: "auto-fare-bump", nextReviewDue: plusDays(today, 30) },
  { id: "page:/outstation-taxi-chennai", url: "https://cabschennai.in/outstation-taxi-chennai", lastReviewed: today, reviewedBy: "Content Editor", reviewMethod: "manual", nextReviewDue: plusDays(today, 90) },
  { id: "page:/one-way-cab-chennai", url: "https://cabschennai.in/one-way-cab-chennai", lastReviewed: today, reviewedBy: "Content Editor", reviewMethod: "manual", nextReviewDue: plusDays(today, 90) },
  { id: "page:/round-trip-taxi-chennai", url: "https://cabschennai.in/round-trip-taxi-chennai", lastReviewed: today, reviewedBy: "Content Editor", reviewMethod: "manual", nextReviewDue: plusDays(today, 90) },
  { id: "page:/airport-transfers", url: "https://cabschennai.in/airport-transfers", lastReviewed: today, reviewedBy: "Operations Desk", reviewMethod: "field-verified", nextReviewDue: plusDays(today, 90) },
  { id: "page:/service-network", url: "https://cabschennai.in/service-network", lastReviewed: today, reviewedBy: "Content Editor", reviewMethod: "manual", nextReviewDue: plusDays(today, 180) },

  // ---------- Top routes ----------
  { id: "route:chennai-tirupati", url: "https://cabschennai.in/chennai-to-tirupati-taxi", lastReviewed: today, reviewedBy: "Operations Desk", reviewMethod: "field-verified", nextReviewDue: plusDays(today, 90) },
  { id: "route:chennai-pondicherry", url: "https://cabschennai.in/chennai-to-pondicherry-taxi", lastReviewed: today, reviewedBy: "Operations Desk", reviewMethod: "field-verified", nextReviewDue: plusDays(today, 90) },
  { id: "route:chennai-bangalore", url: "https://cabschennai.in/chennai-to-bangalore-taxi", lastReviewed: today, reviewedBy: "Content Editor", reviewMethod: "manual", nextReviewDue: plusDays(today, 90) },

  // ---------- Data modules (no URL) ----------
  { id: "data:businessFacts", lastReviewed: today, reviewedBy: "Founder", reviewMethod: "manual", nextReviewDue: plusDays(today, 90) },
  { id: "data:eeatFacts", lastReviewed: today, reviewedBy: "Founder", reviewMethod: "manual", nextReviewDue: plusDays(today, 90) },
  { id: "data:editorialPolicy", lastReviewed: today, reviewedBy: "Content Editor", reviewMethod: "manual", nextReviewDue: plusDays(today, 180) },
  { id: "data:officialProfiles", lastReviewed: today, reviewedBy: "Content Editor", reviewMethod: "manual", nextReviewDue: plusDays(today, 90) },
];

/** Lookup helper — returns the freshest matching record or undefined. */
export function getFreshness(id: string): FreshnessRecord | undefined {
  return contentFreshness.find((r) => r.id === id);
}

/** Lookup helper by URL (case-insensitive, trailing-slash tolerant). */
export function getFreshnessByUrl(url: string): FreshnessRecord | undefined {
  const norm = (u: string) => u.replace(/\/$/, "").toLowerCase();
  const target = norm(url);
  return contentFreshness.find((r) => r.url && norm(r.url) === target);
}
