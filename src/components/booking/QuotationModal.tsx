import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, X, ChevronDown, ChevronUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Skeleton } from "@/components/ui/skeleton";
import sedanImage from "@/assets/sedan-hyundai-aura.webp";
import suvImage from "@/assets/suv-crysta-white.webp";
import maxiCabImage from "@/assets/maxicab-tempo-traveller.webp";

interface Vehicle {
  id: string;
  name: string;
  vehicle_type: string;
  pax: number;
  rate_per_km: number;
  description: string;
}

interface QuotationModalProps {
  open: boolean;
  onClose: () => void;
  onSelectVehicle: (vehicle: Vehicle, quotedPrice: number) => void;
  distance: number;
  serviceType: string;
  adults: number;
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

// Outstation Round Trip pricing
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

export const QuotationModal = ({ open, onClose, onSelectVehicle, distance, serviceType, adults }: QuotationModalProps) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedInclusions, setExpandedInclusions] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      fetchVehicles();
    }
  }, [open]);

  const fetchVehicles = async () => {
    setLoading(true);
    // Fetch ALL vehicles regardless of passenger count to always show Sedan, SUV, Maxi Cab
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .order('pax', { ascending: true });
    
    if (error) {
      console.error('Error fetching vehicles:', error);
    } else {
      setVehicles(data || []);
    }
    setLoading(false);
  };

  // Check if passenger count exceeds vehicle capacity
  const exceedsCapacity = (vehiclePax: number) => adults > vehiclePax;

  const calculateAirportTransferPrice = (vehicleType: string, distanceKm: number): number => {
    const slabs = AIRPORT_TRANSFER_PRICING[vehicleType as keyof typeof AIRPORT_TRANSFER_PRICING];
    if (!slabs) return 800;
    
    for (const slab of slabs) {
      if (distanceKm <= slab.maxKm) {
        return slab.price;
      }
    }
    return slabs[slabs.length - 1].price;
  };

  const calculateOutstationOnewayPrice = (vehicleType: string, distanceKm: number): number => {
    const pricing = OUTSTATION_ONEWAY_PRICING[vehicleType as keyof typeof OUTSTATION_ONEWAY_PRICING];
    if (!pricing) return 2220;
    
    if (distanceKm <= pricing.baseKm) {
      return pricing.basePrice;
    }
    const extraKm = distanceKm - pricing.baseKm;
    return pricing.basePrice + (extraKm * pricing.extraPerKm);
  };

  const calculateRoundTripPrice = (vehicleType: string, distanceKm: number): number => {
    const pricing = OUTSTATION_ROUNDTRIP_PRICING[vehicleType as keyof typeof OUTSTATION_ROUNDTRIP_PRICING];
    if (!pricing) return 3700;
    
    if (distanceKm <= pricing.baseKm) {
      return pricing.basePrice;
    }
    const extraKm = distanceKm - pricing.baseKm;
    return pricing.basePrice + (extraKm * pricing.extraPerKm);
  };

  const calculateLocalPackagePrice = (vehicleType: string, packageType: 'halfday' | 'fullday'): number => {
    const pricing = LOCAL_PACKAGE_PRICING[packageType][vehicleType as keyof typeof LOCAL_PACKAGE_PRICING.halfday];
    return pricing?.price || 1800;
  };

  const calculatePrice = (ratePerKm: number, vehicleType: string): number => {
    // Service type mapping
    const normalizedType = serviceType.toLowerCase().replace(/-/g, '_');
    
    if (normalizedType === "airport_transfer" || normalizedType === "airport-transfer") {
      return calculateAirportTransferPrice(vehicleType, distance);
    }
    
    if (normalizedType === "outstation_oneway" || normalizedType === "outstation-oneway") {
      return calculateOutstationOnewayPrice(vehicleType, distance);
    }
    
    if (normalizedType === "outstation_roundtrip" || normalizedType === "outstation-roundtrip" || normalizedType === "fullday") {
      return calculateRoundTripPrice(vehicleType, distance);
    }
    
    if (normalizedType === "halfday" || normalizedType === "local_cab" || normalizedType === "local-cab") {
      // For half day, use fixed package pricing
      return calculateLocalPackagePrice(vehicleType, 'halfday');
    }
    
    // Default to outstation one-way calculation
    return calculateOutstationOnewayPrice(vehicleType, distance);
  };

  const getVehicleInclusions = (vehicleType: string) => {
    const baseInclusions = [
      "Cab charges",
      "Fuel Charges",
      "Driver Charges",
      "Air Conditioning"
    ];
    
    if (vehicleType === "sedan") {
      return [...baseInclusions, "15km (Extra KM Rs. 25 for local only)"];
    } else if (vehicleType === "suv") {
      return [...baseInclusions, "20km (Extra KM Rs. 35 for local only)"];
    } else if (vehicleType === "maxi_cab") {
      return [...baseInclusions, "20km (Extra KM Rs. 35 for local only)"];
    }
    return baseInclusions;
  };

  const getVehicleExclusions = (vehicleType: string) => {
    const baseExclusions = [
      "Airport Parking",
      "Toll Plaza Fee",
      "Interstate Permits if required",
      "Rooftop Carrier"
    ];
    
    if (vehicleType === "sedan") {
      return [...baseExclusions, "Waiting Charges (Rs.150/hour)"];
    } else if (vehicleType === "suv") {
      return [...baseExclusions, "Waiting Charges (Rs.200/hour)"];
    }
    return baseExclusions;
  };

  const getVehicleImage = (type: string) => {
    const images: Record<string, string> = {
      sedan: sedanImage,
      suv: suvImage,
      maxi_cab: maxiCabImage
    };
    return images[type] || sedanImage;
  };

  const getVehicleDescription = (vehicleType: string, pax: number) => {
    if (vehicleType === "sedan") {
      return "Comfortable sedan up to 4 passengers and 2 bags";
    } else if (vehicleType === "suv") {
      return "Spacious SUV for 7 passengers and 3 bags";
    } else if (vehicleType === "maxi_cab") {
      return "Comfortable maxi cab for 12 passengers with 5 Bags";
    }
    return `Up to ${pax} passengers`;
  };

  const getVehicleTypeLabel = (vehicleType: string) => {
    if (vehicleType === "sedan") return "Sedan Cab";
    if (vehicleType === "suv") return "SUV Cab";
    if (vehicleType === "maxi_cab") return "Crysta/Maxi Cab";
    return vehicleType;
  };

  const getServiceLabel = () => {
    const normalizedType = serviceType.toLowerCase().replace(/-/g, '_');
    switch (normalizedType) {
      case "airport_transfer":
      case "airport-transfer":
        return "Airport Transfer";
      case "outstation_oneway":
      case "outstation-oneway":
        return "Outstation One Way";
      case "outstation_roundtrip":
      case "outstation-roundtrip":
        return "Outstation Round Trip";
      case "local_cab":
      case "local-cab":
      case "halfday":
        return "Local Half Day";
      case "fullday":
        return "Local Full Day";
      case "luxury_rental":
      case "luxury-rental":
        return "Crysta/Hycross/Fortuner Rental";
      default:
        return serviceType || "Custom";
    }
  };

  const getTariffSummary = () => {
    const normalizedType = serviceType.toLowerCase().replace(/-/g, '_');
    
    if (normalizedType === "airport_transfer" || normalizedType === "airport-transfer") {
      return (
        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
          <h4 className="font-semibold mb-2">Airport Transfer Rates:</h4>
          <ul className="text-sm space-y-1">
            <li>• Sedan: ₹600 (0-10km) to ₹1,800 (0-60km)</li>
            <li>• SUV: ₹900 (0-10km) to ₹2,700 (0-60km)</li>
            <li>• Crysta: ₹2,500 (0-35km) to ₹4,300 (0-90km)</li>
          </ul>
        </div>
      );
    }
    if (normalizedType === "outstation_oneway" || normalizedType === "outstation-oneway") {
      return (
        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
          <h4 className="font-semibold mb-2">Outstation One-Way Rates:</h4>
          <ul className="text-sm space-y-1">
            <li>• Sedan: ₹2,220 (up to 130km) + ₹14/km extra</li>
            <li>• SUV: ₹3,220 (up to 130km) + ₹20/km extra</li>
            <li>• Crysta: ₹7,600 (up to 130km) + ₹20/km extra</li>
          </ul>
        </div>
      );
    }
    if (normalizedType === "outstation_roundtrip" || normalizedType === "outstation-roundtrip" || normalizedType === "fullday") {
      return (
        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
          <h4 className="font-semibold mb-2">Outstation Round Trip Rates:</h4>
          <ul className="text-sm space-y-1">
            <li>• Sedan: ₹3,700 (up to 250km) + ₹13/km extra</li>
            <li>• SUV: ₹5,100 (up to 250km) + ₹17/km extra</li>
            <li>• Crysta: ₹7,600 (up to 240km) + ₹20/km extra</li>
          </ul>
        </div>
      );
    }
    if (normalizedType === "local_cab" || normalizedType === "local-cab" || normalizedType === "halfday") {
      return (
        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
          <h4 className="font-semibold mb-2">Local Package Rates:</h4>
          <ul className="text-sm space-y-1">
            <li>• Sedan/SUV Half Day: ₹1,800 (6hrs/60km)</li>
            <li>• Sedan/SUV Full Day: ₹3,300 (12hrs/120km)</li>
            <li>• Crysta Half Day: ₹2,500 (4hrs/40km)</li>
            <li>• Crysta Full Day: ₹3,300 (9hrs/90km)</li>
          </ul>
        </div>
      );
    }
    return null;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl md:text-3xl font-bold text-center">
            Get Instant Quotes for Your Trip
          </DialogTitle>
          <p className="text-center text-muted-foreground">
            Distance: {distance.toFixed(1)} km • Service: {getServiceLabel()}
          </p>
          <div className="mt-3">
            {getTariffSummary()}
          </div>
        </DialogHeader>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6">
                <Skeleton className="w-full h-48 mb-4" />
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full mb-4" />
                <Skeleton className="h-8 w-1/2 mb-2" />
                <Skeleton className="h-12 w-full" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {vehicles.map((vehicle) => {
              const quotedPrice = calculatePrice(vehicle.rate_per_km, vehicle.vehicle_type);
              const isExpanded = expandedInclusions === vehicle.id;
              const inclusions = getVehicleInclusions(vehicle.vehicle_type);
              const exclusions = getVehicleExclusions(vehicle.vehicle_type);

              const isOverCapacity = exceedsCapacity(vehicle.pax);

              return (
                <Card key={vehicle.id} className={`p-6 flex flex-col ${isOverCapacity ? 'border-amber-500/50' : ''}`}>
                  {isOverCapacity && (
                    <div className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 text-xs px-3 py-1 rounded-full mb-2 text-center">
                      ⚠️ Capacity: {vehicle.pax} passengers (You selected {adults})
                    </div>
                  )}
                  <img
                    src={getVehicleImage(vehicle.vehicle_type)}
                    alt={`${vehicle.name} - ${getVehicleDescription(vehicle.vehicle_type, vehicle.pax)}`}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                    loading="lazy"
                    decoding="async"
                    width={300}
                    height={192}
                  />
                  
                  <h3 className="text-xl font-bold mb-2">{vehicle.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {getVehicleDescription(vehicle.vehicle_type, vehicle.pax)}
                  </p>

                  <div className="mb-4">
                    <div className="text-sm text-muted-foreground">Base Rate</div>
                    <div className="text-lg">₹{vehicle.rate_per_km}/km</div>
                  </div>

                  <div className="mb-6">
                    <div className="text-sm text-muted-foreground">Total Estimate</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-primary">₹{Math.round(quotedPrice).toLocaleString()}</span>
                      <span className="text-sm font-medium text-muted-foreground">
                        ({getVehicleTypeLabel(vehicle.vehicle_type)})
                      </span>
                    </div>
                  </div>

                  <Collapsible open={isExpanded} onOpenChange={(open) => setExpandedInclusions(open ? vehicle.id : null)}>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" className="w-full mb-2">
                        <span className="flex items-center gap-2">
                          What's Included/Excluded
                          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </span>
                      </Button>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent className="space-y-4 mt-2">
                      <div>
                        <h4 className="font-semibold text-sm mb-2 text-green-600">✓ Included</h4>
                        <ul className="space-y-1">
                          {inclusions.map((item, idx) => (
                            <li key={idx} className="text-xs flex items-start gap-2">
                              <Check className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-sm mb-2 text-red-600">✗ Excluded</h4>
                        <ul className="space-y-1">
                          {exclusions.map((item, idx) => (
                            <li key={idx} className="text-xs flex items-start gap-2">
                              <X className="h-3 w-3 text-red-600 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  <Button
                    className="w-full mt-auto"
                    onClick={() => onSelectVehicle(vehicle, quotedPrice)}
                  >
                    Select {vehicle.vehicle_type.replace('_', ' ').toUpperCase()}
                  </Button>
                </Card>
              );
            })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
