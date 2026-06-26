import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, X, ChevronDown, ChevronUp, ArrowLeft, Users, Briefcase } from "lucide-react";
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
  duration?: number;
  serviceType: string;
  adults: number;
  rentalPackage?: string;
}

// Airport Transfer pricing slabs (Updated Jun 2026)
const AIRPORT_TRANSFER_PRICING = {
  sedan: [
    { maxKm: 10, price: 700 },
    { maxKm: 15, price: 800 },
    { maxKm: 20, price: 1000 },
    { maxKm: 25, price: 1200 },
    { maxKm: 30, price: 1300 },
    { maxKm: 35, price: 1500 },
    { maxKm: 40, price: 1500 },
    { maxKm: 45, price: 1600 },
    { maxKm: 50, price: 1700 },
    { maxKm: 55, price: 1800 },
    { maxKm: 60, price: 1900 },
    { maxKm: 75, price: 2100 },
    { maxKm: 120, price: 2300 },
  ],
  suv: [
    { maxKm: 10, price: 1500 },
    { maxKm: 15, price: 1500 },
    { maxKm: 20, price: 1700 },
    { maxKm: 25, price: 1700 },
    { maxKm: 30, price: 1700 },
    { maxKm: 35, price: 1800 },
    { maxKm: 40, price: 1900 },
    { maxKm: 45, price: 2100 },
    { maxKm: 50, price: 2300 },
    { maxKm: 55, price: 2500 },
    { maxKm: 60, price: 2900 },
    { maxKm: 75, price: 3800 },
    { maxKm: 120, price: 5100 },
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

// Outstation One-Way pricing
const OUTSTATION_ONEWAY_PRICING = {
  sedan: { baseKm: 130, basePrice: 2450, extraPerKm: 15 },
  suv: { baseKm: 130, basePrice: 3300, extraPerKm: 22 },
  maxi_cab: { baseKm: 250, basePrice: 7000, extraPerKm: 24 },
};

// Outstation Round Trip pricing (per day)
const OUTSTATION_ROUNDTRIP_PRICING = {
  sedan: { baseKm: 250, basePrice: 3500, extraPerKm: 14 },
  suv: { baseKm: 250, basePrice: 5400, extraPerKm: 18 },
  maxi_cab: { baseKm: 250, basePrice: 7000, extraPerKm: 24 },
};

// Local Rental Package pricing (all packages)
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

// Boot space in liters (petrol/diesel variants, not CNG)
const BOOT_SPACE: Record<string, { liters: number; label: string }> = {
  sedan: { liters: 378, label: "378L Boot" },
  suv: { liters: 300, label: "300L Boot" },
  maxi_cab: { liters: 500, label: "500L Boot" },
};

// Vehicle seating
const VEHICLE_SEATS: Record<string, number> = {
  sedan: 4,
  suv: 7,
  maxi_cab: 12,
};

export const QuotationModal = ({ open, onClose, onSelectVehicle, distance, duration = 0, serviceType, adults, rentalPackage }: QuotationModalProps) => {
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
    if (!pricing) return 3650;
    
    if (distanceKm <= pricing.baseKm) {
      return pricing.basePrice;
    }
    const extraKm = distanceKm - pricing.baseKm;
    return pricing.basePrice + (extraKm * pricing.extraPerKm);
  };

  const calculateLocalPackagePrice = (vehicleType: string, packageKey: string): number => {
    const packagePricing = LOCAL_PACKAGE_PRICING[packageKey];
    if (packagePricing && packagePricing[vehicleType as keyof typeof packagePricing]) {
      return packagePricing[vehicleType as keyof typeof packagePricing].price;
    }
    // Default to 6hr-60km if package not found
    const defaultPackage = LOCAL_PACKAGE_PRICING["6hr-60km"];
    return defaultPackage?.[vehicleType as keyof typeof defaultPackage]?.price || 1800;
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
      // Use rental package pricing with the selected package
      return calculateLocalPackagePrice(vehicleType, rentalPackage || '6hr-60km');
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

  const getVehicleDisplayName = (vehicleType: string) => {
    switch (vehicleType) {
      case "sedan": return "Maruti Swift Dzire";
      case "suv": return "Toyota Innova Crysta";
      case "maxi_cab": return "Force Tempo Traveller";
      default: return "";
    }
  };

  // Get all vehicle models for display
  const getVehicleModels = (vehicleType: string): string[] => {
    switch (vehicleType) {
      case "sedan": 
        return [
          "Maruti - Swift Dzire/Ciaz/Fronx",
          "Toyota - Etios/Yaris/Taisor/Glanza",
          "Hyundai - Aura/Xcent/Verna",
          "Honda - Amaze/City",
          "Tata - Zest/Indigo"
        ];
      case "suv": 
        return [
          "Toyota - Innova/Crysta/Hyrider/Hycross",
          "Mahindra - Xylo/Marazzo/XUV300"
        ];
      case "maxi_cab": 
        return ["Force - Tempo Traveller/Urbania"];
      default: 
        return [];
    }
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
        return `Local Rental${rentalPackage ? ` (${rentalPackage.replace('-', ' / ')})` : ''}`;
      case "halfday":
        return "Local Half Day";
      case "fullday":
        return "Local Full Day";
      default:
        return serviceType || "Custom";
    }
  };

  const formatDuration = (mins: number) => {
    if (mins < 60) return `${Math.round(mins)} min`;
    const hours = Math.floor(mins / 60);
    const remainingMins = Math.round(mins % 60);
    return remainingMins > 0 ? `${hours}h ${remainingMins}m` : `${hours}h`;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto p-3 sm:p-4 md:p-6">
        <DialogHeader className="pb-2">
          <div className="flex items-center gap-2 mb-2">
            <Button variant="ghost" size="sm" onClick={onClose} className="h-8 px-2">
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </Button>
          </div>
          <DialogTitle className="text-xl md:text-2xl font-bold text-center">
            Select Your Vehicle
          </DialogTitle>
          {/* Trip Summary - Distance, Duration, Service */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-sm mt-2 p-3 bg-muted/50 rounded-lg">
            <div className="text-center">
              <span className="text-muted-foreground">Distance</span>
              <p className="font-bold text-primary">{distance.toFixed(1)} km</p>
            </div>
            {duration > 0 && (
              <div className="text-center">
                <span className="text-muted-foreground">Duration</span>
                <p className="font-bold">{formatDuration(duration)}</p>
              </div>
            )}
            <div className="text-center">
              <span className="text-muted-foreground">Service</span>
              <p className="font-bold">{getServiceLabel()}</p>
            </div>
          </div>
        </DialogHeader>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-4">
                <Skeleton className="w-full h-20 mb-3" />
                <Skeleton className="h-5 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2 mb-3" />
                <Skeleton className="h-8 w-full" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mt-4">
            {vehicles.map((vehicle) => {
              const quotedPrice = calculatePrice(vehicle.rate_per_km, vehicle.vehicle_type);
              const isExpanded = expandedInclusions === vehicle.id;
              const inclusions = getVehicleInclusions(vehicle.vehicle_type);
              const exclusions = getVehicleExclusions(vehicle.vehicle_type);
              const isOverCapacity = exceedsCapacity(vehicle.pax);
              const seats = VEHICLE_SEATS[vehicle.vehicle_type] || vehicle.pax;
              const bootSpace = BOOT_SPACE[vehicle.vehicle_type];

              return (
                <Card key={vehicle.id} className={`p-3 sm:p-4 flex flex-col ${isOverCapacity ? 'border-amber-500/50' : 'hover:border-primary/50 transition-colors'}`}>
                  {isOverCapacity && (
                    <div className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 text-[10px] px-2 py-1 rounded-full mb-2 text-center">
                      ⚠️ Capacity: {vehicle.pax} (You: {adults})
                    </div>
                  )}
                  
                  {/* Compact Vehicle Image */}
                  <img
                    src={getVehicleImage(vehicle.vehicle_type)}
                    alt={`${getVehicleDisplayName(vehicle.vehicle_type)} taxi for Chennai outstation trip — City Cabs Chennai`}
                    className="w-full h-20 sm:h-24 object-cover rounded-lg mb-2"
                    loading="lazy"
                    decoding="async"
                    width={200}
                    height={96}
                  />
                  
                  {/* Vehicle Name */}
                  <h3 className="text-base sm:text-lg font-bold mb-1">{getVehicleDisplayName(vehicle.vehicle_type)}</h3>
                  
                  {/* Seating + Boot Space */}
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {seats} Seats
                    </span>
                    {bootSpace && (
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5" />
                        {bootSpace.label}
                      </span>
                    )}
                  </div>

                  {/* Price Only - No Base Rate */}
                  <div className="mb-3">
                    <span className="text-2xl sm:text-3xl font-bold text-primary">
                      ₹{Math.round(quotedPrice).toLocaleString()}
                    </span>
                  </div>

                  <Collapsible open={isExpanded} onOpenChange={(open) => setExpandedInclusions(open ? vehicle.id : null)}>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="sm" className="w-full mb-2 text-xs h-8">
                        <span className="flex items-center gap-1">
                          Inclusions
                          {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                        </span>
                      </Button>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent className="space-y-3 mt-2">
                      <div>
                        <h4 className="font-semibold text-xs mb-1.5 text-green-600">✓ Included</h4>
                        <ul className="space-y-0.5">
                          {inclusions.map((item, idx) => (
                            <li key={idx} className="text-[10px] sm:text-xs flex items-start gap-1.5">
                              <Check className="h-2.5 w-2.5 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-xs mb-1.5 text-red-600">✗ Excluded</h4>
                        <ul className="space-y-0.5">
                          {exclusions.map((item, idx) => (
                            <li key={idx} className="text-[10px] sm:text-xs flex items-start gap-1.5">
                              <X className="h-2.5 w-2.5 text-red-600 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  <Button
                    className="w-full mt-auto text-sm h-9"
                    onClick={() => onSelectVehicle(vehicle, quotedPrice)}
                  >
                    Select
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
