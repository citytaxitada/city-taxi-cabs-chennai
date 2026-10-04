import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, cleanup, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import DynamicRoutePage from "../DynamicRoutePage";
import SEOHead from "@/components/SEOHead";
import { allRoutes } from "@/data/allRoutes";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      insert: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
    }),
  },
}));

const fmt = (n: number) => n.toLocaleString("en-IN");

// Sample destinations spanning short/medium/long/verylong distances.
// `bangalore` has a bespoke page so it's filtered out — DynamicRoutePage only
// renders for destinations present in routeContentMap.
const SAMPLE_DESTS = ["vellore", "mahabalipuram", "ooty", "kanyakumari", "hosur"]
  .filter((d) => allRoutes.some((r) => r.id === `chennai-${d}`));

interface MetaSnapshot {
  title: string;
  description: string;
  keywords: string;
  canonical: string[];
  robots: string | null;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  twitterTitle: string;
  twitterDescription: string;
  ogImage: string;
  twitterImage: string;
  twitterCard: string;
}

const captureHead = (): MetaSnapshot => {
  const get = (sel: string) =>
    document.head.querySelector(sel) as HTMLMetaElement | HTMLLinkElement | null;
  const content = (sel: string) => get(sel)?.getAttribute("content") ?? "";
  const canonicals = Array.from(document.head.querySelectorAll('link[rel="canonical"]'))
    .map((el) => el.getAttribute("href") ?? "");

  return {
    title: document.title,
    description: content('meta[name="description"]'),
    keywords: content('meta[name="keywords"]'),
    canonical: canonicals,
    robots: get('meta[name="robots"]')?.getAttribute("content") ?? null,
    ogTitle: content('meta[property="og:title"]'),
    ogDescription: content('meta[property="og:description"]'),
    ogUrl: content('meta[property="og:url"]'),
    twitterTitle: content('meta[name="twitter:title"]'),
    twitterDescription: content('meta[name="twitter:description"]'),
    ogImage: content('meta[property="og:image"]'),
    twitterImage: content('meta[name="twitter:image"]'),
    twitterCard: content('meta[name="twitter:card"]'),
  };
};

const resetHead = () => {
  document.title = "";
  document.head
    .querySelectorAll(
      'meta[name="description"], meta[name="keywords"], meta[name="robots"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"]'
    )
    .forEach((el) => el.remove());
};

describe("SEOHead — full meta snapshots for sample dynamic routes", () => {
  beforeEach(() => {
    cleanup();
    resetHead();
  });

  it.each(SAMPLE_DESTS)("snapshot for chennai-to-%s-taxi", async (dest) => {
    const route = allRoutes.find((r) => r.id === `chennai-${dest}`)!;
    const sedan = fmt(route.sedanFare.min);
    // Template uses progressive fallback to keep title <=60 chars. Reconstruct
    // the same priority list here so we test what users actually see.
    const candidates = [
      `Chennai to ${route.to} Taxi ₹${sedan} | 24/7 One Way Cab`,
      `Chennai to ${route.to} Taxi ₹${sedan} | One Way Cab`,
      `Chennai to ${route.to} Taxi ₹${sedan} | One Way`,
      `Chennai to ${route.to} Taxi from ₹${sedan}`,
    ];
    const expectedTitle = (candidates.find((t) => t.length <= 60) ?? candidates[candidates.length - 1]).slice(0, 60);
    const expectedUrl = `https://cabschennai.in/chennai-to-${dest}-taxi`;

    render(
      <MemoryRouter initialEntries={[`/chennai-to-${dest}-taxi`]}>
        <DynamicRoutePage destOverride={dest} />
      </MemoryRouter>
    );

    await waitFor(() => expect(document.title).toBe(expectedTitle));

    const snap = captureHead();

    // Hard assertions — values that must never drift silently
    expect(snap.title).toBe(expectedTitle);
    expect(snap.title.length).toBeLessThanOrEqual(60);
    // Shipped description formula (RoutePageTemplate.tsx): fare-first, no
    // "Book …" prefix. Keep this in sync with the template, not with the old copy.
    expect(snap.description.startsWith(`Chennai to ${route.to} cab ₹${sedan} •`)).toBe(true);
    expect(snap.description.length).toBeLessThanOrEqual(160);
    expect(snap.keywords).toContain(`Chennai to ${route.to} cab`);
    expect(snap.keywords).toContain(`${route.to} drop taxi`);
    expect(snap.canonical).toContain(expectedUrl);
    // Public route pages MUST be indexable
    expect(snap.robots).toBeNull();
    // OG + Twitter must mirror page title/description for social CTR parity
    expect(snap.ogTitle).toBe(expectedTitle);
    expect(snap.ogDescription).toBe(snap.description);
    expect(snap.ogUrl).toBe(expectedUrl);
    expect(snap.twitterTitle).toBe(expectedTitle);
    expect(snap.twitterDescription).toBe(snap.description);

    // Social card images — must be present and parity'd between OG and Twitter
    expect(snap.ogImage).toBe("https://cabschennai.in/og-image.jpg");
    expect(snap.twitterImage).toBe(snap.ogImage);
    expect(snap.twitterCard).toBe("summary_large_image");

    // Structural snapshot — locks the head shape without churning on copy edits
    expect({
      title: snap.title,
      canonicalCount: snap.canonical.length,
      canonicalFirst: snap.canonical[0],
      robots: snap.robots,
      hasOg: !!snap.ogTitle && !!snap.ogDescription && !!snap.ogUrl,
      hasTwitter: !!snap.twitterTitle && !!snap.twitterDescription,
      ogImage: snap.ogImage,
      twitterImage: snap.twitterImage,
      twitterCard: snap.twitterCard,
      descriptionStartsWith: snap.description.slice(0, 40),
    }).toMatchSnapshot();
  });
});

describe("SEOHead — noIndex behaviour", () => {
  beforeEach(() => {
    cleanup();
    resetHead();
  });

  it("emits robots=noindex,follow when noIndex prop is true", async () => {
    render(
      <MemoryRouter>
        <SEOHead path="/chennai-to-foo-taxi" noIndex />
      </MemoryRouter>
    );
    await waitFor(() => {
      const robots = document.head.querySelector('meta[name="robots"]');
      expect(robots?.getAttribute("content")).toBe("noindex,follow");
    });
  });

  it("omits robots meta by default", async () => {
    render(
      <MemoryRouter>
        <SEOHead path="/about" />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(document.head.querySelector('link[rel="canonical"]')).not.toBeNull();
    });
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
  });

  it("DynamicRoutePage fallback (unknown destination) sets noindex", async () => {
    render(
      <MemoryRouter>
        <DynamicRoutePage destOverride="nonexistent-zzz" />
      </MemoryRouter>
    );
    await waitFor(() => {
      const robots = document.head.querySelector('meta[name="robots"]');
      expect(robots?.getAttribute("content")).toBe("noindex,follow");
    });
  });
});
