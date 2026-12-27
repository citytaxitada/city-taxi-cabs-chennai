// Search index for the header site search. Loaded only with the lazy search dialog.
import { allRoutes } from "@/data/allRoutes";
import { chennaiLocalities } from "@/data/chennaiLocalities";
import { fareDestinationList } from "@/data/fareDestinations";
import { CHENNAI_HOTELS, arrivalTransferHref } from "@/data/chennaiHotels";
import { TN_INDEXABLE_DISTRICTS, FORCE_INDEX_TN_DISTRICTS } from "@/data/tnIndexableDistricts";
import { blogPosts } from "@/data/blogPosts";

export type SearchGroup = "Pages" | "Routes" | "Fares" | "Areas" | "Districts" | "Hotels" | "Guides";
export type SearchItem = { label: string; sub?: string; href: string; group: SearchGroup; keys?: string };

const P = (label: string, href: string, sub?: string, keys?: string): SearchItem => ({ label, href, sub, keys, group: "Pages" });

const PAGES: SearchItem[] = [
  P("Home", "/", "Book a cab in Chennai", "booking online cab taxi"),
  P("Online Cab Booking Chennai", "/cab-booking-chennai", "Fares, booking steps and FAQs", "book taxi service"),
  P("Airport Transfers", "/airport-transfers", "Chennai Airport (MAA) pickup & drop", "maa meenambakkam terminal flight pickup drop"),
  P("Chennai Airport Drop Taxi", "/chennai-airport-drop-taxi", "Drop to MAA from anywhere", "airport drop"),
  P("Chennai Airport to Pondicherry", "/chennai-airport-to-pondicherry-taxi", "Airport to Puducherry cab", "pondy puducherry"),
  P("Chennai Airport to Sri City", "/chennai-airport-to-sri-city", "MAA to Sri City transfer", "sricity"),
  P("2027 Tariff & Rate Card", "/tariff", "Per-km rates, airport fares, hourly packages and PDF", "price rate fare rental hourly 4hr 8hr 12hr package tariff 2027 rate card pdf download crysta hycross tempo traveller airport slab local packages"),
  P("All Services", "/services", "Outstation, airport, local, corporate"),
  P("All Routes", "/routes", "Outstation routes from Chennai", "outstation destinations"),
  P("Outstation Taxi", "/outstation-taxi-chennai", "Inter-city trips from Chennai"),
  P("One Way Cab", "/one-way-cab-chennai", "Pay only one way", "oneway drop"),
  P("Drop Taxi", "/drop-taxi-chennai", "One-way drop taxi from Chennai", "oneway"),
  P("Round Trip Taxi", "/round-trip-taxi-chennai", "Return journeys from Chennai", "return"),
  P("Tempo Traveller", "/tempo-traveller-chennai", "12–17 seat group travel", "van group traveller"),
  P("Corporate Cab", "/corporate-cab-chennai", "Business travel with GST invoice", "office employee gst"),
  P("Luxury Car Rental", "/luxury-car-rental-chennai", "Premium cars", "premium crysta innova"),
  P("Night Taxi", "/night-taxi-chennai", "Late-night and early-morning cabs", "midnight late"),
  P("Wedding Car Hire", "/wedding-car-hire-chennai", "Cars for weddings", "marriage function"),
  P("Pondicherry Tour Package", "/chennai-to-pondicherry-tour-package", "Puducherry day trip packages", "pondy"),
  P("Pondicherry Round Trip", "/chennai-to-pondicherry-round-trip-taxi", "Same-day return to Puducherry", "pondy"),
  P("Pondicherry One Way", "/chennai-to-pondicherry-one-way-taxi", "One-way to Puducherry", "pondy"),
  P("Pondicherry to Chennai", "/pondicherry-to-chennai-taxi", "Return cab from Puducherry", "pondy reverse"),
  P("Chennai to Tirupati Cab", "/chennai-to-tirupati-cab", "Tirupati & Tirumala darshan trips", "tirumala balaji ttd temple"),
  P("Sri City Cabs", "/sri-city", "Taxi to and from Sri City", "sricity industrial"),
  P("Sri City Airport Transfer", "/sri-city-airport-transfer", "Sri City ↔ Chennai Airport", "sricity maa"),
  P("Sri City Corporate Cab", "/sri-city-corporate-cab", "Business travel in Sri City", "sricity"),
  P("Sri City Employee Transport", "/sri-city-employee-transport", "Staff shuttles", "sricity shift"),
  P("Sri City Executive Cab", "/sri-city-executive-cab", "Executive travel", "sricity"),
  P("Sri City Factory Visit Taxi", "/sri-city-factory-visit-taxi", "Plant & vendor visits", "sricity industry"),
  P("Sri City Vendor Transport", "/sri-city-vendor-transport", "Vendor & supplier travel", "sricity"),
  P("Sri City to Chennai", "/sricity-to-chennai-taxi", "Return cab to Chennai", "sricity reverse"),
  P("Ekam and Oneness campus transfers", "/chennai-to-tada-taxi", "Airports, Nemam and campus gate pickups", "ekam oneness svasti sattva param ananda campus nemam varadaiahpalem varadhapalem golden city"),
  P("Tada to Chennai", "/tada-to-chennai-taxi", "Return cab from Tada", "reverse"),
  P("Sullurupeta", "/sullurupeta", "Sullurupeta cab hub", "sullurpet"),
  P("Sullurupeta to Chennai", "/sullurupeta-to-chennai-taxi", "Return cab from Sullurupeta", "sullurpet reverse"),
  P("Nellore to Chennai", "/nellore-to-chennai-taxi", "Return cab from Nellore", "reverse"),
  P("Gummidipoondi", "/gummidipoondi", "Gummidipoondi cab hub", "sipcot manallur manellore industrial"),
  P("Gummidipoondi to Chennai", "/gummidipoondi-to-chennai-taxi", "Return cab from Gummidipoondi", "reverse"),
  P("Locations", "/locations", "All pickup areas"),
  P("Tamil Nadu Districts", "/tamil-nadu", "Cabs across Tamil Nadu"),
  P("Service Network", "/service-network", "Where we operate", "coverage"),
  P("Trip Planner", "/trip-planner", "Plan your trip", "itinerary"),
  P("Travel Guide", "/travel-guide", "Places to visit", "tourist"),
  P("Hotel Comparison", "/hotel-comparison", "Find hotels in South India", "stay lodge"),
  P("Blog", "/blog", "Travel tips and guides"),
  P("Resources", "/resources"),
  P("FAQ", "/faq", "Common questions", "help question"),
  P("About Us", "/about", "City Cabs Chennai"),
  P("Contact Us", "/contact", "Phone, WhatsApp and offices", "call phone whatsapp office address branch tada"),
  P("Reviews", "/review", "Customer reviews", "rating feedback"),
  P("Cancellation Policy", "/cancellation-policy", undefined, "cancel"),
  P("Refund Policy", "/refund-policy", undefined, "refund money"),
  P("Terms & Conditions", "/terms-conditions"),
  P("Privacy Policy", "/privacy-policy"),
  P("Site Map", "/sitemap", "Every page on the site"),
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const title = (s: string) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const ROUTES: SearchItem[] = allRoutes.map((r) => ({
  label: `${r.from} to ${r.to}`,
  sub: `${r.distanceDisplay} · Sedan from ${inr(r.sedanFare.min)}`,
  href: `/chennai-to-${r.id.replace(/^chennai-/, "")}-taxi`,
  group: "Routes",
  keys: "taxi cab outstation one way drop",
}));

const FARES: SearchItem[] = fareDestinationList.map((d) => ({
  label: `Fare from Chennai to ${d.destination}`,
  sub: `${d.distanceKm} km · Sedan ${inr(d.fares.sedan.oneWay)}`,
  href: `/fare-from-chennai-to-${d.slug}`,
  group: "Fares",
  keys: "price cost rate how much",
}));

const AREAS: SearchItem[] = chennaiLocalities.map((l) => ({
  label: l.name, sub: "Chennai area cabs", href: `/chennai/${l.slug}`, group: "Areas", keys: "local pickup",
}));

const DISTRICTS: SearchItem[] = [...new Set([...TN_INDEXABLE_DISTRICTS, ...FORCE_INDEX_TN_DISTRICTS])].map((s) => ({
  label: title(s), sub: "Tamil Nadu district cabs", href: `/tamil-nadu/${s}`, group: "Districts",
  keys: s === "tiruchirappalli" ? "trichy" : undefined,
}));

const HOTELS: SearchItem[] = CHENNAI_HOTELS.map((h) => ({
  label: h.name, sub: `${h.area} · Airport → hotel transfer`, href: arrivalTransferHref(h.name, h.area), group: "Hotels",
  keys: "hotel airport transfer stay",
}));

const GUIDES: SearchItem[] = blogPosts.map((b) => ({
  label: b.title, sub: b.category, href: `/blog/${b.slug}`, group: "Guides", keys: (b.keywords ?? []).join(" "),
}));

export const SEARCH_INDEX: SearchItem[] = [...PAGES, ...ROUTES, ...FARES, ...AREAS, ...DISTRICTS, ...HOTELS, ...GUIDES];

const ALIASES: Record<string, string> = {
  bengaluru: "bangalore", pondy: "pondicherry", puducherry: "pondicherry", trichy: "tiruchirappalli",
  maa: "airport", sricity: "sri city", price: "fare", rate: "fare",
  gummidipundi: "gummidipoondi", kancheepuram: "kanchipuram", kanchi: "kanchipuram",
};

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}₹ ]+/gu, " ").replace(/\s+/g, " ").trim();
const HAY = SEARCH_INDEX.map((i) => ({ item: i, label: norm(i.label), all: norm(`${i.label} ${i.sub ?? ""} ${i.keys ?? ""}`) }));

/** Every query word must appear (prefix of a word); ranked by label match strength. */
export function searchSite(query: string, limit = 30): SearchItem[] {
  const words = norm(query).split(" ").filter(Boolean).map((w) => (ALIASES[w] ? [w, ALIASES[w]] : [w]));
  if (!words.length || norm(query).length < 2) return [];
  const scored: { item: SearchItem; s: number }[] = [];
  for (const h of HAY) {
    let s = 0, ok = true;
    for (const alts of words) {
      let best = 0, any = false;
      for (const w of alts) {
      const inLabel = h.label.startsWith(w) ? 6 : (` ${h.label}`.includes(` ${w}`) ? 4 : h.label.includes(w) ? 2 : 0);
      const inAll = ` ${h.all}`.includes(` ${w}`) || h.all.includes(w);
      if (inLabel || inAll) { any = true; best = Math.max(best, inLabel || 1); }
      }
      if (!any) { ok = false; break; }
      s += best;
    }
    if (ok) scored.push({ item: h.item, s: s + (h.item.group === "Pages" ? 1 : 0) - h.label.length / 200 });
  }
  return scored.sort((a, b) => b.s - a.s).slice(0, limit).map((x) => x.item);
}
