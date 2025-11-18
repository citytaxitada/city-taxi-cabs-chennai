import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, X, ChevronDown, ChevronUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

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
}

export const QuotationModal = ({ open, onClose, onSelectVehicle, distance, serviceType }: QuotationModalProps) => {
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
      .order('pax', { ascending: true });
    
    if (error) {
      console.error('Error fetching vehicles:', error);
    } else {
      setVehicles(data || []);
    }
    setLoading(false);
  };

  const calculatePrice = (ratePerKm: number) => {
    const baseCharge = 200;
    const distanceCharge = distance * ratePerKm;
    const total = distance < 50 ? baseCharge + distanceCharge : distanceCharge;
    return Math.round(total);
  };

  const inclusions = [
    "Driver allowance included",
    "Fuel charges covered",
    "Air conditioning",
    "Unlimited kilometers (outstation)",
    "Tolls & parking up to ₹100"
  ];

  const exclusions = [
    "Extra tolls above ₹100",
    "Night charges (10pm-6am, +20%)",
    "State permits if required",
    "Extra baggage above 20kg"
  ];

  const getVehicleImage = (type: string) => {
    const images: Record<string, string> = {
      sedan: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400",
      suv: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400",
      maxi_cab: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400"
    };
    return images[type] || images.sedan;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl md:text-3xl font-bold text-center">
            Get Instant Quotes for Your Trip
          </DialogTitle>
          <p className="text-center text-muted-foreground">
            Distance: {distance.toFixed(1)} km • Service: {serviceType}
          </p>
        </DialogHeader>

        {loading ? (
          <div className="text-center py-12">Loading vehicles...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {vehicles.map((vehicle) => {
              const quotedPrice = calculatePrice(vehicle.rate_per_km);
              const isExpanded = expandedInclusions === vehicle.id;

              return (
                <Card key={vehicle.id} className="p-6 flex flex-col">
                  <img
                    src={getVehicleImage(vehicle.vehicle_type)}
                    alt={vehicle.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  
                  <h3 className="text-xl font-bold mb-2">{vehicle.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {vehicle.description} • Up to {vehicle.pax} passengers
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
