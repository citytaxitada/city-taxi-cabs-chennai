/**
 * Entity @id graph helpers (Phase 1 SEO/AEO patch).
 *
 * The sitewide Organization, LocalBusiness and WebSite nodes are declared in
 * `index.html` with stable `@id` URIs. This module exports the canonical IDs
 * + reference helpers so per-page schema can cross-link them via `@id`
 * instead of redeclaring the entity (which causes "multiple aggregateRating"
 * and entity-duplication issues in GSC).
 *
 * Usage:
 *   import { orgRef, localBusinessRef, webPageNode, buildLinkedGraph } from "@/lib/entityGraph";
 *   const graph = buildLinkedGraph({
 *     path: "/chennai-to-tirupati-taxi",
 *     name: "Chennai to Tirupati Taxi",
 *     description: "...",
 *     breadcrumbs: [...],
 *   });
 *   // <script type="application/ld+json">{JSON.stringify(graph)}</script>
 */

export const SITE_ORIGIN = "https://cabschennai.in";

export const ENTITY_IDS = {
  organization: `${SITE_ORIGIN}/#organization`,
  localBusiness: `${SITE_ORIGIN}/#localbusiness`,
  website: `${SITE_ORIGIN}/#website`,
  brand: `${SITE_ORIGIN}/#brand`,
  serviceArea: `${SITE_ORIGIN}/#servicearea`,
  onlineBusiness: `${SITE_ORIGIN}/#onlinebusiness`,
  reserveAction: `${SITE_ORIGIN}/#reserveaction`,
} as const;

/**
 * Phase 3 Authority Engineering — canonical sub-service @id URIs.
 * Emit as Service nodes in per-page schema and reference from
 * Organization.hasOfferCatalog once the associated pages exist.
 */
export const SERVICE_IDS = {
  airport: `${SITE_ORIGIN}/#service-airport`,
  outstation: `${SITE_ORIGIN}/#service-outstation`,
  oneWay: `${SITE_ORIGIN}/#service-oneway`,
  roundTrip: `${SITE_ORIGIN}/#service-roundtrip`,
  rental: `${SITE_ORIGIN}/#service-rental`,
  corporate: `${SITE_ORIGIN}/#service-corporate`,
  pilgrimage: `${SITE_ORIGIN}/#service-pilgrimage`,
  medical: `${SITE_ORIGIN}/#service-medical`,
  hotelTransfer: `${SITE_ORIGIN}/#service-hotel-transfer`,
  college: `${SITE_ORIGIN}/#service-college`,
  industrial: `${SITE_ORIGIN}/#service-industrial`,
  tour: `${SITE_ORIGIN}/#service-tour`,
} as const;

export type SubServiceKey = keyof typeof SERVICE_IDS;
export const subServiceRef = (key: SubServiceKey) => ({ "@id": SERVICE_IDS[key] });

/** Reference an existing node by its @id (does NOT redeclare the node). */
export const orgRef = () => ({ "@id": ENTITY_IDS.organization });
export const localBusinessRef = () => ({ "@id": ENTITY_IDS.localBusiness });
export const websiteRef = () => ({ "@id": ENTITY_IDS.website });
export const brandRef = () => ({ "@id": ENTITY_IDS.brand });
export const serviceAreaRef = () => ({ "@id": ENTITY_IDS.serviceArea });

/** Per-page @id factories — stable URIs keyed by route path. */
export const webPageId = (path: string) => `${SITE_ORIGIN}${normalizePath(path)}#webpage`;
export const breadcrumbId = (path: string) => `${SITE_ORIGIN}${normalizePath(path)}#breadcrumb`;
export const serviceId = (path: string) => `${SITE_ORIGIN}${normalizePath(path)}#service`;
export const faqId = (path: string) => `${SITE_ORIGIN}${normalizePath(path)}#faq`;
export const placeId = (path: string) => `${SITE_ORIGIN}${normalizePath(path)}#place`;
export const offerId = (path: string) => `${SITE_ORIGIN}${normalizePath(path)}#offer`;
export const imageId = (path: string) => `${SITE_ORIGIN}${normalizePath(path)}#hero-image`;

/** Builder: ImageObject node with stable @id. */
export function imageObjectNode(opts: {
  path: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}) {
  return {
    "@type": "ImageObject",
    "@id": imageId(opts.path),
    url: opts.src.startsWith("http") ? opts.src : `${SITE_ORIGIN}${opts.src}`,
    contentUrl: opts.src.startsWith("http") ? opts.src : `${SITE_ORIGIN}${opts.src}`,
    width: opts.width,
    height: opts.height,
    caption: opts.caption,
    description: opts.alt,
  };
}

/** Builder: Place + GeoCoordinates node. */
export function placeNode(opts: {
  path: string;
  name: string;
  latitude?: number;
  longitude?: number;
  containedInRef?: object;
}) {
  const node: Record<string, unknown> = {
    "@type": "Place",
    "@id": placeId(opts.path),
    name: opts.name,
  };
  if (opts.latitude != null && opts.longitude != null) {
    node.geo = {
      "@type": "GeoCoordinates",
      latitude: opts.latitude,
      longitude: opts.longitude,
    };
  }
  if (opts.containedInRef) node.containedInPlace = opts.containedInRef;
  return node;
}

/** Builder: Offer node priced from a base fare. */
export function offerNode(opts: {
  path: string;
  priceRupees: number;
  description: string;
  availability?: string;
}) {
  return {
    "@type": "Offer",
    "@id": offerId(opts.path),
    price: opts.priceRupees,
    priceCurrency: "INR",
    description: opts.description,
    availability: opts.availability || "https://schema.org/InStock",
    seller: localBusinessRef(),
  };
}

function normalizePath(p: string): string {
  if (!p) return "/";
  if (!p.startsWith("/")) p = "/" + p;
  // strip trailing slash except for root
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LinkedGraphOptions {
  path: string;
  name: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqItem[];
  image?: string;
  /** Optional CSS selectors for SpeakableSpecification. */
  speakableSelectors?: string[];
  /** Optional Service node payload merged with provider+areaServed. */
  service?: {
    serviceType: string;
    provider?: boolean;
  };
}

/**
 * Compose a single `@graph` JSON-LD payload that references the sitewide
 * Organization / LocalBusiness via @id rather than redeclaring them.
 */
export function buildLinkedGraph(opts: LinkedGraphOptions): Record<string, unknown> {
  const url = `${SITE_ORIGIN}${normalizePath(opts.path)}`;
  const nodes: Record<string, unknown>[] = [];

  // WebPage node — the canonical "this URL" entity.
  const webPage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": webPageId(opts.path),
    url,
    name: opts.name,
    isPartOf: websiteRef(),
    about: localBusinessRef(),
    publisher: orgRef(),
    inLanguage: "en-IN",
  };
  if (opts.description) webPage.description = opts.description;
  if (opts.image) {
    webPage.primaryImageOfPage = { "@type": "ImageObject", url: opts.image };
  }
  if (opts.speakableSelectors?.length) {
    webPage.speakable = {
      "@type": "SpeakableSpecification",
      cssSelector: opts.speakableSelectors,
    };
  }
  if (opts.breadcrumbs?.length) {
    webPage.breadcrumb = { "@id": breadcrumbId(opts.path) };
  }
  if (opts.faqs?.length) {
    webPage.mainEntity = { "@id": faqId(opts.path) };
  }
  nodes.push(webPage);

  // BreadcrumbList
  if (opts.breadcrumbs?.length) {
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId(opts.path),
      itemListElement: opts.breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: `${SITE_ORIGIN}${normalizePath(b.path)}`,
      })),
    });
  }

  // FAQPage — only when FAQs are actually rendered on the page (per Google guidance).
  if (opts.faqs?.length) {
    nodes.push({
      "@type": "FAQPage",
      "@id": faqId(opts.path),
      mainEntity: opts.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  // Service node — linked to the sitewide LocalBusiness as provider.
  if (opts.service) {
    nodes.push({
      "@type": "Service",
      "@id": serviceId(opts.path),
      serviceType: opts.service.serviceType,
      name: opts.name,
      provider: opts.service.provider !== false ? localBusinessRef() : undefined,
      areaServed: { "@id": ENTITY_IDS.serviceArea },
    });
  }

  return { "@context": "https://schema.org", "@graph": nodes };
}
