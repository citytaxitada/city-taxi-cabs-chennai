import { useState, lazy, Suspense } from "react";
import { Calendar, Search, Plus, Users, Baby, Luggage, Plane, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LocationAutocomplete } from "@/components/LocationAutocomplete";
import { toast } from "sonner";

// Lazy load heavy components for better FCP/LCP
const RouteMap = lazy(() => import("@/components/RouteMap").then(m => ({ default: m.RouteMap })));
const QuotationModal = lazy(() => import("@/components/booking/QuotationModal").then(m => ({ default: m.QuotationModal })));
const BookingForm = lazy(() => import("@/components/booking/BookingForm").then(m => ({ default: m.BookingForm })));
const ConfirmationModal = lazy(() => import("@/components/booking/ConfirmationModal").then(m => ({ default: m.ConfirmationModal })));
const TimePicker = lazy(() => import("@/components/booking/TimePicker").then(m => ({ default: m.TimePicker })));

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
    
    // Calculate fare based on service type using proper slab-based pricing
    let fare = 0;
    const normalizedType = serviceType.toLowerCase().replace(/-/g, '_');
    
    if (normalizedType === "airport_transfer" || normalizedType === "airport-transfer") {
      // Airport Transfer - Sedan pricing slabs
      if (distanceKm <= 10) fare = 600;
      else if (distanceKm <= 15) fare = 700;
      else if (distanceKm <= 20) fare = 800;
      else if (distanceKm <= 25) fare = 950;
      else if (distanceKm <= 30) fare = 1200;
      else if (distanceKm <= 40) fare = 1400;
      else if (distanceKm <= 50) fare = 1600;
      else fare = 1800;
    } else if (normalizedType === "outstation_oneway" || normalizedType === "outstation-oneway") {
      // Outstation One-Way - Sedan: base 2220 for 130km, then ₹14/km
      fare = distanceKm <= 130 ? 2220 : 2220 + (distanceKm - 130) * 14;
    } else if (normalizedType === "outstation_roundtrip" || normalizedType === "outstation-roundtrip") {
      // Outstation Round Trip - Sedan: base 3700 for 250km, then ₹13/km
      fare = distanceKm <= 250 ? 3700 : 3700 + (distanceKm - 250) * 13;
    } else if (normalizedType === "local_cab" || normalizedType === "local-cab") {
      // Half Day default
      fare = 1800;
    } else {
      // Default to Half Day package
      fare = 1800;
    }
    
    setEstimatedFare(Math.round(fare));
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
          
          {/* Airport Transfer Quick Link */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <Link 
              to="/airport-transfers" 
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-full text-sm font-medium transition-colors"
            >
              <Plane className="h-4 w-4" />
              Chennai Airport Transfers - 24/7 Service
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Booking Form */}
        <Card id="booking" className="max-w-4xl mx-auto p-3 sm:p-4 md:p-6 lg:p-8 border-2 border-primary/20 shadow-xl scroll-mt-24">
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
                  <SelectTrigger className="w-full focus:ring-2 focus:ring-primary focus:border-primary hover:bg-primary/10 transition-colors" aria-label="Select service type">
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
                  className="pl-10 focus:ring-2 focus:ring-primary focus:border-primary hover:bg-primary/10 transition-colors"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="time">Pickup Time</Label>
              <Suspense fallback={<Input placeholder="Loading..." disabled className="h-10" />}>
                <TimePicker
                  value={pickupTime}
                  onChange={setPickupTime}
                  placeholder="Select time"
                  selectedDate={pickupDate}
                />
              </Suspense>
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
                      className="pl-10 focus:ring-2 focus:ring-primary focus:border-primary hover:bg-primary/10 transition-colors"
                      value={endDate}
                      onChange={(e) => {
                        setEndDate(e.target.value);
                        if (e.target.value) {
                          setShowItineraryPopup(true);
                          setTimeout(() => setShowItineraryPopup(false), 10000);
                        }
                      }}
                      min={pickupDate || new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  {/* Itinerary popup when end date is selected */}
                  {showItineraryPopup && (
                    <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md text-sm text-yellow-800">
                      <strong>⚠️ Important:</strong> Please fill the detailed itinerary in the Customer Note Section (Mandatory)
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time</Label>
                  <Suspense fallback={<Input placeholder="Loading..." disabled className="h-10" />}>
                    <TimePicker
                      value={endTime}
                      onChange={setEndTime}
                      placeholder="Select time"
                      selectedDate={endDate}
                    />
                  </Suspense>
                </div>
              </>
            )}
          </div>

          {/* Passengers and Baggage */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="space-y-2">
              <Label htmlFor="adults" className="flex items-center gap-1 text-sm">
                <Users className="h-3 w-3" aria-hidden="true" />
                Adults
              </Label>
              <Select value={adults} onValueChange={setAdults}>
                <SelectTrigger aria-label="Select number of adults" className="min-h-[44px] focus:ring-2 focus:ring-primary focus:border-primary hover:bg-primary/10 transition-colors">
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
                <Baby className="h-3 w-3" aria-hidden="true" />
                Kids
              </Label>
              <Select value={kids} onValueChange={setKids}>
                <SelectTrigger aria-label="Select number of kids" className="min-h-[44px] focus:ring-2 focus:ring-primary focus:border-primary hover:bg-primary/10 transition-colors">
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
                <Luggage className="h-3 w-3" aria-hidden="true" />
                23kg Bags
              </Label>
              <Select value={bags23kg} onValueChange={setBags23kg}>
                <SelectTrigger aria-label="Select number of 23kg bags" className="min-h-[44px] focus:ring-2 focus:ring-primary focus:border-primary hover:bg-primary/10 transition-colors">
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
                <Luggage className="h-3 w-3" aria-hidden="true" />
                15kg Bags
              </Label>
              <Select value={bags15kg} onValueChange={setBags15kg}>
                <SelectTrigger aria-label="Select number of 15kg bags" className="min-h-[44px] focus:ring-2 focus:ring-primary focus:border-primary hover:bg-primary/10 transition-colors">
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
              <Suspense fallback={<div className="h-64 bg-muted/50 rounded-lg animate-pulse flex items-center justify-center text-muted-foreground">Loading map...</div>}>
                <RouteMap
                  origin={pickupLocations[0].coordinates}
                  destination={dropoffLocations[dropoffLocations.length - 1].coordinates}
                  waypoints={[
                    ...pickupLocations.slice(1).filter(l => l.coordinates).map(l => l.coordinates!),
                    ...dropoffLocations.slice(0, -1).filter(l => l.coordinates).map(l => l.coordinates!),
                  ]}
                  onDistanceCalculated={handleDistanceCalculated}
                />
              </Suspense>
              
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

        {/* Modals - Only render when needed */}
        {showQuotationModal && (
          <Suspense fallback={null}>
            <QuotationModal
              open={showQuotationModal}
              onClose={() => setShowQuotationModal(false)}
              onSelectVehicle={handleVehicleSelect}
              distance={distance}
              serviceType={serviceType}
              adults={parseInt(adults)}
            />
          </Suspense>
        )}

        {showBookingForm && (
          <Suspense fallback={null}>
            <BookingForm
              open={showBookingForm}
              onClose={() => setShowBookingForm(false)}
              onSubmitSuccess={handleBookingSuccess}
              tripDetails={tripDetails}
              selectedVehicle={selectedVehicle}
              quotedPrice={quotedPrice}
            />
          </Suspense>
        )}

        {showConfirmation && (
          <Suspense fallback={null}>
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
              quotedPrice={quotedPrice}
              vehicleType={selectedVehicle?.name}
            />
          </Suspense>
        )}
      </div>
    </section>
  );
};

export default Hero;
