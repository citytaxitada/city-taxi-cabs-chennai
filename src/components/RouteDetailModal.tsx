import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MapPin, Clock, Car, Utensils, Landmark, Users, Leaf, 
  Lightbulb, ArrowRight, Phone, Building2, GraduationCap, 
  Factory, TreePine, PartyPopper, ChefHat, ExternalLink
} from "lucide-react";
import { RouteDetail } from "@/data/routeDetails";

interface RouteDetailModalProps {
  route: RouteDetail | null;
  isOpen: boolean;
  onClose: () => void;
}

const RouteDetailModal = ({ route, isOpen, onClose }: RouteDetailModalProps) => {
  const navigate = useNavigate();
  
  if (!route) return null;

  const scrollToBooking = () => {
    onClose();
    // Navigate to homepage with pre-filled destination and scroll to booking section
    navigate(`/?pickup=Chennai&drop=${encodeURIComponent(route.to)}#booking`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl flex items-center gap-2">
            <MapPin className="h-6 w-6 text-primary" />
            {route.from} to {route.to}
          </DialogTitle>
          <div className="flex items-center gap-4 text-muted-foreground mt-2">
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" /> {route.distance}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" /> {route.duration}
            </span>
          </div>
        </DialogHeader>

        <ScrollArea className="h-[calc(90vh-120px)]">
          <div className="p-6 pt-4">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid grid-cols-4 lg:grid-cols-7 mb-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="transport">Transport</TabsTrigger>
                <TabsTrigger value="enroute">En Route</TabsTrigger>
                <TabsTrigger value="destination">Destination</TabsTrigger>
                <TabsTrigger value="culture" className="hidden lg:block">Culture</TabsTrigger>
                <TabsTrigger value="agriculture" className="hidden lg:block">Agriculture</TabsTrigger>
                <TabsTrigger value="tips" className="hidden lg:block">Tips</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-4">
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-foreground/90 leading-relaxed">{route.overview.summary}</p>
                    <div className="mt-4">
                      <h4 className="font-semibold mb-2">Best Time to Visit</h4>
                      <Badge variant="secondary">{route.overview.bestTimeToVisit}</Badge>
                    </div>
                    <div className="mt-4">
                      <h4 className="font-semibold mb-2">Highlights</h4>
                      <ul className="grid gap-2">
                        {route.overview.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <ArrowRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Button onClick={scrollToBooking} size="lg" className="w-full">
                  <Phone className="mr-2 h-4 w-4" /> Book Cab to {route.to}
                </Button>
              </TabsContent>

              {/* Transportation Tab */}
              <TabsContent value="transport" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Car className="h-5 w-5" /> Vehicle Options
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {route.transportation.modeOptions.map((mode, idx) => (
                        <Badge key={idx} variant="outline">{mode}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Route Options</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {route.transportation.routeOptions.map((routeOpt, idx) => (
                      <div key={idx} className="p-4 border rounded-lg">
                        <h4 className="font-semibold">{routeOpt.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{routeOpt.description}</p>
                        <div className="flex gap-4 mt-2 text-sm">
                          <span>Distance: {routeOpt.distance}</span>
                          <span>Duration: {routeOpt.duration}</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Estimated Fares</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3">
                      {route.transportation.estimatedFares.map((fare, idx) => (
                        <div key={idx} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                          <span className="font-medium">{fare.vehicleType}</span>
                          <Badge className="bg-primary">{fare.fare}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Trust Note */}
                {route.transportation.trustNote && (
                  <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="pt-6">
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {route.transportation.trustNote}
                      </p>
                    </CardContent>
                  </Card>
                )}

                <Button onClick={scrollToBooking} size="lg" className="w-full">
                  <Phone className="mr-2 h-4 w-4" /> Get Exact Quote
                </Button>
              </TabsContent>

              {/* En Route Attractions Tab */}
              <TabsContent value="enroute" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Landmark className="h-5 w-5" /> Tourist Spots on the Way
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {route.enRouteAttractions.touristSpots.map((spot, idx) => (
                      <div key={idx} className="p-4 border rounded-lg">
                        <h4 className="font-semibold">{spot.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{spot.description}</p>
                        <Badge variant="secondary" className="mt-2">{spot.distanceFromChennai} from Chennai</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Utensils className="h-5 w-5" /> Iconic Restaurants
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {route.enRouteAttractions.restaurants.map((restaurant, idx) => (
                      <div key={idx} className="p-4 border rounded-lg">
                        <h4 className="font-semibold">{restaurant.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{restaurant.speciality}</p>
                        <span className="text-xs text-primary">{restaurant.location}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Destination Guide Tab */}
              <TabsContent value="destination" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">About {route.to}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/90 leading-relaxed">{route.destinationGuide.about}</p>
                    <div className="mt-4">
                      <h4 className="font-semibold mb-2">History</h4>
                      <p className="text-sm text-muted-foreground">{route.destinationGuide.history}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Building2 className="h-5 w-5" /> Temples & Religious Sites
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {route.destinationGuide.temples.map((temple, idx) => (
                      <div key={idx} className="p-3 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold text-sm">{temple.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{temple.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <GraduationCap className="h-5 w-5" /> Educational Institutions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-2">
                      {route.destinationGuide.educationalInstitutions.map((inst, idx) => (
                        <div key={idx} className="flex justify-between items-center">
                          <span className="text-sm">{inst.name}</span>
                          <Badge variant="outline" className="text-xs">{inst.type}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Factory className="h-5 w-5" /> Industries
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-2">
                      {route.destinationGuide.industries.map((ind, idx) => (
                        <div key={idx} className="flex justify-between items-center">
                          <span className="text-sm">{ind.name}</span>
                          <Badge variant="outline" className="text-xs">{ind.type}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Key Landmarks</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {route.destinationGuide.landmarks.map((landmark, idx) => (
                        <Badge key={idx} variant="secondary">{landmark}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Culture Tab */}
              <TabsContent value="culture" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Users className="h-5 w-5" /> Demographics & Culture
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm">Population</h4>
                      <p className="text-muted-foreground">{route.localCulture.population}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Demographics</h4>
                      <p className="text-muted-foreground">{route.localCulture.demographics}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Culture</h4>
                      <p className="text-muted-foreground">{route.localCulture.culture}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <PartyPopper className="h-5 w-5" /> Traditions & Festivals
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Traditions</h4>
                      <div className="flex flex-wrap gap-2">
                        {route.localCulture.traditions.map((tradition, idx) => (
                          <Badge key={idx} variant="outline">{tradition}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Festivals</h4>
                      <div className="flex flex-wrap gap-2">
                        {route.localCulture.festivals.map((festival, idx) => (
                          <Badge key={idx} variant="secondary">{festival}</Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <ChefHat className="h-5 w-5" /> Local Cuisine
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {route.localCulture.cuisine.map((dish, idx) => (
                        <Badge key={idx} variant="outline">{dish}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Main Activities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid gap-2">
                      {route.localCulture.mainActivities.map((activity, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <ArrowRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Agriculture Tab */}
              <TabsContent value="agriculture" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Leaf className="h-5 w-5" /> Agriculture & Produce
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Main Crops</h4>
                      <div className="flex flex-wrap gap-2">
                        {route.agriculture.mainCrops.map((crop, idx) => (
                          <Badge key={idx} variant="outline">{crop}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Vegetables</h4>
                      <div className="flex flex-wrap gap-2">
                        {route.agriculture.vegetables.map((veg, idx) => (
                          <Badge key={idx} variant="secondary">{veg}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Fruits</h4>
                      <div className="flex flex-wrap gap-2">
                        {route.agriculture.fruits.map((fruit, idx) => (
                          <Badge key={idx} variant="outline">{fruit}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Local Specialties</h4>
                      <div className="flex flex-wrap gap-2">
                        {route.agriculture.specialties.map((spec, idx) => (
                          <Badge key={idx} className="bg-primary/10 text-primary">{spec}</Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Farm Highlights Section */}
                {route.agriculture.farmHighlights && route.agriculture.farmHighlights.length > 0 && (
                  <Card className="border-green-200 bg-green-50/50 dark:bg-green-950/20 dark:border-green-800">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2 text-green-700 dark:text-green-400">
                        🥭 Featured Farms & Seasonal Produce
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {route.agriculture.farmHighlights.map((farm, idx) => (
                        <div key={idx} className="space-y-3 p-4 bg-white/50 dark:bg-green-900/20 rounded-lg">
                          <h4 className="font-semibold text-green-800 dark:text-green-300">{farm.name}</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{farm.description}</p>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <span><strong>Season:</strong> {farm.season}</span>
                            <span><strong>Price:</strong> {farm.priceRange}</span>
                          </div>
                          <div>
                            <strong className="text-sm">Varieties Available:</strong>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {farm.varieties.map((variety, i) => (
                                <Badge key={i} variant="outline" className="bg-yellow-50 dark:bg-yellow-950 text-yellow-800 dark:text-yellow-300 border-yellow-300">
                                  {variety}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">{farm.minOrder}</p>
                          <p className="text-xs text-muted-foreground">{farm.contact}</p>
                          <a 
                            href={farm.googleProfileLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                          >
                            <ExternalLink className="h-3 w-3" />
                            View Google Business Profile & Get Directions
                          </a>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Travel Tips Tab */}
              <TabsContent value="tips" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Lightbulb className="h-5 w-5" /> Travel Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold text-sm">Best Season</h4>
                        <p className="text-sm text-muted-foreground mt-1">{route.travelTips.bestSeason}</p>
                      </div>
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold text-sm">Recommended Duration</h4>
                        <p className="text-sm text-muted-foreground mt-1">{route.travelTips.recommendedDuration}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-2">Things to Carry</h4>
                      <ul className="grid gap-2">
                        {route.travelTips.thingsToCarry.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <TreePine className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-2">Pro Tips</h4>
                      <ul className="grid gap-2">
                        {route.travelTips.additionalTips.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <Lightbulb className="h-4 w-4 text-secondary flex-shrink-0 mt-0.5" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Button onClick={scrollToBooking} size="lg" className="w-full">
                  <Phone className="mr-2 h-4 w-4" /> Book Your Trip to {route.to}
                </Button>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default RouteDetailModal;
