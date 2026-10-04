/**
 * useLivePageAudit
 * ----------------
 * Fetches the rendered HTML for each indexable URL and extracts REAL on-page
 * SEO signals (title, meta, canonical, H1/H2/H3 counts + hierarchy, JSON-LD
 * @type list, visible word count).
 *
 * This replaces the hardcoded `staticWordCounts` / `staticPageHeadings`
 * blocks in SystemReportGenerator so the PDF matches the live DOM and the
 * other admin dashboards (Word Count Analysis, Content Uniqueness Scanner,
 * SEO Validator) instead of drifting.
 */
import { useCallback, useState } from "react";
import { siteConfig } from "@/config/seoConfig";

export interface LivePageData {
  path: string;
  url: string;
  fetched: boolean;          // false => fall back to estimate
  title: string;
  description: string;
  canonical: string;
  robots: string;
  h1: string;
  h1Count: number;
  h2Count: number;
  h3Count: number;
  headingHierarchy: string;  // human-readable
  schemaTypes: string[];
  wordCount: number;
  internalLinks: number;
  fetchError?: string;
}

export interface PageAuditProgress {
  done: number;
  total: number;
  currentPath: string;
}

const PARSER = typeof window !== "undefined" ? new DOMParser() : null;
const CONCURRENCY = 4;
const TIMEOUT_MS = 6000;

const STRIP_TAGS = ["script", "style", "noscript", "nav", "footer", "header", "svg", "iframe"];

function extractFromHTML(html: string, path: string, url: string): LivePageData {
  const empty = (): LivePageData => ({
    path, url, fetched: true,
    title: "", description: "", canonical: "", robots: "",
    h1: "", h1Count: 0, h2Count: 0, h3Count: 0,
    headingHierarchy: "Missing H1",
    schemaTypes: [], wordCount: 0, internalLinks: 0,
  });
  if (!PARSER) return empty();
  let doc: Document;
  try {
    doc = PARSER.parseFromString(html, "text/html");
  } catch {
    return empty();
  }
  const result = empty();

  result.title = doc.querySelector("title")?.textContent?.trim() ?? "";
  result.description = doc.querySelector('meta[name="description"]')?.getAttribute("content")?.trim() ?? "";
  result.canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute("href")?.trim() ?? "";
  result.robots = doc.querySelector('meta[name="robots"]')?.getAttribute("content")?.trim() ?? "";

  const h1s = Array.from(doc.querySelectorAll("h1"));
  const h2s = Array.from(doc.querySelectorAll("h2"));
  const h3s = Array.from(doc.querySelectorAll("h3"));
  result.h1Count = h1s.length;
  result.h2Count = h2s.length;
  result.h3Count = h3s.length;
  result.h1 = h1s[0]?.textContent?.trim() ?? "";

  // Hierarchy summary
  const order: string[] = [];
  if (result.h1Count === 0) {
    result.headingHierarchy = "Missing H1";
  } else {
    if (result.h1Count > 1) order.push(`H1×${result.h1Count}`); else order.push("H1");
    if (result.h2Count > 0) order.push(`H2×${result.h2Count}`);
    if (result.h3Count > 0) order.push(`H3×${result.h3Count}`);
    // Skip detection: H3 without H2
    if (result.h3Count > 0 && result.h2Count === 0) {
      result.headingHierarchy = `${order.join(" → ")} (skip H2)`;
    } else if (result.h1Count > 1) {
      result.headingHierarchy = `${order.join(" → ")} (multiple H1)`;
    } else {
      result.headingHierarchy = `${order.join(" → ")} ✓`;
    }
  }

  // JSON-LD schema @type collection (handles @graph + arrays)
  const schemaSet = new Set<string>();
  doc.querySelectorAll('script[type="application/ld+json"]').forEach((s) => {
    try {
      const parsed = JSON.parse(s.textContent || "null");
      const walk = (n: any) => {
        if (!n) return;
        if (Array.isArray(n)) { n.forEach(walk); return; }
        if (typeof n === "object") {
          const t = n["@type"];
          if (typeof t === "string") schemaSet.add(t);
          else if (Array.isArray(t)) t.forEach((x) => typeof x === "string" && schemaSet.add(x));
          if (n["@graph"]) walk(n["@graph"]);
          Object.values(n).forEach((v) => { if (v && typeof v === "object") walk(v); });
        }
      };
      walk(parsed);
    } catch { /* ignore malformed */ }
  });
  result.schemaTypes = [...schemaSet];

  // Word count — strip non-content tags then count from <body>
  const body = doc.body?.cloneNode(true) as HTMLElement | null;
  if (body) {
    STRIP_TAGS.forEach((tag) => body.querySelectorAll(tag).forEach((el) => el.remove()));
    const text = (body.textContent || "").replace(/\s+/g, " ").trim();
    result.wordCount = text ? text.split(/\s+/).length : 0;
  }

  // Internal link count
  result.internalLinks = Array.from(doc.querySelectorAll("a[href]")).filter((a) => {
    const href = a.getAttribute("href") || "";
    return href.startsWith("/") || href.startsWith(siteConfig.siteUrl);
  }).length;

  return result;
}

async function fetchOne(path: string, signal: AbortSignal): Promise<LivePageData> {
  const url = `${siteConfig.siteUrl}${path}`;
  try {
    const res = await fetch(url, { signal, credentials: "omit", redirect: "follow" });
    const html = await res.text();
    const data = extractFromHTML(html, path, url);
    if (!data.title && !data.h1) {
      // Looks like SPA shell that didn't prerender — flag as not-fetched so caller falls back.
      data.fetched = false;
      data.fetchError = "Empty prerendered HTML";
    }
    return data;
  } catch (e: any) {
    return {
      path, url, fetched: false,
      title: "", description: "", canonical: "", robots: "",
      h1: "", h1Count: 0, h2Count: 0, h3Count: 0,
      headingHierarchy: "Fetch failed",
      schemaTypes: [], wordCount: 0, internalLinks: 0,
      fetchError: e?.name === "AbortError" ? "Timeout" : (e?.message || "Network error"),
    };
  }
}

export function useLivePageAudit() {
  const [progress, setProgress] = useState<PageAuditProgress | null>(null);
  const [running, setRunning] = useState(false);

  const run = useCallback(async (paths: string[]): Promise<LivePageData[]> => {
    setRunning(true);
    setProgress({ done: 0, total: paths.length, currentPath: "" });
    const results: LivePageData[] = new Array(paths.length);
    let cursor = 0;
    let done = 0;

    const worker = async () => {
      while (true) {
        const i = cursor++;
        if (i >= paths.length) return;
        const p = paths[i];
        setProgress({ done, total: paths.length, currentPath: p });
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
        try {
          results[i] = await fetchOne(p, ctrl.signal);
        } finally {
          clearTimeout(t);
        }
        done++;
        setProgress({ done, total: paths.length, currentPath: p });
      }
    };

    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, paths.length) }, worker));
    setRunning(false);
    return results;
  }, []);

  return { run, progress, running };
}
