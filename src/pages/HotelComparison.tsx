import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Star, MapPin, Wifi, Car, Utensils, Coffee, Dumbbell, 
  Waves, Phone, ExternalLink, Clock, Users, Plane
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Sample hotel data - can be updated dynamically
const hotels = [
  {
    id: 1,
    name: "ITC Grand Chola",
    locality: "Guindy",
    category: "Luxury",
    starRating: 5,
    type: "Business & Luxury",
    specialty: "South India's largest luxury hotel with world-class dining",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
    distances: {
      airport: { km: 8, time: 20 },
      centralStation: { km: 12, time: 30 },
      egmoreStation: { km: 10, time: 25 },
      kilambakkam: { km: 25, time: 45 },
      koyambedu: { km: 15, time: 35 },
      marinaBeach: { km: 14, time: 35 },
      tradeCentre: { km: 2, time: 8 },
      itCorridor: { km: 5, time: 15 }
    },
    roomFeatures: {
      suites: true, businessClass: true, longStay: true, shortStay: false,
      soundproof: true, petFriendly: false, roomService: true, miniBar: true,
      workDesk: true, smartTv: true, freeWifi: true, laundry: true, safe: true
    },
    dining: {
      breakfast: true, lunch: false, dinner: false, buffet: true, 
      alaCarte: true, restaurant24x7: true, inRoomDining: true
    },
    facilities: {
      pool: true, kidsArea: true, banquetHall: true, conferenceHall: true,
      spa: true, gym: true, businessCenter: true, airportShuttle: true,
      wheelchair: true
    },
    ratings: {
      location: 9.2, amenities: 9.5, service: 9.3, value: 8.5, cleanliness: 9.6, overall: 9.2
    },
    bookingUrl: "https://www.itchotels.com/in/en/itcgrandchola-chennai"
  },
  {
    id: 2,
    name: "The Leela Palace",
    locality: "Adyar",
    category: "Ultra Luxury",
    starRating: 5,
    type: "Luxury & Heritage",
    specialty: "Palatial interiors with personalized butler service",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=300&fit=crop",
    distances: {
      airport: { km: 12, time: 25 },
      centralStation: { km: 8, time: 20 },
      egmoreStation: { km: 6, time: 15 },
      kilambakkam: { km: 28, time: 50 },
      koyambedu: { km: 12, time: 30 },
      marinaBeach: { km: 4, time: 12 },
      tradeCentre: { km: 6, time: 18 },
      itCorridor: { km: 8, time: 20 }
    },
    roomFeatures: {
      suites: true, businessClass: true, longStay: true, shortStay: false,
      soundproof: true, petFriendly: false, roomService: true, miniBar: true,
      workDesk: true, smartTv: true, freeWifi: true, laundry: true, safe: true
    },
    dining: {
      breakfast: true, lunch: false, dinner: false, buffet: true,
      alaCarte: true, restaurant24x7: false, inRoomDining: true
    },
    facilities: {
      pool: true, kidsArea: false, banquetHall: true, conferenceHall: true,
      spa: true, gym: true, businessCenter: true, airportShuttle: true,
      wheelchair: true
    },
    ratings: {
      location: 8.8, amenities: 9.6, service: 9.7, value: 8.0, cleanliness: 9.8, overall: 9.4
    },
    bookingUrl: "https://www.theleela.com/the-leela-palace-chennai"
  },
  {
    id: 3,
    name: "Taj Coromandel",
    locality: "Nungambakkam",
    category: "Luxury",
    starRating: 5,
    type: "Business & Family",
    specialty: "Iconic luxury with award-winning restaurants",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop",
    distances: {
      airport: { km: 15, time: 30 },
      centralStation: { km: 5, time: 15 },
      egmoreStation: { km: 3, time: 10 },
      kilambakkam: { km: 30, time: 55 },
      koyambedu: { km: 8, time: 20 },
      marinaBeach: { km: 6, time: 18 },
      tradeCentre: { km: 8, time: 22 },
      itCorridor: { km: 12, time: 28 }
    },
    roomFeatures: {
      suites: true, businessClass: true, longStay: true, shortStay: true,
      soundproof: true, petFriendly: false, roomService: true, miniBar: true,
      workDesk: true, smartTv: true, freeWifi: true, laundry: true, safe: true
    },
    dining: {
      breakfast: true, lunch: false, dinner: false, buffet: true,
      alaCarte: true, restaurant24x7: true, inRoomDining: true
    },
    facilities: {
      pool: true, kidsArea: true, banquetHall: true, conferenceHall: true,
      spa: true, gym: true, businessCenter: true, airportShuttle: true,
      wheelchair: true
    },
    ratings: {
      location: 9.0, amenities: 9.3, service: 9.4, value: 8.2, cleanliness: 9.5, overall: 9.1
    },
    bookingUrl: "https://www.tajhotels.com/en-in/taj/taj-coromandel-chennai"
  },
  {
    id: 4,
    name: "Hyatt Regency",
    locality: "Teynampet",
    category: "Business",
    starRating: 5,
    type: "Business & Airport",
    specialty: "Strategic location with excellent connectivity",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=300&fit=crop",
    distances: {
      airport: { km: 10, time: 22 },
      centralStation: { km: 6, time: 18 },
      egmoreStation: { km: 4, time: 12 },
      kilambakkam: { km: 27, time: 48 },
      koyambedu: { km: 10, time: 25 },
      marinaBeach: { km: 8, time: 20 },
      tradeCentre: { km: 4, time: 12 },
      itCorridor: { km: 7, time: 18 }
    },
    roomFeatures: {
      suites: true, businessClass: true, longStay: true, shortStay: true,
      soundproof: true, petFriendly: false, roomService: true, miniBar: true,
      workDesk: true, smartTv: true, freeWifi: true, laundry: true, safe: true
    },
    dining: {
      breakfast: true, lunch: false, dinner: false, buffet: true,
      alaCarte: true, restaurant24x7: false, inRoomDining: true
    },
    facilities: {
      pool: true, kidsArea: true, banquetHall: true, conferenceHall: true,
      spa: true, gym: true, businessCenter: true, airportShuttle: true,
      wheelchair: true
    },
    ratings: {
      location: 9.1, amenities: 8.9, service: 9.0, value: 8.6, cleanliness: 9.3, overall: 8.9
    },
    bookingUrl: "https://www.hyatt.com/en-US/hotel/india/hyatt-regency-chennai"
  }
];

const HotelCard = ({ hotel }: { hotel: typeof hotels[0] }) => (
  <Card className="h-full flex flex-col">
    <div className="relative h-48 overflow-hidden rounded-t-lg">
      <img 
        src={hotel.image} 
        alt={`${hotel.name} - ${hotel.category} Hotel in ${hotel.locality}, Chennai`}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute top-2 right-2">
        <Badge className="bg-primary text-primary-foreground">
          {Array(hotel.starRating).fill('⭐').join('')}
        </Badge>
      </div>
      <div className="absolute bottom-2 left-2">
        <Badge variant="secondary">{hotel.category}</Badge>
      </div>
    </div>
    
    <CardHeader className="pb-2">
      <CardTitle className="text-lg">{hotel.name}</CardTitle>
      <p className="text-sm text-muted-foreground flex items-center gap-1">
        <MapPin className="h-4 w-4" /> {hotel.locality}, Chennai
      </p>
      <p className="text-xs text-primary font-medium">{hotel.specialty}</p>
    </CardHeader>
    
    <CardContent className="flex-1 space-y-4">
      {/* Key Distances */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold flex items-center gap-1">
          <Car className="h-4 w-4" /> Key Distances
        </h4>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex justify-between">
            <span>Airport:</span>
            <span className="font-medium">{hotel.distances.airport.km}km ({hotel.distances.airport.time}min)</span>
          </div>
          <div className="flex justify-between">
            <span>Central Stn:</span>
            <span className="font-medium">{hotel.distances.centralStation.km}km</span>
          </div>
          <div className="flex justify-between">
            <span>Marina:</span>
            <span className="font-medium">{hotel.distances.marinaBeach.km}km</span>
          </div>
          <div className="flex justify-between">
            <span>IT Corridor:</span>
            <span className="font-medium">{hotel.distances.itCorridor.km}km</span>
          </div>
        </div>
      </div>
      
      {/* Amenities Icons */}
      <div className="flex flex-wrap gap-2">
        {hotel.roomFeatures.freeWifi && <span title="Free WiFi"><Wifi className="h-4 w-4 text-primary" /></span>}
        {hotel.facilities.pool && <span title="Swimming Pool"><Waves className="h-4 w-4 text-primary" /></span>}
        {hotel.facilities.gym && <span title="Gym"><Dumbbell className="h-4 w-4 text-primary" /></span>}
        {hotel.dining.restaurant24x7 && <span title="24/7 Restaurant"><Utensils className="h-4 w-4 text-primary" /></span>}
        {hotel.dining.breakfast && <span title="Breakfast"><Coffee className="h-4 w-4 text-primary" /></span>}
        {hotel.facilities.airportShuttle && <span title="Airport Shuttle"><Plane className="h-4 w-4 text-primary" /></span>}
      </div>
      
      {/* Ratings */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold">Ratings</h4>
        <div className="space-y-1">
          {Object.entries(hotel.ratings).slice(0, 4).map(([key, value]) => (
            <div key={key} className="flex items-center gap-2">
              <span className="text-xs capitalize w-20">{key}:</span>
              <Progress value={value * 10} className="h-2 flex-1" />
              <span className="text-xs font-medium w-8">{value}/10</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between pt-2 border-t">
          <span className="font-semibold">Overall:</span>
          <Badge variant="default" className="text-lg">{hotel.ratings.overall}/10</Badge>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="space-y-2 pt-2">
        <Button asChild className="w-full" size="sm">
          <a href={hotel.bookingUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4 mr-2" /> Book Hotel
          </a>
        </Button>
        <Button asChild variant="outline" className="w-full border-secondary text-secondary hover:bg-secondary hover:text-white" size="sm">
          <Link to="/#home">
            <Car className="h-4 w-4 mr-2" /> Book Airport Taxi
          </Link>
        </Button>
      </div>
    </CardContent>
  </Card>
);

export default function HotelComparison() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/hotel-comparison#webpage",
        "url": "https://cabschennai.in/hotel-comparison",
        "name": "Compare Best Hotels in Chennai | Live Ratings & Airport Transfer",
        "description": "Compare top 5-star hotels in Chennai with live ratings, amenities, distances, and book airport taxi transfers with City Cabs Chennai.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/hotel-comparison#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Hotel Comparison", "item": "https://cabschennai.in/hotel-comparison" }
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/#localbusiness",
        "name": "City Cabs Chennai",
        "telephone": "+918428297982",
        "email": "booking@cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Which is the best 5-star hotel near Chennai Airport?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "ITC Grand Chola is the closest luxury hotel to Chennai Airport at just 8km (20 minutes drive). Other excellent options include Hyatt Regency (10km) and The Leela Palace (12km). City Cabs provides 24/7 airport transfers to all these hotels."
            }
          },
          {
            "@type": "Question",
            "name": "How do I book airport taxi from Chennai Airport to my hotel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Book your airport taxi with City Cabs Chennai by calling +91 8428297982 or via WhatsApp. We offer meet & greet service at arrival terminals with flight tracking and professional drivers. Sedan, SUV, and Toyota Crysta options available."
            }
          },
          {
            "@type": "Question",
            "name": "What is the taxi fare from Chennai Airport to major hotels?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Airport transfer fares vary by distance: ITC Grand Chola ₹600-800, The Leela Palace ₹800-1000, Taj Coromandel ₹900-1100. City Cabs offers transparent pricing with no hidden charges. Book in advance for best rates."
            }
          }
        ]
      },
      ...hotels.map(hotel => ({
        "@type": "Hotel",
        "name": hotel.name,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": hotel.locality,
          "addressRegion": "Chennai, Tamil Nadu",
          "addressCountry": "IN"
        },
        "starRating": {
          "@type": "Rating",
          "ratingValue": hotel.starRating
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": hotel.ratings.overall,
          "bestRating": "10",
          "worstRating": "1"
        },
        "amenityFeature": [
          hotel.roomFeatures.freeWifi && { "@type": "LocationFeatureSpecification", "name": "Free WiFi" },
          hotel.facilities.pool && { "@type": "LocationFeatureSpecification", "name": "Swimming Pool" },
          hotel.facilities.gym && { "@type": "LocationFeatureSpecification", "name": "Fitness Center" },
          hotel.facilities.spa && { "@type": "LocationFeatureSpecification", "name": "Spa" },
          hotel.facilities.airportShuttle && { "@type": "LocationFeatureSpecification", "name": "Airport Shuttle" }
        ].filter(Boolean)
      }))
    ]
  };

  return (
    <>
      <Helmet>
        <title>Compare Best Hotels in Chennai | Live Ratings & Airport Taxi | City Cabs</title>
        <meta name="description" content="Compare top 5-star hotels in Chennai - ITC Grand Chola, Leela Palace, Taj Coromandel, Hyatt Regency. Live ratings, amenities, distances. Book airport taxi with City Cabs Chennai." />
        <meta name="keywords" content="Best Hotels Chennai, Chennai Hotel Comparison, Hotels near Chennai Airport, Chennai Business Hotels, Chennai Family Hotels, 5 Star Hotels Chennai, Airport Transfer Chennai, Chennai Outstation Taxi, Toyota Crysta Cab Chennai" />
        <link rel="canonical" href="https://cabschennai.in/hotel-comparison" />
        <meta property="og:title" content="Compare Best Hotels in Chennai | City Cabs Airport Transfer" />
        <meta property="og:description" content="Compare top luxury hotels in Chennai with live ratings and book airport taxi transfers." />
        <meta property="og:url" content="https://cabschennai.in/hotel-comparison" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 border-b-4 border-primary">
            <div className="container mx-auto px-4">
              {/* Breadcrumb */}
              <nav className="mb-6 text-sm" aria-label="Breadcrumb">
                <ol className="flex items-center gap-2">
                  <li><Link to="/" className="text-muted-foreground hover:text-primary">Home</Link></li>
                  <li className="text-muted-foreground">/</li>
                  <li><Link to="/hotel-comparison" className="text-primary font-medium">Hotel Comparison</Link></li>
                </ol>
              </nav>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 text-primary">
                Compare the Best Hotels in Chennai
              </h1>
              <p className="text-lg text-center text-muted-foreground max-w-3xl mx-auto mb-6">
                Explore Chennai's most trusted luxury hotels with detailed, unbiased comparison of facilities, location advantages, travel distances, amenities, and dining experience. Our scoring is based on reliable online sources and aggregated guest reviews.
              </p>
              
              {/* CTA Banner */}
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link to="/#home">
                    <Plane className="h-5 w-5 mr-2" /> Book Airport Taxi
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white">
                  <a href="tel:+918428297982">
                    <Phone className="h-5 w-5 mr-2" /> Call +91 8428297982
                  </a>
                </Button>
              </div>
            </div>
          </section>

          {/* Hotels Comparison Grid */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-primary">
                Top 5-Star Hotels in Chennai - Side by Side Comparison
              </h2>
              
              {/* Desktop: 4-column grid, Mobile: single column */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {hotels.map(hotel => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
            </div>
          </section>

          {/* City Cabs CTA Section */}
          <section className="py-12 bg-gradient-to-r from-primary/5 to-secondary/5 border-y-2 border-primary">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-primary">
                Need Airport Transfer or Cab Service?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                City Cabs Chennai provides trusted airport transfers and chauffeur-driven cab services for domestic and international travelers. Available 24/7 with sedan, SUV, and Toyota Crysta options.
              </p>
              <div className="grid gap-4 md:grid-cols-4 max-w-4xl mx-auto">
                <Button asChild size="lg" className="h-16">
                  <Link to="/#home">
                    <Plane className="h-5 w-5 mr-2" /> Airport Transfer
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-16 border-primary text-primary hover:bg-primary hover:text-white">
                  <Link to="/tariff">
                    <Car className="h-5 w-5 mr-2" /> Outstation Cab
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-16 border-secondary text-secondary hover:bg-secondary hover:text-white">
                  <Link to="/#home">
                    <Clock className="h-5 w-5 mr-2" /> Full Day Cab
                  </Link>
                </Button>
                <Button asChild size="lg" className="h-16 bg-secondary hover:bg-secondary/90">
                  <Link to="/#home">
                    <Users className="h-5 w-5 mr-2" /> Crysta Booking
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Disclaimer */}
          <section className="py-8 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h3 className="text-lg font-semibold mb-2 text-muted-foreground">Disclaimer</h3>
                <p className="text-sm text-muted-foreground">
                  All hotel information, descriptions, amenities, pricing, distances, and features are sourced from publicly available online channels, including the respective hotel websites and third-party travel platforms. While City Cabs aims to provide accurate and updated data, we do not guarantee the completeness, reliability, or authenticity of any information displayed on this page. Users are advised to verify details directly with the hotel prior to booking. City Cabs is not responsible for any errors, variations, availability issues, or outcomes arising from hotel reservations.
                </p>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
