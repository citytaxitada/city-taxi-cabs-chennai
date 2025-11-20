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

  const calculatePrice = (
    distanceKm: number,
    vehicleType: 'sedan' | 'suv' | 'maxi_cab',
    isNightTime: boolean = false,
    pickupDate?: string
  ): number => {
    // Get base rate per km for vehicle type
    const baseRates = {
      sedan: 10,
      suv: 12,
      maxi_cab: 15,
    };

    let baseFare = distanceKm * baseRates[vehicleType];

    // Apply night surcharge (20% default)
    if (isNightTime) {
      baseFare *= 1.2;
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

  return {
    pricingRules,
    surcharges,
    seasonalPricing,
    loading,
    calculatePrice,
    getSurchargeByName,
    calculateSurcharge,
    refreshPricing: fetchPricingData,
  };
}
