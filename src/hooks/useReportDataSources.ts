/**
 * useReportDataSources
 * --------------------
 * Pulls live snapshots from the Supabase tables that back the admin
 * dashboards (canonical mismatches, redirects, URL audit, sitemap
 * submission log, TN locations) so the PDF audit report mirrors what
 * admins see on screen.
 *
 * Plus a small browser-side HTTPS / HSTS header probe against the live
 * site so the report stops shipping a hand-written "requires Cloudflare
 * dashboard config" note.
 */
import { useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { siteConfig } from "@/config/seoConfig";

export interface CanonicalMismatchRow {
  url: string;
  expected_canonical: string | null;
  actual_canonical: string | null;
  initial_canonical: string | null;
  occurred_at: string;
}

export interface RedirectRow {
  from_path: string;
  to_path: string;
  status_code: number;
  is_active: boolean;
  hit_count: number;
  last_hit_at: string | null;
}

export interface UrlAuditRow {
  url: string;
  classification: string | null;
  canonical_url: string | null;
  redirect_target: string | null;
  has_canonical_conflict: boolean | null;
  word_count: number | null;
  last_audited: string | null;
  notes: string | null;
}

export interface SitemapLogRow {
  sitemap_url: string;
  submitted_at: string;
  google_ping_status: number | null;
  bing_ping_status: number | null;
  gsc_api_status: string | null;
  duplicate_canonical_count: number;
  notes: string | null;
}

export interface TnLocationRow {
  slug: string;
  district: string;
  content_status: string | null;
  content_word_count: number | null;
  is_active: boolean | null;
}

export interface SecurityHeaders {
  fetched: boolean;
  status?: number;
  hsts: string | null;
  cloudflare: boolean;
  server: string | null;
  csp: string | null;
  xContentTypeOptions: string | null;
  xFrameOptions: string | null;
  referrerPolicy: string | null;
  error?: string;
}

export interface ReportDataBundle {
  canonicalMismatches: { live: CanonicalMismatchRow[]; historical: CanonicalMismatchRow[]; cutoff: string };
  redirects: RedirectRow[];
  urlAudit: UrlAuditRow[];
  sitemapLogs: SitemapLogRow[];
  tnLocations: TnLocationRow[];
  security: SecurityHeaders;
  errors: string[];
}

// Bump when prerender / canonical guard ships a meaningful fix.
const CANONICAL_FIX_CUTOFF = "2026-05-17T16:00:00Z";

async function safe<T>(label: string, errors: string[], fn: () => Promise<T>, fallback: T): Promise<T> {
  try { return await fn(); }
  catch (e: any) {
    errors.push(`${label}: ${e?.message || "unknown error"}`);
    return fallback;
  }
}

async function probeSecurityHeaders(): Promise<SecurityHeaders> {
  const base: SecurityHeaders = {
    fetched: false, hsts: null, cloudflare: false, server: null,
    csp: null, xContentTypeOptions: null, xFrameOptions: null, referrerPolicy: null,
  };
  try {
    const res = await fetch(`${siteConfig.siteUrl}/`, { method: "HEAD", credentials: "omit" });
    const h = res.headers;
    return {
      ...base,
      fetched: true,
      status: res.status,
      hsts: h.get("strict-transport-security"),
      cloudflare: !!(h.get("cf-ray") || (h.get("server") || "").toLowerCase().includes("cloudflare")),
      server: h.get("server"),
      csp: h.get("content-security-policy"),
      xContentTypeOptions: h.get("x-content-type-options"),
      xFrameOptions: h.get("x-frame-options"),
      referrerPolicy: h.get("referrer-policy"),
    };
  } catch (e: any) {
    return { ...base, error: e?.message || "HEAD request blocked" };
  }
}

export function useReportDataSources() {
  const fetchAll = useCallback(async (): Promise<ReportDataBundle> => {
    const errors: string[] = [];
    const since7d = new Date(Date.now() - 7 * 86400000).toISOString();

    const [mismatchRows, redirectRows, urlAuditRows, sitemapRows, tnRows, security] = await Promise.all([
      safe("canonical_mismatches", errors, async () => {
        const { data, error } = await supabase
          .from("seo_canonical_mismatches")
          .select("url, expected_canonical, actual_canonical, initial_canonical, occurred_at")
          .gte("occurred_at", since7d)
          .order("occurred_at", { ascending: false })
          .limit(200);
        if (error) throw error;
        return (data || []) as CanonicalMismatchRow[];
      }, [] as CanonicalMismatchRow[]),

      safe("redirects", errors, async () => {
        const { data, error } = await supabase
          .from("redirects")
          .select("from_path, to_path, status_code, is_active, hit_count, last_hit_at")
          .order("hit_count", { ascending: false });
        if (error) throw error;
        return (data || []) as RedirectRow[];
      }, [] as RedirectRow[]),

      safe("url_audit", errors, async () => {
        const { data, error } = await supabase
          .from("url_audit")
          .select("url, classification, canonical_url, redirect_target, has_canonical_conflict, word_count, last_audited, notes")
          .order("last_audited", { ascending: false })
          .limit(500);
        if (error) throw error;
        return (data || []) as UrlAuditRow[];
      }, [] as UrlAuditRow[]),

      safe("sitemap_resubmission_log", errors, async () => {
        const { data, error } = await supabase
          .from("sitemap_resubmission_log")
          .select("sitemap_url, submitted_at, google_ping_status, bing_ping_status, gsc_api_status, duplicate_canonical_count, notes")
          .order("submitted_at", { ascending: false })
          .limit(50);
        if (error) throw error;
        return (data || []) as SitemapLogRow[];
      }, [] as SitemapLogRow[]),

      safe("tn_locations", errors, async () => {
        const { data, error } = await supabase
          .from("tn_locations")
          .select("slug, district, content_status, content_word_count, is_active")
          .order("district", { ascending: true });
        if (error) throw error;
        return (data || []) as TnLocationRow[];
      }, [] as TnLocationRow[]),

      probeSecurityHeaders(),
    ]);

    const cutoffMs = new Date(CANONICAL_FIX_CUTOFF).getTime();
    const live = mismatchRows.filter((r) => new Date(r.occurred_at).getTime() >= cutoffMs);
    const historical = mismatchRows.filter((r) => new Date(r.occurred_at).getTime() < cutoffMs);

    return {
      canonicalMismatches: { live, historical, cutoff: CANONICAL_FIX_CUTOFF },
      redirects: redirectRows,
      urlAudit: urlAuditRows,
      sitemapLogs: sitemapRows,
      tnLocations: tnRows,
      security,
      errors,
    };
  }, []);

  return { fetchAll };
}

// --- Sitemap freshness helper -------------------------------------------------

export interface SitemapFreshnessRow {
  sitemap: string;
  recommendedDays: number;
  lastSubmittedAt: string | null;
  ageDays: number | null;
  lastStatus: number | string | null;
  needsResubmission: boolean;
  reason: string;
}

const SITEMAP_CADENCE: Record<string, number> = {
  "sitemap-index.xml": 7,
  "sitemap-pages.xml": 30,
  "sitemap-routes.xml": 7,
  "sitemap-locations.xml": 7,
  "sitemap.xml": 7,
};

export function computeSitemapFreshness(logs: SitemapLogRow[]): SitemapFreshnessRow[] {
  const latestBySitemap = new Map<string, SitemapLogRow>();
  for (const log of logs) {
    const file = log.sitemap_url.split("/").pop() || log.sitemap_url;
    if (!latestBySitemap.has(file)) latestBySitemap.set(file, log);
  }
  return Object.entries(SITEMAP_CADENCE).map(([file, cadence]) => {
    const log = latestBySitemap.get(file);
    if (!log) {
      return {
        sitemap: file, recommendedDays: cadence,
        lastSubmittedAt: null, ageDays: null, lastStatus: null,
        needsResubmission: true, reason: "Never submitted",
      };
    }
    const ageMs = Date.now() - new Date(log.submitted_at).getTime();
    const ageDays = Math.round(ageMs / 86400000);
    const stale = ageDays >= cadence;
    return {
      sitemap: file,
      recommendedDays: cadence,
      lastSubmittedAt: log.submitted_at,
      ageDays,
      lastStatus: log.google_ping_status ?? log.gsc_api_status,
      needsResubmission: stale,
      reason: stale ? `Older than ${cadence}d cadence` : "Within cadence",
    };
  });
}
