// Server-side fare authority for online payments.
// The browser-submitted total_fare is never trusted: before a Razorpay order is
// created we re-measure the road distance with Google and compute the lowest
// fare our published tariff could produce for that trip. Rates mirror
// src/lib/pricing.ts (sedan ₹15/₹14, SUV ₹22/₹18, Crysta ₹21, Tempo ₹24; airport
// minimum ₹800). Owner-pinned corridor fares can sit below the per-km formula
// (e.g. Gummidipoondi ₹1,800), so a tolerance factor is applied to the floor.

type Vehicle = 'sedan' | 'suv' | 'crysta' | 'tempo';

const ONEWAY_PER_KM: Record<Vehicle, number> = { sedan: 15, suv: 22, crysta: 21, tempo: 24 };
const ROUND_PER_KM: Record<Vehicle, number> = { sedan: 14, suv: 18, crysta: 21, tempo: 24 };
const AIRPORT_MIN: Record<Vehicle, number> = { sedan: 800, suv: 1500, crysta: 1500, tempo: 3500 };
const LOCAL_MIN: Record<Vehicle, number> = { sedan: 1300, suv: 2000, crysta: 2000, tempo: 3500 };
export const FLOOR_TOLERANCE = 0.6;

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
  const key = Deno.env.get('GOOGLE_MAPS_API_KEY');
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
    return { ok: total >= floor * FLOOR_TOLERANCE, floor };
  }

  const km = await roadDistanceKm(placeText(booking.pickup_locations), placeText(booking.dropoff_locations, true));
  if (km == null) return { ok: false, floor: null, reason: 'distance_unavailable' };

  let floor: number;
  if (service === 'airport_transfer') {
    floor = Math.max(AIRPORT_MIN[v], km <= 15 ? AIRPORT_MIN[v] : 0);
  } else if (service === 'outstation_roundtrip' || service === 'fullday') {
    floor = Math.round(km * 2 * ROUND_PER_KM[v]);
  } else {
    // one-way: per-km on measured distance, never below the 130 km minimum billable for cars
    const billable = v === 'tempo' ? km * 2 : Math.max(km, 130);
    floor = Math.round(billable * ONEWAY_PER_KM[v]);
  }
  return { ok: total >= floor * FLOOR_TOLERANCE, floor };
}
