// Shared Gummidipoondi hub corridor table + TaxiService/Service structured data.
// Read by src/pages/Gummidipoondi.tsx AND scripts/vite-plugin-prerender.mjs so the
// same nodes exist in the static HTML before hydration.
// Branch LocalBusiness node lives on /contact (#localbusiness-gummidipoondi).
import { getClusterLeg } from "@/data/clusterLegFacts";
import { toAreaServedNode } from "@/data/areaEntities";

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
        toAreaServedNode("Gummidipoondi"),
        { "@type": "Place", name: "SIPCOT Gummidipoondi industrial area" },
        { "@type": "Place", name: "Manallur, Madharpakkam, Kavaraipettai, Elavur (NH-16 corridor)" },
        toAreaServedNode("Ponneri"),
        toAreaServedNode("Tada"),
        toAreaServedNode("Sri City"),
        toAreaServedNode("Sullurupeta"),
        toAreaServedNode("Nellore"),
        toAreaServedNode("Tirupati"),
      ],
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: "Gummidipoondi local and outstation cab booking",
      serviceType: "Taxi service",
      provider: { "@id": "https://cabschennai.in/#organization" },
      areaServed: toAreaServedNode("Gummidipoondi"),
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

/**
 * Static (no-JavaScript) HTML for /gummidipoondi, injected by the prerender
 * plugin inside #root. Reads GUMMIDIPOONDI_FARE_ROWS so the static fare table
 * can never drift from the React table. main.tsx uses createRoot(), so React
 * replaces this markup on mount — it is not hydrated and cannot mismatch.
 */
export function renderGummidipoondiStaticSectionHtml(): string {
  const esc = (s: unknown) =>
    String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const h2 = 'style="font-size:1.375rem;font-weight:700;color:#1e3a5f;margin:1.5rem 0 0.5rem"';
  const th = 'style="text-align:left;padding:0.5rem;border-bottom:1px solid #e5e7eb"';
  const td = 'style="padding:0.5rem;border-bottom:1px solid #f3f4f6"';
  const link = (href: string, label: string) => `<a href="${href}" style="color:#4285F4">${esc(label)}</a>`;
  const rows = GUMMIDIPOONDI_FARE_ROWS.map((r) => {
    const route = r.href ? link(r.href, r.label) : esc(r.label);
    const note = r.note ? `<br><small>${esc(r.note)}</small>` : "";
    return `<tr><td ${td}>${route}${note}</td><td ${td}>${esc(r.distance)}</td><td ${td}>${esc(r.drive)}</td><td ${td}>${esc(r.sedan ?? "On request")}</td><td ${td}>${esc(r.suv ?? "On request")}</td><td ${td}>${esc(r.tempo ?? "On request")}</td></tr>`;
  }).join("");
  return `<section id="fares" style="margin:1.5rem 0;color:#374151;line-height:1.6">
<h2 ${h2}>Gummidipoondi taxi fares — published one-way rates</h2>
<p style="margin:0 0 0.5rem">One-way transfer fares from Gummidipoondi, confirmed by the business. Tirupati and Tirumala are published inclusive of all charges. Gummidipoondi ↔ Chennai: No permit charges apply to this Tamil Nadu route. Toll and other inclusions are confirmed in your quotation. Inclusions on other corridors are confirmed in your quotation.</p>
<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:0.9375rem">
<caption style="text-align:left;font-weight:600;margin-bottom:0.5rem">Gummidipoondi one-way taxi fares (INR)</caption>
<thead><tr><th scope="col" ${th}>Route (one way)</th><th scope="col" ${th}>Distance</th><th scope="col" ${th}>Drive time</th><th scope="col" ${th}>Sedan (Dzire/Aura)</th><th scope="col" ${th}>SUV (Ertiga/Carens)</th><th scope="col" ${th}>Tempo Traveller</th></tr></thead>
<tbody>${rows}</tbody></table></div>
</section>
<section id="industrial" style="margin:1.5rem 0;color:#374151;line-height:1.6">
<h2 ${h2}>SIPCOT Gummidipoondi and Manallur industrial travel</h2>
<p style="margin:0 0 0.5rem">SIPCOT lists the Gummidipoondi Industrial Park and Export Promotion Industrial Park in Thiruvallur district, and separately the Manallur Industrial Park. The established Gummidipoondi estate has operated for decades; the Manallur and Soorapoondi park development is newer and parts of it are still proposed or under development. Manallur is the official spelling; Manellore is a common search spelling.</p>
<p style="margin:0 0 0.5rem">Business visitors, technical teams, vendors and other travellers can pre-book local and intercity cabs for factory and site visits, audits, airport pickups, railway station transfers and intercity drops. City Cabs does not claim a transport contract, vendor agreement or employee-transport arrangement with any company in the area.</p>
</section>
<section id="area" style="margin:1.5rem 0;color:#374151;line-height:1.6">
<h2 ${h2}>Local service geography</h2>
<ul style="padding-left:1.25rem;margin:0">
<li><strong>Gummidipoondi town</strong> — bus stand, railway station, market area</li>
<li><strong>SIPCOT industrial area</strong> — Gummidipoondi industrial estate</li>
<li><strong>Manallur</strong> (searched as Manellore) and Soorapoondi side</li>
<li><strong>Madharpakkam</strong> — village corridor west of the highway</li>
<li><strong>Kavaraipettai</strong> — wider Gummidipoondi–Kavaraipettai corridor, subject to booking and route availability</li>
<li><strong>Elavur</strong> — NH-16 stretch toward Ponneri</li>
<li><strong>Gummidipoondi Bypass</strong> — highway landmark used for pickup reference</li>
</ul>
<p style="margin:0.5rem 0 0"><small>Service and dispatch reference points only. The City Cabs Gummidipoondi branch office is at KAT Complex, 221, GNT Rd, Gummidipoondi 601201.</small></p>
</section>
<section id="related" style="margin:1.5rem 0;color:#374151;line-height:1.6">
<h2 ${h2}>Related routes and service areas</h2>
<ul style="padding-left:1.25rem;margin:0">
<li>${link("/gummidipoondi-to-chennai-taxi", "Gummidipoondi to Chennai taxi")}</li>
<li>${link("/chennai-to-gummidipoondi-taxi", "Chennai to Gummidipoondi taxi")}</li>
<li>${link("/airport-transfers", "Chennai Airport (MAA) transfers")}</li>
<li>${link("/sri-city", "Sri City taxi service")}</li>
<li>${link("/sullurupeta", "Sullurupeta taxi service")}</li>
</ul>
</section>`;
}
