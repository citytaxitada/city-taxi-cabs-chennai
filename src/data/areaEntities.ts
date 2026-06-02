/**
 * Entity-grounded area registry for JSON-LD `areaServed`.
 *
 * Each entry carries Wikipedia + Wikidata URIs and geo coordinates so search
 * engines and AI Overviews can disambiguate place names against the global
 * knowledge graph. Names match the strings used in `index.html` schema and
 * `chennaiLocalities` / `allRoutes` data.
 *
 * Adding a city here is sufficient — the helpers below produce schema-ready
 * objects for both `LocalBusiness.areaServed` and `OnlineBusiness.areaServed`.
 */

export interface AreaEntity {
  name: string;
  type: "City" | "AdministrativeArea" | "Country";
  wikipedia: string;
  wikidata: string;
  lat?: number;
  lng?: number;
}

export const AREA_ENTITIES: AreaEntity[] = [
  // ===== Service-corridor cities (North Chennai → Nellore) =====
  { name: "Chennai",        type: "City", wikipedia: "https://en.wikipedia.org/wiki/Chennai",        wikidata: "https://www.wikidata.org/wiki/Q1352",    lat: 13.0827, lng: 80.2707 },
  { name: "Meenambakkam",   type: "City", wikipedia: "https://en.wikipedia.org/wiki/Meenambakkam",   wikidata: "https://www.wikidata.org/wiki/Q6810085", lat: 12.9810, lng: 80.1632 },
  { name: "Redhills",       type: "City", wikipedia: "https://en.wikipedia.org/wiki/Red_Hills,_Chennai", wikidata: "https://www.wikidata.org/wiki/Q7305229", lat: 13.1947, lng: 80.1830 },
  { name: "Thatchoor",      type: "City", wikipedia: "https://en.wikipedia.org/wiki/Tiruvallur_district", wikidata: "https://www.wikidata.org/wiki/Q15136", lat: 13.2630, lng: 80.1900 },
  { name: "Ponneri",        type: "City", wikipedia: "https://en.wikipedia.org/wiki/Ponneri",        wikidata: "https://www.wikidata.org/wiki/Q1473015", lat: 13.3361, lng: 80.1939 },
  { name: "Kavaraipettai",  type: "City", wikipedia: "https://en.wikipedia.org/wiki/Kavaraipettai", wikidata: "https://www.wikidata.org/wiki/Q6379929", lat: 13.4520, lng: 80.1880 },
  { name: "Gummidipoondi",  type: "City", wikipedia: "https://en.wikipedia.org/wiki/Gummidipoondi", wikidata: "https://www.wikidata.org/wiki/Q3528013", lat: 13.4080, lng: 80.1080 },
  { name: "Tada",           type: "City", wikipedia: "https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh", wikidata: "https://www.wikidata.org/wiki/Q3982577", lat: 13.5670, lng: 80.0250 },
  { name: "Sri City",       type: "City", wikipedia: "https://en.wikipedia.org/wiki/Sri_City",      wikidata: "https://www.wikidata.org/wiki/Q7585107", lat: 13.5527, lng: 80.0254 },
  { name: "Sullurupeta",    type: "City", wikipedia: "https://en.wikipedia.org/wiki/Sullurpeta",    wikidata: "https://www.wikidata.org/wiki/Q3528006", lat: 13.7270, lng: 80.0240 },
  { name: "Gudur",          type: "City", wikipedia: "https://en.wikipedia.org/wiki/Gudur,_Tirupati_district", wikidata: "https://www.wikidata.org/wiki/Q2729764", lat: 14.1453, lng: 79.8514 },
  { name: "Nellore",        type: "City", wikipedia: "https://en.wikipedia.org/wiki/Nellore",       wikidata: "https://www.wikidata.org/wiki/Q15186",   lat: 14.4426, lng: 79.9865 },

  // ===== Outstation destinations =====
  { name: "Tirupati",       type: "City", wikipedia: "https://en.wikipedia.org/wiki/Tirupati",      wikidata: "https://www.wikidata.org/wiki/Q200016",  lat: 13.6288, lng: 79.4192 },
  { name: "Pondicherry",    type: "City", wikipedia: "https://en.wikipedia.org/wiki/Puducherry",    wikidata: "https://www.wikidata.org/wiki/Q66743",   lat: 11.9416, lng: 79.8083 },
  { name: "Bangalore",      type: "City", wikipedia: "https://en.wikipedia.org/wiki/Bangalore",     wikidata: "https://www.wikidata.org/wiki/Q1355",    lat: 12.9716, lng: 77.5946 },
  { name: "Vellore",        type: "City", wikipedia: "https://en.wikipedia.org/wiki/Vellore",       wikidata: "https://www.wikidata.org/wiki/Q207244",  lat: 12.9165, lng: 79.1325 },
  { name: "Kanchipuram",    type: "City", wikipedia: "https://en.wikipedia.org/wiki/Kanchipuram",   wikidata: "https://www.wikidata.org/wiki/Q200016",  lat: 12.8342, lng: 79.7036 },
  { name: "Mahabalipuram",  type: "City", wikipedia: "https://en.wikipedia.org/wiki/Mahabalipuram", wikidata: "https://www.wikidata.org/wiki/Q336626",  lat: 12.6269, lng: 80.1927 },
  { name: "Madurai",        type: "City", wikipedia: "https://en.wikipedia.org/wiki/Madurai",       wikidata: "https://www.wikidata.org/wiki/Q207570",  lat: 9.9252,  lng: 78.1198 },
  { name: "Coimbatore",     type: "City", wikipedia: "https://en.wikipedia.org/wiki/Coimbatore",    wikidata: "https://www.wikidata.org/wiki/Q207754",  lat: 11.0168, lng: 76.9558 },
  { name: "Trichy",         type: "City", wikipedia: "https://en.wikipedia.org/wiki/Tiruchirappalli", wikidata: "https://www.wikidata.org/wiki/Q207754", lat: 10.7905, lng: 78.7047 },
  { name: "Salem",          type: "City", wikipedia: "https://en.wikipedia.org/wiki/Salem,_Tamil_Nadu", wikidata: "https://www.wikidata.org/wiki/Q1138156", lat: 11.6643, lng: 78.1460 },
  { name: "Ooty",           type: "City", wikipedia: "https://en.wikipedia.org/wiki/Ooty",          wikidata: "https://www.wikidata.org/wiki/Q738798",  lat: 11.4102, lng: 76.6950 },
  { name: "Kodaikanal",     type: "City", wikipedia: "https://en.wikipedia.org/wiki/Kodaikanal",    wikidata: "https://www.wikidata.org/wiki/Q1252746", lat: 10.2381, lng: 77.4892 },

  // ===== Regions =====
  { name: "Tamil Nadu",     type: "AdministrativeArea", wikipedia: "https://en.wikipedia.org/wiki/Tamil_Nadu",   wikidata: "https://www.wikidata.org/wiki/Q1445" },
  { name: "Andhra Pradesh", type: "AdministrativeArea", wikipedia: "https://en.wikipedia.org/wiki/Andhra_Pradesh", wikidata: "https://www.wikidata.org/wiki/Q1159" },
  { name: "South India",    type: "AdministrativeArea", wikipedia: "https://en.wikipedia.org/wiki/South_India",  wikidata: "https://www.wikidata.org/wiki/Q200095" },
  { name: "India",          type: "Country",            wikipedia: "https://en.wikipedia.org/wiki/India",        wikidata: "https://www.wikidata.org/wiki/Q668" },
];

const byName = new Map(AREA_ENTITIES.map((e) => [e.name, e]));

/** Build an enriched schema.org area node — with sameAs + geo when available. */
export const toAreaServedNode = (name: string) => {
  const e = byName.get(name);
  if (!e) return { "@type": "Place", name };
  const node: Record<string, unknown> = {
    "@type": e.type,
    name: e.name,
    sameAs: [e.wikipedia, e.wikidata],
  };
  if (e.lat != null && e.lng != null) {
    node.geo = { "@type": "GeoCoordinates", latitude: e.lat, longitude: e.lng };
  }
  return node;
};
