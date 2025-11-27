import { useState } from "react";
import { Calendar, Clock, Search, Plus, Users, Baby, Luggage, MapPinned } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LocationAutocomplete } from "@/components/LocationAutocomplete";
import { RouteMap } from "@/components/RouteMap";
import { QuotationModal } from "@/components/booking/QuotationModal";
import { BookingForm } from "@/components/booking/BookingForm";
import { ConfirmationModal } from "@/components/booking/ConfirmationModal";
import { toast } from "sonner";

interface Location {
  id: number;
  value: string;
  placeId?: string;
  coordinates?: { lat: number; lng: number };
}

const Hero = () => {
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [pickupLocations, setPickupLocations] = useState<Location[]>([{ id: 1, value: "" }]);
  const [dropoffLocations, setDropoffLocations] = useState<Location[]>([{ id: 1, value: "" }]);
  const [adults, setAdults] = useState("0");
  const [kids, setKids] = useState("0");
  const [bags23kg, setBags23kg] = useState("0");
  const [bags15kg, setBags15kg] = useState("0");
  const [showItineraryPopup, setShowItineraryPopup] = useState(false);
  const [distance, setDistance] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [estimatedFare, setEstimatedFare] = useState<number>(0);
  
  // Modal states
  const [showQuotationModal, setShowQuotationModal] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
  const [quotedPrice, setQuotedPrice] = useState(0);
  const [bookingReference, setBookingReference] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");

  const addPickupLocation = () => {
    if (pickupLocations.length < 3) {
      setPickupLocations([...pickupLocations, { id: Date.now(), value: "" }]);
    }
  };

  const addDropoffLocation = () => {
    if (dropoffLocations.length < 3) {
      setDropoffLocations([...dropoffLocations, { id: Date.now(), value: "" }]);
    }
  };

  const removePickupLocation = (id: number) => {
    if (pickupLocations.length > 1) {
      setPickupLocations(pickupLocations.filter(loc => loc.id !== id));
    }
  };

  const removeDropoffLocation = (id: number) => {
    if (dropoffLocations.length > 1) {
      setDropoffLocations(dropoffLocations.filter(loc => loc.id !== id));
    }
  };

  const updatePickupLocation = (id: number, value: string, placeId?: string, coordinates?: { lat: number; lng: number }) => {
    setPickupLocations(pickupLocations.map(loc => loc.id === id ? { ...loc, value, placeId, coordinates } : loc));
  };

  const updateDropoffLocation = (id: number, value: string, placeId?: string, coordinates?: { lat: number; lng: number }) => {
    setDropoffLocations(dropoffLocations.map(loc => loc.id === id ? { ...loc, value, placeId, coordinates } : loc));
  };

  const handleDistanceCalculated = (distanceKm: number, durationMin: number) => {
    setDistance(distanceKm);
    setDuration(durationMin);
    
    // Base fare calculation: ₹12/km + base charge
    const baseFare = distanceKm * 12 + 200;
    setEstimatedFare(Math.round(baseFare));
  };

  const hasValidLocations = 
    pickupLocations[0]?.coordinates && 
    dropoffLocations[dropoffLocations.length - 1]?.coordinates;

  const handleSearch = () => {
    // Validation
    if (!serviceType) {
      toast.error("Please select a service type");
      return;
    }
    if (!pickupLocations[0]?.coordinates) {
      toast.error("Please enter a valid pickup location");
      return;
    }
    if (!dropoffLocations[dropoffLocations.length - 1]?.coordinates) {
      toast.error("Please enter a valid drop-off location");
      return;
    }
    if (!pickupDate || !pickupTime) {
      toast.error("Please select pickup date and time");
      return;
    }
    if (!distance || distance === 0) {
      toast.error("Please wait for route calculation to complete");
      return;
    }

    setShowQuotationModal(true);
  };

  const handleVehicleSelect = (vehicle: any, price: number) => {
    setSelectedVehicle(vehicle);
    setQuotedPrice(price);
    setShowQuotationModal(false);
    setShowBookingForm(true);
  };

  const handleBookingSuccess = (ref: string, date: string, time: string) => {
    setBookingReference(ref);
    setBookingDate(date);
    setBookingTime(time);
    setShowBookingForm(false);
    setShowConfirmation(true);
  };

  const tripDetails = {
    serviceType,
    pickupLocations,
    dropoffLocations,
    pickupDate,
    pickupTime,
    adults: parseInt(adults),
    kids: parseInt(kids),
    bags23kg: parseInt(bags23kg),
    bags15kg: parseInt(bags15kg),
    distance,
    duration
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-8 md:py-16 lg:py-24">
      <div className="container px-2 sm:px-4">
        <div className="max-w-4xl mx-auto text-center mb-8 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary text-center px-2">
            Chennai's Most Trusted Outstation Cab Service
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 text-center px-2">
            Safe, Comfortable & Affordable Cab Booking Across Chennai
          </p>
          
          {/* Blinking CTA */}
          <div className="animate-pulse">
            <a 
              href="https://api.whatsapp.com/send/?phone=447424366129&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-bold text-secondary hover:text-secondary/90 transition-colors"
            >
              📱 Instant Booking
            </a>
          </div>
        </div>

        {/* Booking Form */}
        <Card className="max-w-4xl mx-auto p-3 sm:p-4 md:p-6 lg:p-8 border-2 border-primary/20 shadow-xl">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 md:mb-6 text-center">Book Your Cab Now</h2>
          
          {/* Service Type Selection */}
          <div className="mb-6">
            <Label htmlFor="serviceType" className="mb-2 block">Select Service Type</Label>
                <Select value={serviceType} onValueChange={(value) => {
                  setServiceType(value);
                  // Show popup for specific service types
                  if (value === "luxury-rental") {
                    setShowItineraryPopup(true);
                    setTimeout(() => setShowItineraryPopup(false), 10000);
                  }
                }}>
                  <SelectTrigger className="w-full" aria-label="Select service type">
                    <SelectValue placeholder="Choose your service" />
                  </SelectTrigger>
              <SelectContent>
                <SelectItem value="airport-transfer">Airport Transfers</SelectItem>
                <SelectItem value="outstation-oneway">Outstation One Way</SelectItem>
                <SelectItem value="outstation-roundtrip">Outstation Round Trip</SelectItem>
                <SelectItem value="local-cab">Half Day/Full Day (Local Only)</SelectItem>
                <SelectItem value="luxury-rental">Crysta/Hycross/Fortuner Rental</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Itinerary popup for specific services */}
            {showItineraryPopup && (
              <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md text-sm text-yellow-800 animate-pulse">
                ⚠️ Please fill the detailed requirement in the Customer Note Section (Mandatory)
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Pickup Locations */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Pickup Location(s)</Label>
                {pickupLocations.length < 3 && (
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm" 
                    onClick={addPickupLocation}
                    className="h-7 text-xs"
                    aria-label="Add another pickup location"
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Add
                  </Button>
                )}
              </div>
              {pickupLocations.map((location, index) => (
                <LocationAutocomplete
                  key={location.id}
                  value={location.value}
                  onChange={(value, placeId, coordinates) => updatePickupLocation(location.id, value, placeId, coordinates)}
                  onRemove={pickupLocations.length > 1 ? () => removePickupLocation(location.id) : undefined}
                  placeholder={`Pickup location ${index + 1}`}
                  showRemove={pickupLocations.length > 1}
                />
              ))}
            </div>
            
            {/* Dropoff Locations */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Drop-off Location(s)</Label>
                {dropoffLocations.length < 3 && (
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm" 
                    onClick={addDropoffLocation}
                    className="h-7 text-xs"
                    aria-label="Add another drop-off location"
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Add
                  </Button>
                )}
              </div>
              {dropoffLocations.map((location, index) => (
                <LocationAutocomplete
                  key={location.id}
                  value={location.value}
                  onChange={(value, placeId, coordinates) => updateDropoffLocation(location.id, value, placeId, coordinates)}
                  onRemove={dropoffLocations.length > 1 ? () => removeDropoffLocation(location.id) : undefined}
                  placeholder={`Drop-off location ${index + 1}`}
                  showRemove={dropoffLocations.length > 1}
                />
              ))}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="date">Pickup Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                <Input
                  id="date"
                  type="date"
                  className="pl-10"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="time">Pickup Time</Label>
              <Select value={pickupTime} onValueChange={setPickupTime}>
                <SelectTrigger className="pl-10 h-auto">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent className="max-h-80">
                  {Array.from({ length: 96 }, (_, i) => {
                    const hour = Math.floor(i / 4);
                    const minute = (i % 4) * 15;
                    const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                    return (
                      <SelectItem key={timeStr} value={timeStr}>
                        {timeStr}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            
            {/* End Date & Time for Round Trip */}
            {serviceType === "outstation-roundtrip" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                    <Input
                      id="endDate"
                      type="date"
                      className="pl-10"
                      value={endDate}
                      onChange={(e) => {
                        setEndDate(e.target.value);
                        if (e.target.value) {
                          setShowItineraryPopup(true);
                          setTimeout(() => setShowItineraryPopup(false), 10000);
                        }
                      }}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time</Label>
                  <Select value={endTime} onValueChange={setEndTime}>
                    <SelectTrigger className="pl-10 h-auto">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent className="max-h-80">
                      {Array.from({ length: 96 }, (_, i) => {
                        const hour = Math.floor(i / 4);
                        const minute = (i % 4) * 15;
                        const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                        return (
                          <SelectItem key={timeStr} value={timeStr}>
                            {timeStr}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </div>

          {/* Passengers and Baggage */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="space-y-2">
              <Label htmlFor="adults" className="flex items-center gap-1 text-sm">
                <Users className="h-3 w-3" />
                Adults
              </Label>
              <Select value={adults} onValueChange={setAdults}>
                <SelectTrigger>
                  <SelectValue placeholder="0" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 9 }, (_, i) => (
                    <SelectItem key={i} value={i.toString()}>{i}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="kids" className="flex items-center gap-1 text-sm">
                <Baby className="h-3 w-3" />
                Kids
              </Label>
              <Select value={kids} onValueChange={setKids}>
                <SelectTrigger>
                  <SelectValue placeholder="0" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 5 }, (_, i) => (
                    <SelectItem key={i} value={i.toString()}>{i}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="bags23" className="flex items-center gap-1 text-sm">
                <Luggage className="h-3 w-3" />
                23kg Bags
              </Label>
              <Select value={bags23kg} onValueChange={setBags23kg}>
                <SelectTrigger>
                  <SelectValue placeholder="0" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 7 }, (_, i) => (
                    <SelectItem key={i} value={i.toString()}>{i}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="bags15" className="flex items-center gap-1 text-sm">
                <Luggage className="h-3 w-3" />
                15kg Bags
              </Label>
              <Select value={bags15kg} onValueChange={setBags15kg}>
                <SelectTrigger>
                  <SelectValue placeholder="0" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 7 }, (_, i) => (
                    <SelectItem key={i} value={i.toString()}>{i}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {/* Map and Route Display */}
          {hasValidLocations && (
            <div className="mb-6 space-y-4">
              <RouteMap
                origin={pickupLocations[0].coordinates}
                destination={dropoffLocations[dropoffLocations.length - 1].coordinates}
                waypoints={[
                  ...pickupLocations.slice(1).filter(l => l.coordinates).map(l => l.coordinates!),
                  ...dropoffLocations.slice(0, -1).filter(l => l.coordinates).map(l => l.coordinates!),
                ]}
                onDistanceCalculated={handleDistanceCalculated}
              />
              
              {distance > 0 && (
                <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Distance</div>
                    <div className="text-lg font-bold">{distance.toFixed(1)} km</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Duration</div>
                    <div className="text-lg font-bold">{Math.round(duration)} min</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Est. Fare</div>
                    <div className="text-lg font-bold text-primary">₹{estimatedFare}</div>
                  </div>
                </div>
              )}
            </div>
          )}

          <Button 
            className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-lg h-12"
            onClick={handleSearch}
          >
            <Search className="mr-2 h-5 w-5" />
            Get Quotation
          </Button>
        </Card>

        {/* Modals */}
        <QuotationModal
          open={showQuotationModal}
          onClose={() => setShowQuotationModal(false)}
          onSelectVehicle={handleVehicleSelect}
          distance={distance}
          serviceType={serviceType}
          adults={parseInt(adults)}
        />

        <BookingForm
          open={showBookingForm}
          onClose={() => setShowBookingForm(false)}
          onSubmitSuccess={handleBookingSuccess}
          tripDetails={tripDetails}
          selectedVehicle={selectedVehicle}
          quotedPrice={quotedPrice}
        />

        <ConfirmationModal
          open={showConfirmation}
          onClose={() => {
            setShowConfirmation(false);
            // Reset form
            setServiceType("");
            setPickupDate("");
            setPickupTime("");
            setPickupLocations([{ id: 1, value: "" }]);
            setDropoffLocations([{ id: 1, value: "" }]);
            setDistance(0);
            setDuration(0);
          }}
          bookingReference={bookingReference}
          bookingDate={bookingDate}
          bookingTime={bookingTime}
        />
      </div>
    </section>
  );
};

export default Hero;
