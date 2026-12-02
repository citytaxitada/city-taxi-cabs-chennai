// Server-side fare authority for online payments.
// The browser-submitted total_fare is never trusted: before a Razorpay order is
// created we re-measure the road distance with Google and compute the lowest
// fare our published tariff could produce for that trip. Rates mirror
// src/lib/pricing.ts (sedan ₹15/₹14, SUV ₹22/₹18, Crysta ₹21, Tempo ₹24; airport
// minimum ₹800). Owner-pinned corridor fares can sit below the per-km formula
// (e.g. Gummidipoondi ₹1,800), so exact owner-pinned corridors are handled separately.

import { EDGE_CORRIDORS } from './canonicalRates.ts';

type Vehicle = 'sedan' | 'suv' | 'crysta' | 'tempo';

const ONEWAY_PER_KM: Record<Vehicle, number> = { sedan: 15, suv: 22, crysta: 21, tempo: 24 };
const ROUND_PER_KM: Record<Vehicle, number> = { sedan: 14, suv: 18, crysta: 21, tempo: 24 };
const AIRPORT_MIN: Record<Vehicle, number> = { sedan: 800, suv: 1500, crysta: 1500, tempo: 3500 };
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

export function computeFloor(service: string, vehicle: string, km: number): number {
  const v = vehicleOf(vehicle);
  const s = (service || '').toLowerCase();
  if (s === 'halfday') return LOCAL_MIN[v];
  if (s === 'airport_transfer') return AIRPORT_MIN[v];
  if (s === 'outstation_roundtrip' || s === 'fullday') return Math.round(km * 2 * ROUND_PER_KM[v]);
  // one-way: per-km on measured distance, never below the 130 km minimum billable for cars
  const billable = v === 'tempo' ? km * 2 : Math.max(km, 130);
  return Math.round(billable * ONEWAY_PER_KM[v]);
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

export interface FloorResult { ok: boolean; floor: number | null; reason?: string }

/** Returns ok=false when the stored fare is below what our tariff allows. */
export async function checkFareFloor(booking: {
  service_type: string | null;
  vehicle_type?: string | null;
  pickup_locations: unknown;
  dropoff_locations: unknown;
  total_fare: number;
}): Promise<FloorResult> {
  const service = (booking.service_type || '').toLowerCase();
  const v = vehicleOf(booking.vehicle_type || '');
  const total = Number(booking.total_fare) || 0;

  if (service === 'halfday' || service === 'fullday' && !placeText(booking.dropoff_locations)) {
    const floor = LOCAL_MIN[v];
    return { ok: total >= floor, floor };
  }

  const from = placeText(booking.pickup_locations);
  const to = placeText(booking.dropoff_locations, true);
  const km = (await roadDistanceKm(from, to))
    ?? coordinateDistanceKm(booking.pickup_locations, booking.dropoff_locations);
  if (km == null) return { ok: false, floor: null, reason: 'distance_unavailable' };

  const floor = computeFloor(service, v, km);
  return { ok: total >= floor || matchesPinnedFare(v, km, total, from, to), floor };
}
