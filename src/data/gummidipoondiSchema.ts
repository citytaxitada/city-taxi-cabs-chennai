// Shared Gummidipoondi hub corridor table + TaxiService/Service structured data.
// Read by src/pages/Gummidipoondi.tsx AND scripts/vite-plugin-prerender.mjs so the
// same nodes exist in the static HTML before hydration.
// SERVICE AREA ONLY — no LocalBusiness, PostalAddress, office, phone or address.
import { getClusterLeg } from "@/data/clusterLegFacts";

export const GUMMIDIPOONDI_PAGE_URL = "https://cabschennai.in/gummidipoondi";

export const GUMMIDIPOONDI_LEGS: Array<{ to: string; label: string; href?: string; note?: string }> = [
  { to: "Chennai (city)", label: "Gummidipoondi → Chennai", href: "/gummidipoondi-to-chennai-taxi" },
  { to: "Chennai Airport (MAA)", label: "Gummidipoondi → Chennai Airport (MAA)", href: "/airport-transfers" },
  { to: "Sri City", label: "Gummidipoondi → Sri City", href: "/sri-city" },
  { to: "Tada", label: "Gummidipoondi → Tada" },
  { to: "Ponneri", label: "Gummidipoondi → Ponneri" },
  { to: "Sullurupeta", label: "Gummidipoondi → Sullurupeta (town)", href: "/sullurupeta" },
  { to: "Sullurupeta Railway Station (SPE)", label: "Gummidipoondi → Sullurupeta Railway Station (SPE)" },
  { to: "Nellore", label: "Gummidipoondi → Nellore" },
  { to: "Tirupati", label: "Gummidipoondi → Tirupati", note: "Inclusive of all charges" },
  { to: "Tirumala", label: "Gummidipoondi → Tirumala", note: "Inclusive of all charges, hill climb included" },
];

export const GUMMIDIPOONDI_FARE_ROWS = GUMMIDIPOONDI_LEGS.map((l) => {
  const leg = getClusterLeg("Gummidipoondi", l.to);
  return { ...l, distance: leg?.distance ?? "", drive: leg?.drive ?? "", sedan: leg?.sedan, suv: leg?.suv, tempo: leg?.tempoTraveller };
});

/** Existing TaxiService + Service nodes (unchanged interpretation). */
export function buildGummidipoondiServiceNodes(): Record<string, unknown>[] {
  const url = GUMMIDIPOONDI_PAGE_URL;
  return [
    {
      "@type": "TaxiService",
      "@id": `${url}#taxiservice`,
      name: "Gummidipoondi Taxi & Cab Service",
      provider: { "@id": "https://cabschennai.in/#organization" },
      areaServed: [
        { "@type": "City", name: "Gummidipoondi", sameAs: "https://en.wikipedia.org/wiki/Gummidipoondi" },
        { "@type": "Place", name: "SIPCOT Gummidipoondi industrial area" },
        { "@type": "Place", name: "Manallur, Madharpakkam, Kavaraipettai, Elavur (NH-16 corridor)" },
        { "@type": "City", name: "Ponneri" },
        { "@type": "City", name: "Tada" },
        { "@type": "City", name: "Sri City" },
        { "@type": "City", name: "Sullurupeta" },
        { "@type": "City", name: "Nellore" },
        { "@type": "City", name: "Tirupati" },
      ],
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: "Gummidipoondi local and outstation cab booking",
      serviceType: "Taxi service",
      provider: { "@id": "https://cabschennai.in/#organization" },
      areaServed: { "@type": "City", name: "Gummidipoondi" },
      offers: GUMMIDIPOONDI_FARE_ROWS.filter((r) => r.sedan).map((r) => ({
        "@type": "Offer",
        name: `${r.label} — sedan, one way`,
        price: String(r.sedan).replace(/[₹,]/g, ""),
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
      })),
    },
  ];
}
