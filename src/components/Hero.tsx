import { useState } from "react";
import { Calendar, Clock, MapPin, Search, Plus, X, Users, Baby, Luggage } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Location {
  id: number;
  value: string;
}

const Hero = () => {
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [pickupLocations, setPickupLocations] = useState<Location[]>([{ id: 1, value: "" }]);
  const [dropoffLocations, setDropoffLocations] = useState<Location[]>([{ id: 1, value: "" }]);
  const [adults, setAdults] = useState("1");
  const [kids, setKids] = useState("0");
  const [bags23kg, setBags23kg] = useState("1");
  const [bags15kg, setBags15kg] = useState("0");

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

  const updatePickupLocation = (id: number, value: string) => {
    setPickupLocations(pickupLocations.map(loc => loc.id === id ? { ...loc, value } : loc));
  };

  const updateDropoffLocation = (id: number, value: string) => {
    setDropoffLocations(dropoffLocations.map(loc => loc.id === id ? { ...loc, value } : loc));
  };

  const handleSearch = () => {
    console.log("Searching...", { 
      serviceType, 
      pickupDate, 
      pickupTime, 
      pickupLocations, 
      dropoffLocations,
      adults,
      kids,
      bags23kg,
      bags15kg
    });
  };

  return (
    <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 md:py-24">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary text-center">
            Chennai's Most Trusted Outstation Cab Service
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-center">
            Safe, Comfortable & Affordable Cab Booking Across Chennai
          </p>
          
          {/* Blinking CTA */}
          <div className="animate-pulse">
            <a 
              href="https://api.whatsapp.com/send/?phone=447424366129&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xl md:text-2xl font-bold text-secondary hover:text-secondary/90 transition-colors"
            >
              📱 Instant Booking
            </a>
          </div>
        </div>

        {/* Booking Form */}
        <Card className="max-w-4xl mx-auto p-6 md:p-8 border-2 border-primary/20 shadow-xl">
          <h2 className="text-2xl font-bold mb-6 text-center">Book Your Cab Now</h2>
          
          {/* Service Type Selection */}
          <div className="mb-6">
            <Label htmlFor="serviceType" className="mb-2 block">Select Service Type</Label>
            <Select value={serviceType} onValueChange={setServiceType}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choose your service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="outstation-oneway">Outstation One Way</SelectItem>
                <SelectItem value="airport-transfer">Airport Transfer</SelectItem>
                <SelectItem value="fullday">Full Day Cab</SelectItem>
                <SelectItem value="halfday">Half Day Cab</SelectItem>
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
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Add
                  </Button>
                )}
              </div>
              {pickupLocations.map((location, index) => (
                <div key={location.id} className="relative flex gap-2">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                    <Input
                      placeholder={`Pickup location ${index + 1}`}
                      className="pl-10"
                      value={location.value}
                      onChange={(e) => updatePickupLocation(location.id, e.target.value)}
                    />
                  </div>
                  {pickupLocations.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removePickupLocation(location.id)}
                      className="h-10 w-10"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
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
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Add
                  </Button>
                )}
              </div>
              {dropoffLocations.map((location, index) => (
                <div key={location.id} className="relative flex gap-2">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                    <Input
                      placeholder={`Drop-off location ${index + 1}`}
                      className="pl-10"
                      value={location.value}
                      onChange={(e) => updateDropoffLocation(location.id, e.target.value)}
                    />
                  </div>
                  {dropoffLocations.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeDropoffLocation(location.id)}
                      className="h-10 w-10"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="date">Pickup Date (DD-MM-YYYY)</Label>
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
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                <Input
                  id="time"
                  type="time"
                  className="pl-10"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Passengers and Baggage */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="space-y-2">
              <Label htmlFor="adults" className="flex items-center gap-1 text-sm">
                <Users className="h-3 w-3" />
                Adults
              </Label>
              <Input
                id="adults"
                type="number"
                min="1"
                max="8"
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="kids" className="flex items-center gap-1 text-sm">
                <Baby className="h-3 w-3" />
                Kids
              </Label>
              <Input
                id="kids"
                type="number"
                min="0"
                max="4"
                value={kids}
                onChange={(e) => setKids(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="bags23" className="flex items-center gap-1 text-sm">
                <Luggage className="h-3 w-3" />
                23kg Bags
              </Label>
              <Input
                id="bags23"
                type="number"
                min="0"
                max="6"
                value={bags23kg}
                onChange={(e) => setBags23kg(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="bags15" className="flex items-center gap-1 text-sm">
                <Luggage className="h-3 w-3" />
                15kg Bags
              </Label>
              <Input
                id="bags15"
                type="number"
                min="0"
                max="6"
                value={bags15kg}
                onChange={(e) => setBags15kg(e.target.value)}
              />
            </div>
          </div>
          
          <Button 
            className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-lg h-12"
            onClick={handleSearch}
          >
            <Search className="mr-2 h-5 w-5" />
            Search Available Cabs
          </Button>
        </Card>
      </div>
    </section>
  );
};

export default Hero;
