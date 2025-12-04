import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface PricingRule {
  id: string;
  route_name: string;
  base_distance_km: number;
  sedan_rate: number;
  suv_rate: number;
  maxi_cab_rate: number;
  night_surcharge_percent: number;
}

interface Surcharge {
  id: string;
  name: string;
  charge_type: string;
  amount: number;
  description: string | null;
}

interface SeasonalPricing {
  id: string;
  name: string;
  multiplier: number;
  start_date: string;
  end_date: string;
}

// Airport Transfer pricing slabs
const AIRPORT_TRANSFER_PRICING = {
  sedan: [
    { maxKm: 10, price: 600 },
    { maxKm: 15, price: 700 },
    { maxKm: 20, price: 800 },
    { maxKm: 25, price: 950 },
    { maxKm: 30, price: 1200 },
    { maxKm: 40, price: 1400 },
    { maxKm: 50, price: 1600 },
    { maxKm: 60, price: 1800 },
  ],
  suv: [
    { maxKm: 10, price: 900 },
    { maxKm: 15, price: 1000 },
    { maxKm: 20, price: 1200 },
    { maxKm: 25, price: 1400 },
    { maxKm: 30, price: 1700 },
    { maxKm: 35, price: 1800 },
    { maxKm: 40, price: 2000 },
    { maxKm: 45, price: 2200 },
    { maxKm: 50, price: 2400 },
    { maxKm: 60, price: 2700 },
  ],
  maxi_cab: [
    { maxKm: 35, price: 2500 },
    { maxKm: 50, price: 3200 },
    { maxKm: 75, price: 4300 },
    { maxKm: 90, price: 4300 },
  ],
};

// Outstation One-Way pricing
const OUTSTATION_ONEWAY_PRICING = {
  sedan: { baseKm: 130, basePrice: 2220, extraPerKm: 14 },
  suv: { baseKm: 130, basePrice: 3220, extraPerKm: 20 },
  maxi_cab: { baseKm: 130, basePrice: 7600, extraPerKm: 20 },
};

// Outstation Round Trip pricing (assuming fullday is similar)
const OUTSTATION_ROUNDTRIP_PRICING = {
  sedan: { baseKm: 250, basePrice: 3700, extraPerKm: 13 },
  suv: { baseKm: 250, basePrice: 5100, extraPerKm: 17 },
  maxi_cab: { baseKm: 240, basePrice: 7600, extraPerKm: 20 },
};

// Half/Full Day pricing
const LOCAL_PACKAGE_PRICING = {
  halfday: {
    sedan: { hours: 6, km: 60, price: 1800 },
    suv: { hours: 6, km: 60, price: 1800 },
    maxi_cab: { hours: 4, km: 40, price: 2500 },
  },
  fullday: {
    sedan: { hours: 12, km: 120, price: 3300 },
    suv: { hours: 12, km: 120, price: 3300 },
    maxi_cab: { hours: 9, km: 90, price: 3300 },
  },
};

export function usePricingEngine() {
  const [pricingRules, setPricingRules] = useState<PricingRule[]>([]);
  const [surcharges, setSurcharges] = useState<Surcharge[]>([]);
  const [seasonalPricing, setSeasonalPricing] = useState<SeasonalPricing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPricingData();
  }, []);

  const fetchPricingData = async () => {
    try {
      const [rulesRes, surchargesRes, seasonalRes] = await Promise.all([
        supabase.from('pricing_rules').select('*').eq('is_active', true),
        supabase.from('surcharges').select('*').eq('is_active', true),
        supabase.from('seasonal_pricing').select('*').eq('is_active', true),
      ]);

      if (rulesRes.data) setPricingRules(rulesRes.data);
      if (surchargesRes.data) setSurcharges(surchargesRes.data);
      if (seasonalRes.data) setSeasonalPricing(seasonalRes.data);
    } catch (error) {
      console.error('Error fetching pricing data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateAirportTransferPrice = (
    distanceKm: number,
    vehicleType: 'sedan' | 'suv' | 'maxi_cab'
  ): number => {
    const slabs = AIRPORT_TRANSFER_PRICING[vehicleType];
    for (const slab of slabs) {
      if (distanceKm <= slab.maxKm) {
        return slab.price;
      }
    }
    // If distance exceeds all slabs, return the highest slab price
    return slabs[slabs.length - 1].price;
  };

  const calculateOutstationOnewayPrice = (
    distanceKm: number,
    vehicleType: 'sedan' | 'suv' | 'maxi_cab'
  ): number => {
    const pricing = OUTSTATION_ONEWAY_PRICING[vehicleType];
    if (distanceKm <= pricing.baseKm) {
      return pricing.basePrice;
    }
    const extraKm = distanceKm - pricing.baseKm;
    return pricing.basePrice + (extraKm * pricing.extraPerKm);
  };

  const calculateRoundTripPrice = (
    distanceKm: number,
    vehicleType: 'sedan' | 'suv' | 'maxi_cab'
  ): number => {
    const pricing = OUTSTATION_ROUNDTRIP_PRICING[vehicleType];
    if (distanceKm <= pricing.baseKm) {
      return pricing.basePrice;
    }
    const extraKm = distanceKm - pricing.baseKm;
    return pricing.basePrice + (extraKm * pricing.extraPerKm);
  };

  const calculateLocalPackagePrice = (
    packageType: 'halfday' | 'fullday',
    vehicleType: 'sedan' | 'suv' | 'maxi_cab'
  ): number => {
    return LOCAL_PACKAGE_PRICING[packageType][vehicleType].price;
  };

  const calculatePrice = (
    distanceKm: number,
    vehicleType: 'sedan' | 'suv' | 'maxi_cab',
    serviceType: string,
    isNightTime: boolean = false,
    pickupDate?: string
  ): number => {
    let baseFare = 0;

    // Calculate based on service type
    switch (serviceType) {
      case 'airport_transfer':
        baseFare = calculateAirportTransferPrice(distanceKm, vehicleType);
        break;
      case 'outstation_oneway':
        baseFare = calculateOutstationOnewayPrice(distanceKm, vehicleType);
        break;
      case 'fullday':
        baseFare = calculateRoundTripPrice(distanceKm, vehicleType);
        break;
      case 'halfday':
        baseFare = calculateLocalPackagePrice('halfday', vehicleType);
        break;
      default:
        // Fallback to outstation one-way pricing
        baseFare = calculateOutstationOnewayPrice(distanceKm, vehicleType);
    }

    // Apply night surcharge (10% default)
    if (isNightTime) {
      baseFare *= 1.1;
    }

    // Apply seasonal multiplier if applicable
    if (pickupDate) {
      const activeSeasonalPricing = seasonalPricing.find(sp => {
        const date = new Date(pickupDate);
        const start = new Date(sp.start_date);
        const end = new Date(sp.end_date);
        return date >= start && date <= end;
      });

      if (activeSeasonalPricing) {
        baseFare *= activeSeasonalPricing.multiplier;
      }
    }

    return Math.round(baseFare);
  };

  const getSurchargeByName = (name: string): Surcharge | undefined => {
    return surcharges.find(s => s.name === name);
  };

  const calculateSurcharge = (surchargeName: string, quantity: number = 1): number => {
    const surcharge = getSurchargeByName(surchargeName);
    if (!surcharge) return 0;

    return surcharge.amount * quantity;
  };

  // Export pricing constants for use in QuotationModal
  const getPricingConstants = () => ({
    airportTransfer: AIRPORT_TRANSFER_PRICING,
    outstationOneway: OUTSTATION_ONEWAY_PRICING,
    outstationRoundtrip: OUTSTATION_ROUNDTRIP_PRICING,
    localPackage: LOCAL_PACKAGE_PRICING,
  });

  return {
    pricingRules,
    surcharges,
    seasonalPricing,
    loading,
    calculatePrice,
    calculateAirportTransferPrice,
    calculateOutstationOnewayPrice,
    calculateRoundTripPrice,
    calculateLocalPackagePrice,
    getSurchargeByName,
    calculateSurcharge,
    getPricingConstants,
    refreshPricing: fetchPricingData,
  };
}
