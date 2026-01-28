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

// Airport Transfer pricing slabs (Updated Jan 2026)
const AIRPORT_TRANSFER_PRICING = {
  sedan: [
    { maxKm: 10, price: 600 },
    { maxKm: 15, price: 700 },
    { maxKm: 20, price: 800 },
    { maxKm: 25, price: 950 },
    { maxKm: 30, price: 1200 },
    { maxKm: 35, price: 1400 },
    { maxKm: 40, price: 1400 },
    { maxKm: 45, price: 1600 },
    { maxKm: 50, price: 1600 },
    { maxKm: 60, price: 1800 },
    { maxKm: 120, price: 2220 },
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
    { maxKm: 120, price: 4850 },
  ],
  maxi_cab: [
    { maxKm: 35, price: 3500 },
    { maxKm: 40, price: 4000 },
    { maxKm: 45, price: 4500 },
    { maxKm: 50, price: 5000 },
    { maxKm: 60, price: 5500 },
    { maxKm: 120, price: 7700 },
  ],
};

// Outstation One-Way pricing: Base 130km + Driver Bata + Extra per km
// Sedan: Base 130*14 + 400 = 2220, Extra @₹14/km
// SUV: Base 130*20 + 500 = 3100, Extra @₹20/km  
// Maxi Cab: Base 250*24 + 1000 = 7000, Extra @₹24/km (min 250km)
const OUTSTATION_ONEWAY_PRICING = {
  sedan: { baseKm: 130, basePrice: 2220, extraPerKm: 14, driverBata: 400 },
  suv: { baseKm: 130, basePrice: 3100, extraPerKm: 20, driverBata: 500 },
  maxi_cab: { baseKm: 250, basePrice: 7000, extraPerKm: 24, driverBata: 1000 },
};

// Outstation Round Trip pricing (per day): Base 250km/day + Driver Bata + Extra per km
// Sedan: Base 250*13 + 400 = 3650, Extra @₹13/km
// SUV: Base 250*17 + 600 = 4850, Extra @₹17/km
// Maxi Cab: Base 250*24 + 1000 = 7000, Extra @₹24/km
const OUTSTATION_ROUNDTRIP_PRICING = {
  sedan: { baseKmPerDay: 250, basePricePerDay: 3650, extraPerKm: 13, driverBataPerDay: 400 },
  suv: { baseKmPerDay: 250, basePricePerDay: 4850, extraPerKm: 17, driverBataPerDay: 600 },
  maxi_cab: { baseKmPerDay: 250, basePricePerDay: 7000, extraPerKm: 24, driverBataPerDay: 1000 },
};

// Local Rental Package pricing (fixed packages)
const LOCAL_PACKAGE_PRICING: Record<string, Record<string, { hours: number; km: number; price: number }>> = {
  "4hr-40km": { sedan: { hours: 4, km: 40, price: 1300 }, suv: { hours: 4, km: 40, price: 2000 }, maxi_cab: { hours: 4, km: 40, price: 3500 } },
  "5hr-50km": { sedan: { hours: 5, km: 50, price: 1550 }, suv: { hours: 5, km: 50, price: 2700 }, maxi_cab: { hours: 5, km: 50, price: 3500 } },
  "6hr-60km": { sedan: { hours: 6, km: 60, price: 1800 }, suv: { hours: 6, km: 60, price: 2700 }, maxi_cab: { hours: 6, km: 60, price: 4000 } },
  "7hr-70km": { sedan: { hours: 7, km: 70, price: 2050 }, suv: { hours: 7, km: 70, price: 3400 }, maxi_cab: { hours: 7, km: 70, price: 4500 } },
  "8hr-80km": { sedan: { hours: 8, km: 80, price: 2300 }, suv: { hours: 8, km: 80, price: 3400 }, maxi_cab: { hours: 8, km: 80, price: 5000 } },
  "9hr-90km": { sedan: { hours: 9, km: 90, price: 2550 }, suv: { hours: 9, km: 90, price: 3800 }, maxi_cab: { hours: 9, km: 90, price: 5500 } },
  "10hr-100km": { sedan: { hours: 10, km: 100, price: 2800 }, suv: { hours: 10, km: 100, price: 3800 }, maxi_cab: { hours: 10, km: 100, price: 6000 } },
  "11hr-110km": { sedan: { hours: 11, km: 110, price: 3050 }, suv: { hours: 11, km: 110, price: 4150 }, maxi_cab: { hours: 11, km: 110, price: 6500 } },
  "12hr-120km": { sedan: { hours: 12, km: 120, price: 3300 }, suv: { hours: 12, km: 120, price: 4700 }, maxi_cab: { hours: 12, km: 120, price: 7000 } },
};

// Vehicle models for display
export const VEHICLE_MODELS = {
  sedan: [
    "Maruti - Swift Dzire/Ciaz/Fronx",
    "Toyota - Etios/Yaris/Taisor/Glanza",
    "Hyundai - Aura/Xcent/Verna",
    "Honda - Amaze/City",
    "Tata - Zest/Indigo"
  ],
  suv: [
    "Toyota - Innova/Crysta/Hyrider/Hycross",
    "Mahindra - Xylo/Marazzo/XUV300"
  ],
  maxi_cab: [
    "Force - Tempo Traveller/Urbania"
  ]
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
    vehicleType: 'sedan' | 'suv' | 'maxi_cab',
    days: number = 1
  ): number => {
    const pricing = OUTSTATION_ROUNDTRIP_PRICING[vehicleType];
    const baseKm = pricing.baseKmPerDay * days;
    const basePrice = pricing.basePricePerDay * days;
    
    if (distanceKm <= baseKm) {
      return basePrice;
    }
    const extraKm = distanceKm - baseKm;
    return basePrice + (extraKm * pricing.extraPerKm);
  };

  const calculateLocalPackagePrice = (
    packageKey: string,
    vehicleType: 'sedan' | 'suv' | 'maxi_cab'
  ): number => {
    const packagePricing = LOCAL_PACKAGE_PRICING[packageKey];
    if (packagePricing && packagePricing[vehicleType]) {
      return packagePricing[vehicleType].price;
    }
    // Default to 6hr-60km if package not found
    return LOCAL_PACKAGE_PRICING["6hr-60km"][vehicleType].price;
  };

  const calculatePrice = (
    distanceKm: number,
    vehicleType: 'sedan' | 'suv' | 'maxi_cab',
    serviceType: string,
    isNightTime: boolean = false,
    pickupDate?: string,
    packageKey?: string,
    days?: number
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
      case 'outstation_roundtrip':
      case 'fullday':
        baseFare = calculateRoundTripPrice(distanceKm, vehicleType, days || 1);
        break;
      case 'local_cab':
      case 'local-cab':
        baseFare = calculateLocalPackagePrice(packageKey || '6hr-60km', vehicleType);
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
    VEHICLE_MODELS,
    LOCAL_PACKAGE_PRICING,
  };
}
