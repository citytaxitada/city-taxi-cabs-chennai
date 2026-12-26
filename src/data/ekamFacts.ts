/** Owner-confirmed one-way transfers; no unverified campus distances or coordinates. */
export const EKAM_CONFIRMED_AT = '2026-12-25';
export const EKAM_FARES = { sedan: 4500, suv: 7000, tempo: 15000 } as const;
export const EKAM_FARE_TEXT = 'Sedan ₹4,500 · SUV ₹7,000 · Tempo Traveller ₹15,000 per one-way transfer, inclusive of all trip charges';
export const EKAM_ENDPOINT = /\bekam\b|\boneness\b|\b(svasti|sattva|param|ananda)\s+campus\b/i;
export const EKAM_ORIGINS = [
  { routeId: 'CHENNAI_AIRPORT_EKAM', label: 'Chennai Airport (MAA)', pattern: /chennai\s*(international\s*)?airport|\bmaa\b|meenambakkam/i },
  { routeId: 'TIRUPATI_AIRPORT_EKAM', label: 'Tirupati Airport (TIR)', pattern: /tirupati\s*(international\s*)?airport|\btir\b/i },
  { routeId: 'NEMAM_EKAM', label: 'Nemam (Poonamallee)', pattern: /\bnemam\b/i },
] as const;

export function ekamCorridorFor(from: string, to: string) {
  return EKAM_ORIGINS.find(o => (o.pattern.test(from) && EKAM_ENDPOINT.test(to)) || (o.pattern.test(to) && EKAM_ENDPOINT.test(from)));
}
export function ekamVehicleFor(raw: string): keyof typeof EKAM_FARES | null {
  const v = (raw || '').toLowerCase();
  if (/crysta|premium|hycross|carnival|fortuner|vellfire/.test(v)) return null;
  if (/tempo|travell?er|maxi/.test(v)) return 'tempo';
  if (/suv|ertiga|rumion|innova/.test(v)) return 'suv';
  if (/sedan|dzire|aura|amaze/.test(v)) return 'sedan';
  return null;
}
export function ekamTransferFare(from: string, to: string, vehicle: string, serviceType = '') {
  const st = serviceType.replace(/-/g, '_');
  if (st && !['outstation_oneway', 'airport_transfer'].includes(st)) return null;
  const corridor = ekamCorridorFor(from, to), category = ekamVehicleFor(vehicle);
  return corridor && category ? { routeId: corridor.routeId, total: EKAM_FARES[category], allInclusive: true } : null;
}

export const EKAM_CAMPUS_NOTE = 'Ekam registration and event pages use different campus numbers. Book using the named campus and the location pin in your registration: Sattva, Svasti, Param or Ananda. For campuses numbered 1–5 or Oneness headquarters, share the exact gate pin; a campus number alone is not enough to select a pickup. City Cabs is an independent transport provider, not an Ekam partner.';
export const EKAM_ARRIVAL_NOTE = 'Pre-book Chennai Airport or Tirupati Airport arrivals and campus departures together as separate one-way transfers. Share your flight number, arrival date, named campus, passenger count and luggage. Flight monitoring is available for applicable pre-booked airport bookings. Name-board meet and greet is on request with at least six hours advance reservation; short notice is subject to availability. At Chennai Airport, follow the current West MLCP pickup instructions. Your driver confirms the meeting point; airport and campus access rules still apply.';
export const EKAM_PAYMENT_NOTE = 'Reserve directly with City Cabs to compare a written all-inclusive trip fare before committing to any other quote. Compare written quotes for the same journey and vehicle, including tolls, permits and parking. International card payment is subject to the payment provider and card issuer accepting the transaction. The existing 4% online card processing fee is shown separately before checkout, including on all-inclusive fares. WhatsApp starts an enquiry; it does not guarantee a confirmed vehicle. Trips operate on advance reservation, subject to booking confirmation. Human support is available 05:00–22:00 IST.';
export const EKAM_LINKS = [
  { label: 'Ekam and Oneness transfers — Tada hub', href: '/chennai-to-tada-taxi' },
  { label: 'Tada and Ekam departures to Chennai', href: '/tada-to-chennai-taxi' },
  { label: 'Chennai Airport connections', href: '/airport-transfers' },
  { label: 'Sri City cab hub and hotels', href: '/sri-city' },
  { label: 'Sri City airport transfers', href: '/sri-city-airport-transfer' },
  { label: 'Sullurupeta railway and airport connections', href: '/sullurupeta' },
  { label: 'Sullurupeta to Chennai', href: '/sullurupeta-to-chennai-taxi' },
  { label: 'Tirupati regional travel guide', href: '/chennai-to-tirupati-taxi' },
  { label: 'Poonamallee pickup area', href: '/chennai/poonamallee' },
  { label: 'Chennai city, railway and mall connections', href: '/locations' },
  { label: 'Vehicle categories and tariff', href: '/tariff' },
  { label: 'Advance booking', href: '/cab-booking-chennai' },
] as const;
export const EKAM_SOURCES = [
  { label: 'Official Ekam event arrival and campus guide (event-specific numbering)', href: 'https://www.ekam.org/oneness-health-festival-sep-2026-facts-resources' },
  { label: 'Ekam India campus location list (different numbering)', href: 'https://www.ekamindia.org/campus-locations/' },
] as const;
export const EKAM_HEADING = 'Ekam and Oneness campus transfers for international visitors';
export const EKAM_PRICE_ANSWER = `Chennai Airport (MAA) ↔ Ekam, Tirupati Airport (TIR) ↔ Ekam and Nemam (Poonamallee) ↔ Ekam: ${EKAM_FARE_TEXT}. The owner-confirmed fare covers campuses 1–5 and Oneness headquarters in either direction. Each arrival and departure is a separately charged one-way transfer; extra stops, waiting beyond the included allowance and different itineraries require a written quote. Distances and travel times depend on the verified gate pin and are confirmed at booking.`;
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
export function renderEkamHubHtml() {
  return `<section aria-label="${EKAM_HEADING}"><h2>${EKAM_HEADING}</h2>${[EKAM_PRICE_ANSWER, EKAM_CAMPUS_NOTE, EKAM_ARRIVAL_NOTE, EKAM_PAYMENT_NOTE].map(p => `<p>${esc(p)}</p>`).join('')}<nav aria-label="Ekam regional connections"><ul>${EKAM_LINKS.map(l => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join('')}</ul></nav><h3>Campus information sources</h3><ul>${EKAM_SOURCES.map(l => `<li><a href="${l.href}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a></li>`).join('')}</ul></section>`;
}
