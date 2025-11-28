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
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .gte('pax', adults) // Only fetch vehicles with capacity >= adults
      .order('pax', { ascending: true });
    
    if (error) {
      console.error('Error fetching vehicles:', error);
    } else {
      setVehicles(data || []);
    }
    setLoading(false);
  };

  const calculatePrice = (ratePerKm: number, vehicleType: string) => {
    // Fixed pricing for Airport Transfer
    if (serviceType === "airport-transfer") {
      const fixedPrices: Record<string, number> = {
        sedan: 800,
        suv: 1400,
        maxi_cab: 3500
      };
      return fixedPrices[vehicleType] || 800;
    }
    
    const baseCharge = 200;
    const distanceCharge = distance * ratePerKm;
    const total = distance < 50 ? baseCharge + distanceCharge : distanceCharge;
    return Math.round(total);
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

  const getServiceLabel = () => {
    switch (serviceType) {
      case "airport-transfer":
        return "Airport Transfer";
      case "outstation-oneway":
        return "Outstation One Way";
      case "outstation-roundtrip":
        return "Outstation Round Trip";
      case "local-cab":
        return "Local Half/Full Day";
      case "luxury-rental":
        return "Crysta/Hycross/Fortuner Rental";
      default:
        return serviceType || "Custom";
    }
  };

  const getTariffSummary = () => {
    if (serviceType === "airport-transfer") {
      return (
        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
          <h4 className="font-semibold mb-2">Airport Transfer Base Rates:</h4>
          <ul className="text-sm space-y-1">
            <li>• Sedan: ₹600–₹1,200</li>
            <li>• Premium Sedan: ₹1,300–₹1,500</li>
            <li>• SUV/MUV/Crysta: ₹1,200–₹2,500</li>
          </ul>
        </div>
      );
    }
    if (serviceType === "outstation-oneway") {
      return (
        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
          <h4 className="font-semibold mb-2">One-Way Drop Rates (per km):</h4>
          <ul className="text-sm space-y-1">
            <li>• Sedan: ₹14–₹15/km</li>
            <li>• Premium Sedan: ₹15/km</li>
            <li>• SUV/MUV: ₹20–₹21/km</li>
          </ul>
        </div>
      );
    }
    if (serviceType === "outstation-roundtrip") {
      return (
        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
          <h4 className="font-semibold mb-2">Round Trip Rates (250 km/day min):</h4>
          <ul className="text-sm space-y-1">
            <li>• Sedan: ₹13/km</li>
            <li>• SUV/MUV: ₹17/km</li>
          </ul>
        </div>
      );
    }
    if (serviceType === "local-cab") {
      return (
        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
          <h4 className="font-semibold mb-2">Local Package (8hrs/80km):</h4>
          <ul className="text-sm space-y-1">
            <li>• Sedan: ₹2,200–₹2,500</li>
            <li>• SUV/MUV: ₹3,200–₹3,800</li>
          </ul>
        </div>
      );
    }
    return null;
  };
      return "Outstation one-way drop: Sedan ₹14–₹15/km, Premium Sedan ₹15/km, SUV/MUV/Innova ₹20–₹21/km.";
    }
    if (serviceType === "outstation-roundtrip") {
      return "Outstation round trip: Sedan ₹13/km, SUV/MUV ₹17/km (minimum 250 km per day).";
    }
    return "";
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
          {getTariffSummary() && (
            <p className="mt-2 text-xs text-muted-foreground text-center">
              {getTariffSummary()} For complete details, please refer to the Tariff page.
            </p>
          )}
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

              return (
                <Card key={vehicle.id} className="p-6 flex flex-col">
                  <img
                    src={getVehicleImage(vehicle.vehicle_type)}
                    alt={vehicle.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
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
                    <div className="text-3xl font-bold text-primary">₹{quotedPrice}</div>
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
