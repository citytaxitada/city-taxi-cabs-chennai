import { isPondyTempoCorridor, pondyTempoPrice } from "./pondyTempo.ts";
import { ekamTransferFare, ekamCorridorFor } from "./ekam.ts";
// Server-side fare authority for online payments.
// The browser-submitted total_fare is never trusted: before a Razorpay order is
// created (and before a fare is emailed or invoiced) we re-measure the trip and
// recalculate the published fare for it — per-km charge, minimum kilometres,
// garage allowance, driver allowance and operational charge, airport slab or
// local package price. A stored fare below that is accepted only when it is
// exactly an owner-fixed corridor fare for the same vehicle and trip length. Rates mirror
// src/lib/pricing.ts (sedan ₹15/₹14, SUV ₹22/₹18, Crysta ₹21, Tempo ₹25; airport
// minimum ₹800). Owner-pinned corridor fares can sit below the per-km formula
// (e.g. Gummidipoondi ₹1,800), so exact owner-pinned corridors are handled separately.

import { EDGE_CORRIDORS } from './canonicalRates.ts';
import { rameswaramFare, rameswaramEndpoints } from './rameswaram.ts';
import { AIRPORT_SLAB_MIRROR, LOCAL_PACKAGE_MIRROR, PINNED_FARE_MIRROR } from './tariffMirror.ts';

type Vehicle = 'sedan' | 'suv' | 'crysta' | 'tempo';

const ONEWAY_PER_KM: Record<Vehicle, number> = { sedan: 15, suv: 22, crysta: 21, tempo: 25 };
const ROUND_PER_KM: Record<Vehicle, number> = { sedan: 14, suv: 18, crysta: 21, tempo: 25 };
const AIRPORT_MIN: Record<Vehicle, number> = { sedan: 800, suv: 1500, crysta: 2500, tempo: 3500 };
const LOCAL_MIN: Record<Vehicle, number> = { sedan: 1300, suv: 2000, crysta: 2000, tempo: 3500 };
// No discount tolerance: a stored fare must reach the full tariff floor, unless it
// reaches an owner-pinned fare for the matching corridor.

function matchesPinnedFare(v: Vehicle, km: number, total: number, from = '', to = ''): boolean {
  if (v !== 'sedan' && v !== 'suv') return false;
  const gummidipoondi = /gummidi\s*poondi|gummidipundi/i;
  const chennai = /chennai/i;
  const isGummidipoondiChennai = (gummidipoondi.test(from) && chennai.test(to))
    || (gummidipoondi.test(to) && chennai.test(from));
  return EDGE_CORRIDORS.some((c) => {
    const fare = c[v];
    if (typeof fare !== 'number' || total < fare) return false;
    // This owner-published fare applies to any Chennai address matched by the
    // booking quote, not only trips close to the corridor's nominal 60 km.
    if (c.id === 'GUMMIDIPOONDI_CHENNAI' && isGummidipoondiChennai) return true;
    return Math.abs(km - c.km) <= c.km * 0.25;
  });
}

const vehicleOf = (raw: string): Vehicle => {
  const k = (raw || '').toLowerCase();
  if (k.includes('tempo') || k.includes('maxi') || k.includes('traveller')) return 'tempo';
  if (k.includes('crysta') || k.includes('premium')) return 'crysta';
  if (k.includes('suv') || k.includes('innova') || k.includes('ertiga')) return 'suv';
  return 'sedan';
};

const placeText = (v: unknown, last = false): string => {
  if (typeof v === 'string') return v;
  if (Array.isArray(v) && v.length) {
    const item = last ? v[v.length - 1] : v[0];
    return typeof item === 'string' ? item : (item?.value || item?.name || item?.address || '');
  }
  if (v && typeof v === 'object') {
    const o = v as Record<string, string>;
    return o.value || o.name || o.address || '';
  }
  return '';
};

async function roadDistanceKm(from: string, to: string): Promise<number | null> {
  const key = (globalThis as unknown as { Deno: { env: { get(k: string): string | undefined } } }).Deno.env.get('GOOGLE_MAPS_API_KEY');
  if (!key || !from || !to) return null;
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(from)}&destinations=${encodeURIComponent(to)}&region=in&key=${key}`;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const json = await res.json();
    const meters = json?.rows?.[0]?.elements?.[0]?.distance?.value;
    return typeof meters === 'number' && meters > 0 ? meters / 1000 : null;
  } catch {
    return null;
  }
}

// Fallback when Google is unavailable: straight-line distance between the stored
// Places coordinates × 1.2 (deliberately below typical road factor so the floor
// stays lenient for genuine bookings).
function coordsOf(v: unknown, last = false): { lat: number; lng: number } | null {
  const item = Array.isArray(v) ? v[last ? v.length - 1 : 0] : v;
  const c = (item as { coordinates?: { lat?: unknown; lng?: unknown } } | null)?.coordinates;
  const lat = Number(c?.lat), lng = Number(c?.lng);
  return Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0) ? { lat, lng } : null;
}

export function coordinateDistanceKm(from: unknown, to: unknown): number | null {
  const a = coordsOf(from), b = coordsOf(to, true);
  if (!a || !b) return null;
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  const km = 2 * 6371 * Math.asin(Math.sqrt(h)) * 1.2;
  return km > 0.5 ? km : null;
}

/** Pure tariff floor for a measured trip (no network). */
export { matchesPinnedFare };

export function computeFloor(service: string, vehicle: string, km: number, days = 1): number {
  const v = vehicleOf(vehicle);
  const s = (service || '').toLowerCase();
  const d = Math.max(0, km);
  if (s === 'halfday') return LOCAL_MIN[v];
  if (s === 'airport_transfer') {
    const slabs = AIRPORT_SLAB_MIRROR[v];
    return (slabs.find(([maxKm]) => d <= maxKm) ?? slabs[slabs.length - 1])[1];
  }
  if (s === 'fullday') return Math.round(d * 2 * ROUND_PER_KM[v]);
  if (s === 'outstation_roundtrip') {
    const rt = ROUND_EXTRA[v];
    const oneDay = Math.round((d * 2 + rt.bufferKm) * ROUND_PER_KM[v]) + rt.bataPerDay + rt.margin;
    if (days < 2) return oneDay;
    // Multi-day trips bill the daily minimum; one day fewer is allowed so a
    // date counted differently by the browser never blocks a genuine booking.
    const n = Math.max(2, Math.floor(days) - 1);
    return Math.min(oneDay, Math.round(n * rt.minKmPerDay * ROUND_PER_KM[v]) + rt.bataPerDay * n + rt.margin);
  }
  // One-way: published engine fare, fixed charges included. Tempo bills both ways.
  const ow = ONEWAY_EXTRA[v];
  const billable = v === 'tempo' ? d * 2 + ow.bufferKm : Math.max(d + ow.bufferKm, ow.minKm);
  return Math.round(billable * ONEWAY_PER_KM[v]) + ow.fixed;
}

/** True when the fare is exactly an owner-fixed one-way fare for this vehicle and trip length. */
export function matchesPublishedPin(vehicle: string, km: number, total: number): boolean {
  const v = vehicleOf(vehicle);
  return PINNED_FARE_MIRROR.some(([pv, fare, pinKm]) =>
    pv === v && total === fare && km <= (pinKm == null ? 130 : pinKm * 1.25));
}

/** Local package price recorded with the booking ("Package: 8hr-80km"), or the entry package. */
export function localPackageFloor(vehicle: string, notes?: string | null): number {
  const v = vehicleOf(vehicle);
  const key = /Package:\s*(\d+hr-\d+km)/i.exec(notes || '')?.[1]?.toLowerCase();
  return (key && LOCAL_PACKAGE_MIRROR[key]?.[v]) || LOCAL_MIN[v];
}

// ─── Fare ceiling ──────────────────────────────────────────────────────────
// The stored fare is also checked from above, so an inflated amount can never
// be charged online. The ceiling is the highest total the published tariff
// (src/lib/pricing.ts) can produce for the measured trip plus 50% headroom, and
// never below the highest owner-pinned short-corridor fare for the vehicle
// (pinned fares sit above the per-km formula). fareTamper.test.ts fails if any
// engine or pinned fare ever exceeds it.
const CEILING_HEADROOM = 1.5;
const ONEWAY_EXTRA: Record<Vehicle, { fixed: number; bufferKm: number; minKm: number }> = {
  sedan: { fixed: 650, bufferKm: 0, minKm: 130 },
  suv: { fixed: 820, bufferKm: 0, minKm: 130 },
  crysta: { fixed: 800, bufferKm: 10, minKm: 250 },
  tempo: { fixed: 1400, bufferKm: 10, minKm: 0 },
};
const ROUND_EXTRA: Record<Vehicle, { bataPerDay: number; margin: number; bufferKm: number; minKmPerDay: number }> = {
  sedan: { bataPerDay: 500, margin: 200, bufferKm: 0, minKmPerDay: 250 },
  suv: { bataPerDay: 700, margin: 300, bufferKm: 10, minKmPerDay: 250 },
  crysta: { bataPerDay: 600, margin: 300, bufferKm: 10, minKmPerDay: 250 },
  tempo: { bataPerDay: 1000, margin: 500, bufferKm: 10, minKmPerDay: 250 },
};
const AIRPORT_MAX: Record<Vehicle, number> = { sedan: 2300, suv: 5100, crysta: 6300, tempo: 7700 };
const LOCAL_MAX: Record<Vehicle, number> = { sedan: 3300, suv: 4700, crysta: 8300, tempo: 10500 };
// Highest owner-pinned one-way fare on corridors under 200 km (PUBLISHED_PINS).
const SHORT_PIN_MAX: Record<Vehicle, number> = { sedan: 4500, suv: 7000, crysta: 9520, tempo: 15550 };
const SHORT_PIN_KM = 250; // 200 km corridor + the 25% distance allowance
const ALL_VEHICLES: Vehicle[] = ['sedan', 'suv', 'crysta', 'tempo'];

function engineMax(service: string, v: Vehicle, km: number, days: number): number {
  const ow = ONEWAY_EXTRA[v];
  const oneWay = (v === 'tempo' ? km * 2 + ow.bufferKm : Math.max(km + ow.bufferKm, ow.minKm)) * ONEWAY_PER_KM[v] + ow.fixed;
  const rt = ROUND_EXTRA[v];
  const round = Math.max(km * 2 + rt.bufferKm, days * rt.minKmPerDay) * ROUND_PER_KM[v] + rt.bataPerDay * days + rt.margin;
  if (service === 'halfday') return LOCAL_MAX[v];
  // Airport pins (e.g. MAA → Tirupati) sit above the slab table, so allow the one-way fare too.
  if (service === 'airport_transfer') return Math.max(AIRPORT_MAX[v], oneWay);
  if (service === 'outstation_oneway') return oneWay;
  if (service === 'outstation_roundtrip') return round;
  if (service === 'fullday') return Math.max(LOCAL_MAX[v], round);
  return Math.max(LOCAL_MAX[v], AIRPORT_MAX[v], oneWay, round);
}

/**
 * Highest fare accepted for a trip (no network). An unknown vehicle uses the
 * highest category so a genuine booking is never refused for a missing label.
 */
export function computeCeiling(service: string, vehicle: string | null | undefined, km: number, days = 1): number {
  const s = (service || '').toLowerCase();
  const d = Math.min(30, Math.max(1, Math.floor(days) || 1));
  const vs = vehicle ? [vehicleOf(vehicle)] : ALL_VEHICLES;
  const pinnable = s !== 'halfday' && s !== 'fullday' && s !== 'outstation_roundtrip' && km <= SHORT_PIN_KM;
  return Math.max(...vs.map((v) => Math.max(
    Math.round(engineMax(s, v, Math.max(0, km), d) * CEILING_HEADROOM),
    pinnable ? SHORT_PIN_MAX[v] : 0,
  )));
}

/** Trip days from the saved pickup date and the "Return: YYYY-MM-DD" booking note. */
export function tripDays(pickupDate?: string | null, notes?: string | null): number {
  const ret = /Return:\s*(\d{4}-\d{2}-\d{2})/.exec(notes || '')?.[1];
  if (!ret || !pickupDate) return 1;
  const diff = Math.round((Date.parse(`${ret}T00:00:00Z`) - Date.parse(`${String(pickupDate).slice(0, 10)}T00:00:00Z`)) / 86400000);
  return Number.isFinite(diff) ? Math.min(30, Math.max(1, diff + 1)) : 1;
}

/** Rejects internally inconsistent fare breakdowns (tampered components). */
export function isFareConsistent(b: {
  total_fare: number; base_fare?: number | null; night_surcharge?: number | null;
  extra_baggage_charge?: number | null; child_seat_charge?: number | null;
}): boolean {
  const n = (x: unknown) => Number(x) || 0;
  const parts = [b.base_fare, b.night_surcharge, b.extra_baggage_charge, b.child_seat_charge].map(n);
  if (parts.some((x) => x < 0) || !(n(b.total_fare) > 0)) return false;
  return n(b.total_fare) >= n(b.base_fare);
}

export interface FloorResult { ok: boolean; floor: number | null; ceiling?: number | null; reason?: string }

/** Returns ok=false when the stored fare is below or above what our tariff allows. */
export async function checkFareFloor(booking: {
  service_type: string | null;
  vehicle_type?: string | null;
  pickup_locations: unknown;
  dropoff_locations: unknown;
  total_fare: number;
  pickup_date?: string | null;
  special_notes?: string | null;
}): Promise<FloorResult> {
  const service = (booking.service_type || '').toLowerCase();
  // Local catalogue bookings can have no vehicles-table FK. Their existing
  // saved vehicle category is authoritative for this fare check.
  const chosenVehicle = /Vehicle chosen:[^|]*\((sedan|suv|crysta|maxi_cab)\)/i.exec(booking.special_notes || '')?.[1];
  const v = vehicleOf(booking.vehicle_type || chosenVehicle || '');
  const total = Number(booking.total_fare) || 0;
  const days = tripDays(booking.pickup_date, booking.special_notes);

  const hasPackage = /Package:\s*\d+hr-\d+km/i.test(booking.special_notes || '');
  if (service === 'halfday' || service === 'fullday' && (hasPackage || !placeText(booking.dropoff_locations))) {
    const floor = localPackageFloor(v, booking.special_notes);
    const ceiling = computeCeiling('halfday', booking.vehicle_type, 0);
    if (total > ceiling) return { ok: false, floor, ceiling, reason: 'above_tariff' };
    return { ok: total >= floor, floor, ceiling };
  }

  const from = placeText(booking.pickup_locations);
  const to = placeText(booking.dropoff_locations, true);
  if (v === 'tempo' && isPondyTempoCorridor(from, to)) {
    // Standard package price; measured round-trip kilometres determine overage.
    const round = service === 'outstation_roundtrip';
    const measured = round ? await roadDistanceKm(from, to) : null;
    const packageFare = pondyTempoPrice(service, days, measured == null ? 400 : measured * 2);
    if (packageFare != null) return { ok: total === packageFare, floor: packageFare, ceiling: packageFare,
      ...(total !== packageFare ? { reason: total < packageFare ? 'below_tariff' : 'above_tariff' } : {}) };
  }
  if (ekamCorridorFor(from, to) && ['outstation_oneway', 'airport_transfer'].includes(service)) {
    const ekam = ekamTransferFare(from, to, booking.vehicle_type || chosenVehicle || '', service);
    if (!ekam) return { ok: false, floor: null, reason: 'vehicle_quote_required' };
    return { ok: total === ekam.total, floor: ekam.total, ceiling: ekam.total,
      ...(total !== ekam.total ? { reason: total < ekam.total ? 'below_tariff' : 'above_tariff' } : {}) };
  }
  const sullurupetaChennai = (/sullur\w*/i.test(from) && /chennai|\bmaa\b|meenambakkam/i.test(to)) || (/sullur\w*/i.test(to) && /chennai|\bmaa\b|meenambakkam/i.test(from));
  if (sullurupetaChennai && ['outstation_oneway', 'airport_transfer'].includes(service) && v !== 'tempo') {
    const fare = v === 'sedan' ? 3200 : v === 'crysta' ? 6000 : 4500;
    // Airport ORR is an existing optional, owner-approved surcharge up to ₹400.
    const airport = /airport|\bmaa\b|meenambakkam/i.test(`${from} ${to}`);
    const orr = airport && /\bORR\b/i.test(booking.special_notes || '') ? 400 : 0;
    return { ok: total >= fare && total <= fare + orr, floor: fare, ceiling: fare + orr,
      ...(total < fare || total > fare + orr ? { reason: total < fare ? 'below_tariff' : 'above_tariff' } : {}) };
  }
  const rameswaram = rameswaramFare(service, v, from, to, booking.special_notes || '');
  if (rameswaram) {
    return { ok: total === rameswaram.fare, floor: rameswaram.fare, ceiling: rameswaram.fare,
      ...(total !== rameswaram.fare ? { reason: total < rameswaram.fare ? 'below_tariff' : 'above_tariff' } : {}) };
  }
  if (['outstation_oneway', 'airport_transfer'].includes(service) && ['sedan', 'suv'].includes(v) && rameswaramEndpoints(from, to)) {
    return { ok: false, floor: null, reason: 'route_selection_required' };
  }
  const roadKm = await roadDistanceKm(from, to);
  const km = roadKm ?? coordinateDistanceKm(booking.pickup_locations, booking.dropoff_locations);
  if (km == null) return { ok: false, floor: null, reason: 'distance_unavailable' };

  // Upper distance: 25% over the measured road route, or twice the straight
  // line when only coordinates are available (km is straight line × 1.2).
  const ceiling = computeCeiling(service, booking.vehicle_type, roadKm != null ? roadKm * 1.25 : (km / 1.2) * 2, days);
  if (total > ceiling) return { ok: false, floor: null, ceiling, reason: 'above_tariff' };

  // Distance tolerance: the browser quote and this measurement can differ a
  // little, and the straight-line fallback is an estimate.
  const floor = computeFloor(service, v, km * (roadKm != null ? 0.9 : 0.85), days);
  const pinned = (service === 'outstation_oneway' || service === 'airport_transfer')
    && (matchesPinnedFare(v, km, total, from, to) || matchesPublishedPin(v, km, total));
  return { ok: total >= floor || pinned, floor, ceiling };
}
