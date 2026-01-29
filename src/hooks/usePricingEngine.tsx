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

interface AirportSlab {
  id: string;
  vehicle_type: string;
  max_km: number;
  price: number;
  is_active: boolean;
}

interface OutstationPrice {
  id: string;
  trip_type: string;
  vehicle_type: string;
  base_km: number;
  base_price: number;
  extra_per_km: number;
  driver_bata: number;
  is_active: boolean;
}

interface LocalPackage {
  id: string;
  package_key: string;
  hours: number;
  km_limit: number;
  sedan_price: number;
  suv_price: number;
  maxi_cab_price: number;
  is_active: boolean;
  sort_order: number;
}

// Fallback Airport Transfer pricing slabs
const FALLBACK_AIRPORT_TRANSFER_PRICING = {
  sedan: [
    { maxKm: 10, price: 600 }, { maxKm: 15, price: 700 }, { maxKm: 20, price: 800 },
    { maxKm: 25, price: 850 }, { maxKm: 30, price: 900 }, { maxKm: 35, price: 950 },
    { maxKm: 40, price: 1000 }, { maxKm: 45, price: 1050 }, { maxKm: 50, price: 1100 },
    { maxKm: 55, price: 1200 }, { maxKm: 60, price: 1300 }, { maxKm: 120, price: 2220 },
  ],
  suv: [
    { maxKm: 10, price: 900 }, { maxKm: 15, price: 1000 }, { maxKm: 20, price: 1200 },
    { maxKm: 25, price: 1400 }, { maxKm: 30, price: 1600 }, { maxKm: 35, price: 1800 },
    { maxKm: 40, price: 2000 }, { maxKm: 45, price: 2200 }, { maxKm: 50, price: 2400 },
    { maxKm: 60, price: 2800 }, { maxKm: 120, price: 4850 },
  ],
  maxi_cab: [
    { maxKm: 35, price: 3500 }, { maxKm: 40, price: 4000 }, { maxKm: 45, price: 4500 },
    { maxKm: 50, price: 5000 }, { maxKm: 60, price: 5500 }, { maxKm: 120, price: 7700 },
  ],
};

// Fallback Outstation pricing
const FALLBACK_OUTSTATION_ONEWAY = {
  sedan: { baseKm: 130, basePrice: 2220, extraPerKm: 14, driverBata: 400 },
  suv: { baseKm: 130, basePrice: 3100, extraPerKm: 20, driverBata: 500 },
  maxi_cab: { baseKm: 250, basePrice: 7000, extraPerKm: 24, driverBata: 1000 },
};

const FALLBACK_OUTSTATION_ROUNDTRIP = {
  sedan: { baseKmPerDay: 250, basePricePerDay: 3650, extraPerKm: 13, driverBataPerDay: 400 },
  suv: { baseKmPerDay: 250, basePricePerDay: 4850, extraPerKm: 17, driverBataPerDay: 600 },
  maxi_cab: { baseKmPerDay: 250, basePricePerDay: 7000, extraPerKm: 24, driverBataPerDay: 1000 },
};

// Fallback Local Package pricing
const FALLBACK_LOCAL_PACKAGES: Record<string, Record<string, { hours: number; km: number; price: number }>> = {
  "4hr-40km": { sedan: { hours: 4, km: 40, price: 1300 }, suv: { hours: 4, km: 40, price: 2000 }, maxi_cab: { hours: 4, km: 40, price: 3500 } },
  "5hr-50km": { sedan: { hours: 5, km: 50, price: 1550 }, suv: { hours: 5, km: 50, price: 2700 }, maxi_cab: { hours: 5, km: 50, price: 3500 } },
  "6hr-60km": { sedan: { hours: 6, km: 60, price: 1800 }, suv: { hours: 6, km: 60, price: 2900 }, maxi_cab: { hours: 6, km: 60, price: 4000 } },
  "7hr-70km": { sedan: { hours: 7, km: 70, price: 2050 }, suv: { hours: 7, km: 70, price: 3100 }, maxi_cab: { hours: 7, km: 70, price: 4500 } },
  "8hr-80km": { sedan: { hours: 8, km: 80, price: 2300 }, suv: { hours: 8, km: 80, price: 3400 }, maxi_cab: { hours: 8, km: 80, price: 5000 } },
  "9hr-90km": { sedan: { hours: 9, km: 90, price: 2550 }, suv: { hours: 9, km: 90, price: 3700 }, maxi_cab: { hours: 9, km: 90, price: 5500 } },
  "10hr-100km": { sedan: { hours: 10, km: 100, price: 2800 }, suv: { hours: 10, km: 100, price: 4000 }, maxi_cab: { hours: 10, km: 100, price: 6000 } },
  "11hr-110km": { sedan: { hours: 11, km: 110, price: 3050 }, suv: { hours: 11, km: 110, price: 4350 }, maxi_cab: { hours: 11, km: 110, price: 6500 } },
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
  const [airportSlabs, setAirportSlabs] = useState<AirportSlab[]>([]);
  const [outstationPricing, setOutstationPricing] = useState<OutstationPrice[]>([]);
  const [localPackages, setLocalPackages] = useState<LocalPackage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPricingData();
  }, []);

  const fetchPricingData = async () => {
    try {
      const [rulesRes, surchargesRes, seasonalRes, airportRes, outstationRes, localRes] = await Promise.all([
        supabase.from('pricing_rules').select('*').eq('is_active', true),
        supabase.from('surcharges').select('*').eq('is_active', true),
        supabase.from('seasonal_pricing').select('*').eq('is_active', true),
        supabase.from('airport_transfer_slabs').select('*').eq('is_active', true).order('max_km'),
        supabase.from('outstation_pricing').select('*').eq('is_active', true),
        supabase.from('local_rental_packages').select('*').eq('is_active', true).order('sort_order'),
      ]);

      if (rulesRes.data) setPricingRules(rulesRes.data);
      if (surchargesRes.data) setSurcharges(surchargesRes.data);
      if (seasonalRes.data) setSeasonalPricing(seasonalRes.data);
      if (airportRes.data) setAirportSlabs(airportRes.data);
      if (outstationRes.data) setOutstationPricing(outstationRes.data);
      if (localRes.data) setLocalPackages(localRes.data);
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
    // Try database slabs first
    const dbSlabs = airportSlabs
      .filter(s => s.vehicle_type === vehicleType)
      .sort((a, b) => a.max_km - b.max_km);
    
    if (dbSlabs.length > 0) {
      for (const slab of dbSlabs) {
        if (distanceKm <= slab.max_km) {
          return slab.price;
        }
      }
      return dbSlabs[dbSlabs.length - 1].price;
    }

    // Fallback to hardcoded values
    const slabs = FALLBACK_AIRPORT_TRANSFER_PRICING[vehicleType];
    for (const slab of slabs) {
      if (distanceKm <= slab.maxKm) {
        return slab.price;
      }
    }
    return slabs[slabs.length - 1].price;
  };

  const calculateOutstationOnewayPrice = (
    distanceKm: number,
    vehicleType: 'sedan' | 'suv' | 'maxi_cab'
  ): number => {
    // Try database pricing first
    const dbPricing = outstationPricing.find(
      p => p.trip_type === 'one_way' && p.vehicle_type === vehicleType
    );
    
    if (dbPricing) {
      if (distanceKm <= dbPricing.base_km) {
        return dbPricing.base_price;
      }
      const extraKm = distanceKm - dbPricing.base_km;
      return dbPricing.base_price + (extraKm * dbPricing.extra_per_km);
    }

    // Fallback
    const pricing = FALLBACK_OUTSTATION_ONEWAY[vehicleType];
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
    // Try database pricing first
    const dbPricing = outstationPricing.find(
      p => p.trip_type === 'round_trip' && p.vehicle_type === vehicleType
    );
    
    if (dbPricing) {
      const baseKm = dbPricing.base_km * days;
      const basePrice = dbPricing.base_price * days;
      
      if (distanceKm <= baseKm) {
        return basePrice;
      }
      const extraKm = distanceKm - baseKm;
      return basePrice + (extraKm * dbPricing.extra_per_km);
    }

    // Fallback
    const pricing = FALLBACK_OUTSTATION_ROUNDTRIP[vehicleType];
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
    // Try database packages first
    const dbPackage = localPackages.find(p => p.package_key === packageKey);
    
    if (dbPackage) {
      switch (vehicleType) {
        case 'sedan': return dbPackage.sedan_price;
        case 'suv': return dbPackage.suv_price;
        case 'maxi_cab': return dbPackage.maxi_cab_price;
      }
    }

    // Fallback
    const packagePricing = FALLBACK_LOCAL_PACKAGES[packageKey];
    if (packagePricing && packagePricing[vehicleType]) {
      return packagePricing[vehicleType].price;
    }
    return FALLBACK_LOCAL_PACKAGES["6hr-60km"][vehicleType].price;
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

  // Build dynamic local package pricing from database
  const getLocalPackagePricing = () => {
    if (localPackages.length > 0) {
      const result: Record<string, Record<string, { hours: number; km: number; price: number }>> = {};
      localPackages.forEach(pkg => {
        result[pkg.package_key] = {
          sedan: { hours: pkg.hours, km: pkg.km_limit, price: pkg.sedan_price },
          suv: { hours: pkg.hours, km: pkg.km_limit, price: pkg.suv_price },
          maxi_cab: { hours: pkg.hours, km: pkg.km_limit, price: pkg.maxi_cab_price },
        };
      });
      return result;
    }
    return FALLBACK_LOCAL_PACKAGES;
  };

  const getPricingConstants = () => ({
    airportTransfer: FALLBACK_AIRPORT_TRANSFER_PRICING,
    outstationOneway: FALLBACK_OUTSTATION_ONEWAY,
    outstationRoundtrip: FALLBACK_OUTSTATION_ROUNDTRIP,
    localPackage: getLocalPackagePricing(),
  });

  return {
    pricingRules,
    surcharges,
    seasonalPricing,
    airportSlabs,
    outstationPricing,
    localPackages,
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
    LOCAL_PACKAGE_PRICING: getLocalPackagePricing(),
  };
}
