import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Car, MapPin, Clock, IndianRupee } from "lucide-react";

const Tariff = () => {
  const tariffSchema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "name": "City Cab Outstation Chennai Tariff",
    "description": "Affordable outstation cab tariff from Chennai - One way drop, Round trip, Airport transfer, Local packages",
    "priceRange": "₹₹",
    "areaServed": "Chennai and South India"
  };

  return (
    <>
      <Helmet>
        <title>Chennai Outstation Cab Tariff 2025 | One Way & Round Trip Taxi Rates</title>
        <meta name="description" content="City Cab Outstation Chennai tariff for one-way drop, round trip, airport transfer, local packages, tour & pilgrim services. Affordable rates starting ₹13/km." />
        <meta name="keywords" content="Chennai one way cab tariff, outstation taxi rates Chennai, Chennai to outstation cab price, affordable drop taxi Chennai, Chennai airport taxi fare, round trip cab tariff" />
        <script type="application/ld+json">
          {JSON.stringify(tariffSchema)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12 mt-16">
          <div className="container px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
              City Cab Outstation <span className="text-primary">Tariff</span>
            </h1>
            <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto" style={{ textAlign: 'justify' }}>
              Welcome to City Cab Outstation Chennai's comprehensive tariff page. We offer transparent, competitive pricing for all types of cab services including airport transfers, local Chennai packages, outstation one-way drops, round trip services, tour packages, and pilgrim packages. Our rates are designed to provide maximum value while maintaining premium service quality.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="container px-4 py-12">
          {/* Airport / Railway Transfer */}
          <Card className="mb-8">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Airport / Railway Station Transfer
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-6 mb-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Sedan</h3>
                  <p className="text-2xl font-bold">₹900 - ₹1,200</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Premium Sedan</h3>
                  <p className="text-2xl font-bold">₹1,200 - ₹1,500</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">SUV/MUV</h3>
                  <p className="text-2xl font-bold">₹1,800 - ₹2,200</p>
                </div>
              </div>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                Our airport and railway station transfer services are specifically designed for travelers who need urgent, on-time pick-ups and drops. We monitor flight and train schedules to ensure punctual service. This tariff includes pick-up from any location in Chennai to Chennai Airport (MAA) or major railway stations like Chennai Central, Chennai Egmore, and Tambaram. The service is ideal for business travelers, families, and individuals who value time and reliability. Our professional drivers ensure safe handling of luggage and provide meet-and-greet services at airports.
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                <strong>Who is this suitable for?</strong> Business travelers, families with luggage, tourists arriving in Chennai, and anyone needing reliable point-to-point airport or railway station transfers.
              </p>
            </CardContent>
          </Card>

          {/* Local Chennai */}
          <Card className="mb-8">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-6 w-6 text-primary" />
                Local Chennai (8 Hours / 80 Km)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Sedan</h3>
                  <p className="text-2xl font-bold">₹2,200 - ₹2,500</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">SUV/MUV</h3>
                  <p className="text-2xl font-bold">₹3,200 - ₹3,800</p>
                </div>
              </div>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                The local Chennai package is perfect for a full day of city use spanning 8 hours and covering up to 80 kilometers. This package is ideal for attending multiple business meetings across the city, running errands at various locations, shopping trips to different malls and markets, or comprehensive Chennai city sightseeing covering temples, beaches, museums, and historical monuments. The driver will be at your disposal for the entire duration, allowing you to plan your itinerary flexibly. Multiple stops are included within the package limits, and our experienced drivers can also suggest popular local attractions if you're new to Chennai.
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                <strong>Who is this suitable for?</strong> Business professionals with multiple meetings, families on shopping trips, tourists exploring Chennai, corporate delegates, and anyone needing flexible city transportation for a full day.
              </p>
            </CardContent>
          </Card>

          {/* Outstation One-Way */}
          <Card className="mb-8">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Outstation One-Way Drop
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-6 mb-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Sedan</h3>
                  <p className="text-2xl font-bold">₹13 - ₹14/km</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Premium Sedan</h3>
                  <p className="text-2xl font-bold">₹15/km</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">SUV/MUV</h3>
                  <p className="text-2xl font-bold">₹18 - ₹19/km</p>
                </div>
              </div>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                Our outstation one-way drop service is the most economical option for intercity travel when you don't need a return journey. Pay only for the distance you travel from Chennai to your destination city without any mandatory return charges. This service is best suited for one-way relocations, single-direction business trips, students traveling to educational institutions, or tourists continuing their journey to another city. The fare is calculated per kilometer with minimum kilometer charges based on the specific route. Driver bata (daily allowance), toll charges, state permit fees, and parking charges are additional and will be calculated based on actual expenses incurred during the journey.
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                <strong>Who is this suitable for?</strong> Solo travelers, small families, students relocating, professionals on one-way business trips, and budget-conscious travelers who need point-to-point intercity drop service.
              </p>
            </CardContent>
          </Card>

          {/* Outstation Round Trip */}
          <Card className="mb-8">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Outstation Round Trip
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Sedan</h3>
                  <p className="text-2xl font-bold">₹12/km</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">SUV/MUV</h3>
                  <p className="text-2xl font-bold">₹16/km</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-2" style={{ textAlign: 'justify' }}>
                <strong>Minimum: 250 km per day</strong>
              </p>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                The outstation round trip service is perfect for families and business travelers who want to use the same cab for both onward and return journeys. This package offers better value compared to one-way trips when you need return transportation. Ideal for 2-day or 3-day family vacation trips, weekend getaways, business visits with return on the same day or next day, and multi-city tours covering several destinations before returning to Chennai. The same driver stays with you throughout the trip, providing consistency and building familiarity. The minimum billing is 250 kilometers per day, which typically covers most round trip scenarios. Driver bata (overnight stay and food allowance) is included for multi-day trips. Additional charges apply for toll, parking, and interstate permits.
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                <strong>Who is this suitable for?</strong> Families planning weekend trips, business travelers with return journeys, groups visiting multiple cities, tourists on 2-3 day tours, and anyone preferring the same cab and driver for round trip convenience.
              </p>
            </CardContent>
          </Card>

          {/* Tour Packages */}
          <Card className="mb-8">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Tour Packages
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4" style={{ textAlign: 'justify' }}>
                We offer specialized tour packages to popular tourist destinations around Chennai and Tamil Nadu. Our tour packages are designed to cover the most scenic and culturally rich locations, providing you with a comprehensive travel experience. Popular destinations include:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Mahabalipuram:</strong> Ancient rock-cut temples and beach</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Pondicherry:</strong> French colonial architecture and beaches</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Vellore:</strong> Vellore Fort and Golden Temple</span>
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Kanchipuram:</strong> City of thousand temples</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Yelagiri:</strong> Hill station and trekking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Kodaikanal:</strong> Princess of Hill Stations</span>
                  </li>
                </ul>
              </div>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                Tour packages can be customized based on your preferences and can be charged either on a per-kilometer basis or as a fixed package rate depending on the itinerary. These packages are perfect for family outings, group tours, school or college educational trips, and photography enthusiasts. Our drivers are familiar with the routes and can guide you to the best viewpoints, local eateries, and hidden gems at each destination.
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                <strong>Who is this suitable for?</strong> Families seeking sightseeing experiences, groups of friends on adventure trips, photographers, history enthusiasts, and tourists wanting comprehensive guided tours.
              </p>
            </CardContent>
          </Card>

          {/* Pilgrim Packages */}
          <Card className="mb-8">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Pilgrim Packages
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4" style={{ textAlign: 'justify' }}>
                City Cab Outstation offers dedicated pilgrim packages to major religious destinations across South India. We understand the spiritual significance of these journeys and ensure comfortable, respectful, and punctual service. Our pilgrim packages include visits to:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Tirupati:</strong> Lord Venkateswara Temple</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Rameswaram:</strong> Ramanathaswamy Temple</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Madurai:</strong> Meenakshi Amman Temple</span>
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Velankanni:</strong> Basilica of Our Lady of Good Health</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Palani:</strong> Murugan Temple</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Kumbakonam:</strong> Temple town</span>
                  </li>
                </ul>
              </div>
              <p className="text-muted-foreground mb-4" style={{ textAlign: 'justify' }}>
                Our pilgrim packages are designed keeping in mind the needs of devotees, including early morning departures for temple visits, waiting time at temples, and accommodation of multiple family members or groups. We offer spacious vehicles suitable for elderly passengers and ensure respectful, patient service throughout the journey. Packages can be customized for single-day, two-day, or multi-day pilgrim tours covering multiple temples.
              </p>
              <div className="bg-primary/10 p-4 rounded-lg">
                <p className="text-center font-semibold text-primary mb-2">
                  For exact fare and customized pilgrim packages:
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                    <Phone className="mr-2 h-4 w-4" />
                    Call +91 84282 97982
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp Now
                  </Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4 italic">
                <strong>Who is this suitable for?</strong> Devotees visiting temples, elderly pilgrims needing comfortable transport, families on spiritual journeys, and groups organizing religious tours.
              </p>
            </CardContent>
          </Card>

          {/* Important Notes */}
          <Card className="mb-8 border-primary/30">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
              <CardTitle className="text-primary">Important Terms & Conditions</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>All fares mentioned are base rates. Additional charges apply for toll gates, parking fees, interstate permit charges, and hill station entry fees wherever applicable.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Tariff may vary based on specific route, travel date (peak season/festive days), vehicle availability, and vehicle model chosen.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Driver bata (daily allowance) is charged at ₹400-500 per day for outstation trips where the driver needs overnight accommodation.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>For one-way trips, minimum kilometer charges may apply based on the destination to cover return fuel costs.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>GST (Goods and Services Tax) is applicable as per government regulations and will be added to the final billing amount.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Night surcharge (10-20%) may apply for bookings between 10 PM to 6 AM depending on the service type.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>We accept multiple payment methods including cash, UPI, credit/debit cards, and all major digital wallets for your convenience.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>For accurate quotations tailored to your specific requirements, please contact our customer service team with your journey details.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center space-y-6 py-8">
            <h2 className="text-2xl md:text-3xl font-bold">
              Ready to Book Your Cab?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto" style={{ textAlign: 'justify' }}>
              Get in touch with us for personalized quotes and immediate booking confirmation. Our customer service team is available 24/7 to assist you with all your transportation needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <Phone className="mr-2 h-5 w-5" />
                Call Now: +91 84282 97982
              </Button>
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us
              </Button>
            </div>
            <div className="flex gap-4 justify-center mt-6">
              <a href="/booking" className="text-primary hover:underline font-medium">
                Book Online →
              </a>
              <a href="/contact" className="text-primary hover:underline font-medium">
                Contact Us →
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Tariff;
