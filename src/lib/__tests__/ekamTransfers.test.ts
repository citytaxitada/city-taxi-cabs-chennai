import { describe, it, expect } from 'vitest';
import { whatsappFareReply, whatsappAirportReply } from '../../../supabase/functions/_shared/canonicalRates';
import { EKAM_FARES, ekamTransferFare, renderEkamHubHtml } from '@/data/ekamFacts';
import { EKAM_FARES as edgeFares, ekamTransferFare as edgeFare } from '../../../supabase/functions/_shared/ekam';
import { checkFareFloor } from '../../../supabase/functions/_shared/fareFloor';
import { pinnedFareFor } from '@/lib/pinnedFare';
import { isAllInclusiveTrip } from '@/data/inclusionCopy';
import { isAllInclusiveTrip as edgeInclusive } from '../../../supabase/functions/_shared/inclusion';
import { resolveAgentFact, fareSummary } from '@/data/canonicalFacts';
import { needsRoundTripSwitch, VEHICLE_CATALOGUE } from '@/data/vehicleCatalogue';

const origins = ['Chennai International Airport', 'Tirupati Airport', 'Nemam, Poonamallee'];
describe('owner Ekam transfer rules', () => {
  it('WhatsApp fare and airport replies keep confirmed prices within one message', () => {
    for (const reply of [whatsappFareReply(), whatsappAirportReply()]) {
      expect(reply.length).toBeLessThanOrEqual(4096);
      expect(reply).toContain('₹4,500'); expect(reply).toContain('₹7,000'); expect(reply).toContain('₹15,000');
    }
  });
  it('Sullurupeta prices and payment validation agree in both directions', async () => {
    for (const [vehicle, fare] of [['sedan', 3200], ['suv', 4500], ['crysta', 6000]] as const) {
      for (const [from, to] of [['Chennai', 'Sullurupeta'], ['Sullurupeta', 'Chennai Airport']]) {
        expect(pinnedFareFor(from, to, vehicle, 'outstation_oneway')?.total).toBe(fare);
        expect(isAllInclusiveTrip(from, to, 'outstation_oneway', vehicle)).toBe(true);
        expect(edgeInclusive(from, to, 'outstation_oneway', vehicle)).toBe(true);
        const booking = { pickup_locations: from, dropoff_locations: to, vehicle_type: vehicle, service_type: 'outstation_oneway', total_fare: fare };
        expect((await checkFareFloor(booking)).ok).toBe(true);
        expect((await checkFareFloor({ ...booking, total_fare: fare - 1 })).ok).toBe(false);
        expect((await checkFareFloor({ ...booking, total_fare: fare + 1 })).ok).toBe(false);
      }
    }
  });
  it('keeps server and browser values identical', () => expect(edgeFares).toEqual(EKAM_FARES));
  for (const origin of origins) for (const campus of ['Ekam Campus 1', 'Ekam Campus 2', 'Ekam Campus 3', 'Ekam Campus 4', 'Ekam Campus 5', 'Oneness headquarters', 'Ekam Sattva Campus']) {
    it(`${origin} ↔ ${campus} uses each exact one-way fare`, async () => {
      for (const [vehicle, fare] of [['sedan', 4500], ['suv', 7000], ['maxi_cab', 15000]] as const) {
        for (const [from, to] of [[origin, campus], [campus, origin]]) {
          expect(pinnedFareFor(from, to, vehicle, 'outstation_oneway')).toMatchObject({ total: fare, allInclusive: true });
          expect(edgeFare(from, to, vehicle, 'airport_transfer')).toMatchObject({ total: fare });
          expect(isAllInclusiveTrip(from, to, 'outstation_oneway', vehicle)).toBe(true);
          expect(edgeInclusive(from, to, 'outstation_oneway', vehicle)).toBe(true);
          const booking = { pickup_locations: from, dropoff_locations: to, service_type: 'outstation_oneway', vehicle_type: vehicle, total_fare: fare };
          expect((await checkFareFloor(booking)).ok).toBe(true);
          expect((await checkFareFloor({ ...booking, total_fare: fare - 1 })).ok).toBe(false);
          expect((await checkFareFloor({ ...booking, total_fare: fare + 1 })).ok).toBe(false);
        }
      }
    });
  }
  it('does not invent Crysta, round-trip or unsupported origin fares', () => {
    expect(ekamTransferFare('Chennai Airport', 'Ekam', 'crysta')).toBeNull();
    expect(ekamTransferFare('Chennai Airport', 'Ekam', 'sedan', 'outstation_roundtrip')).toBeNull();
    expect(ekamTransferFare('Tirupati city', 'Ekam', 'sedan')).toBeNull();
    expect(ekamTransferFare('Poonamallee', 'Ekam', 'sedan')).toBeNull();
    expect(ekamTransferFare('Chennai Airport', 'Sri City', 'sedan')).toBeNull();
    expect(isAllInclusiveTrip('Chennai Airport', 'Ekam', 'outstation_roundtrip', 'sedan')).toBe(false);
  });
  it('unlocks Tempo only for the approved fixed transfer', () => {
    const tempo = VEHICLE_CATALOGUE.find(v => v.vehicle_type === 'maxi_cab')!;
    expect(needsRoundTripSwitch(tempo, 'outstation_oneway')).toBe(true);
    expect(needsRoundTripSwitch(tempo, 'outstation_oneway', !!ekamTransferFare('Nemam', 'Ekam', tempo.vehicle_type))).toBe(false);
  });
  it('MCP preserves origin and quotes no invented distance or Crysta fare', () => {
    for (const origin of origins) {
      const fact = resolveAgentFact(`${origin} to Ekam Campus 2`)!;
      expect(fact.distanceKm).toBe(0);
      const fares = fareSummary(fact);
      expect(fares.sedan.amount).toBe(4500); expect(fares.suv.amount).toBe(7000); expect(fares.tempo.amount).toBe(15000);
      expect(fares.crysta.amount).toBeNull();
    }
    expect(resolveAgentFact('Tirupati city to Ekam')).toBeUndefined();
  });
  it('keeps published HTML source-qualified and free of unsupported savings', () => {
    expect(renderEkamHubHtml()).toContain('different campus numbers');
    expect(renderEkamHubHtml()).toContain('/airport-transfers');
    expect(renderEkamHubHtml()).not.toMatch(/50%|double the fare|overpriced|13\.61793|2 h 15 min/);
  });
});
