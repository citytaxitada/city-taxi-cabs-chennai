import { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Star, MapPin, Wifi, Car, Utensils, Coffee, Dumbbell, 
  Waves, Phone, ExternalLink, Clock, Users, Plane, Train,
  Building2, ShoppingBag, Bed, Briefcase, Heart, Search,
  Check, X, Baby, Dog, Accessibility, Tv, Shield, Wind,
  UtensilsCrossed, Music, Sparkles, GraduationCap, Shirt
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { HotelSearchAutocomplete } from '@/components/HotelSearchAutocomplete';

// Comprehensive hotel data with all amenities
const hotels = [
  {
    id: 1,
    name: "ITC Grand Chola",
    locality: "Guindy",
    category: "Luxury",
    starRating: 5,
    type: "Business & Luxury",
    specialty: "South India's largest luxury hotel with world-class dining and LEED Platinum certification",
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
    malls: {
      phoenixMarketCity: { km: 8, time: 20 },
      expressAvenue: { km: 10, time: 25 },
      vrChennai: { km: 12, time: 28 },
      forumVijaya: { km: 4, time: 12 }
    },
    roomFeatures: {
      suiteStyles: true,
      roomOccupancy: "2-4 guests",
      refreshingRoom6hr: true,
      refreshingRoom12hr: true,
      businessClass: true,
      longStay: true,
      cityView: true,
      seaView: false,
      soundproof: true,
      petFriendly: false,
      disabledFriendly: true,
      roomService24x7: true,
      miniBar: true,
      workDesk: true,
      smartTv: true,
      freeWifi: true,
      laundry: true,
      ironing: true,
      inRoomSafe: true
    },
    dining: {
      breakfast: true,
      lunch: false,
      dinner: false,
      freeLaundryInsteadMeals: false,
      fbCredits: true,
      restaurantInside: true,
      buffet: true,
      alaCarte: true,
      bar24x7: true,
      dailyEvents: true,
      cafeLounge: true,
      inRoomDining: true
    },
    facilities: {
      pool: true,
      poolFreeAccess: true,
      kidsArea: true,
      diningHall: true,
      banquetHall: true,
      banquetCapacity: "2000 guests",
      freeMeetingRoom: false,
      conferenceHall: true,
      projectorAudio: true,
      marriageSupport: true,
      weddingCoordinator: true,
      discotheque: false,
      spa: true,
      sauna: true,
      gym: true,
      businessCenter: true,
      lostFound: true,
      airportShuttle: true,
      wheelchair: true
    },
    services: {
      airportTransfer: true,
      guidedTours: true,
      localTravelDesk: true,
      foreignExchange: true,
      doctorOnCall: true,
      vipCheckIn: true,
      expressCheckOut: true,
      earlyLateCheckout: true,
      luggageStorage: true
    },
    business: {
      corporateDesk: true,
      workstations: true,
      conferenceRooms: true,
      hybridMeetingRooms: true,
      avSupport: true,
      boardRoom: true,
      eventCatering: true
    },
    wedding: {
      marriageSupport: true,
      banquetCapacity: "2000 guests",
      decorationSupport: true,
      bridalSuite: true,
      photographySupport: true,
      cateringPackages: true,
      weddingCoordinator: true
    },
    ratings: {
      location: 9.2,
      amenities: 9.5,
      service: 9.3,
      value: 8.5,
      cleanliness: 9.6,
      overall: 9.2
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
    specialty: "Palatial interiors with personalized butler service and royal Indian hospitality",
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
    malls: {
      phoenixMarketCity: { km: 6, time: 15 },
      expressAvenue: { km: 3, time: 10 },
      vrChennai: { km: 5, time: 12 },
      forumVijaya: { km: 8, time: 20 }
    },
    roomFeatures: {
      suiteStyles: true,
      roomOccupancy: "2-4 guests",
      refreshingRoom6hr: false,
      refreshingRoom12hr: false,
      businessClass: true,
      longStay: true,
      cityView: true,
      seaView: true,
      soundproof: true,
      petFriendly: false,
      disabledFriendly: true,
      roomService24x7: true,
      miniBar: true,
      workDesk: true,
      smartTv: true,
      freeWifi: true,
      laundry: true,
      ironing: true,
      inRoomSafe: true
    },
    dining: {
      breakfast: true,
      lunch: false,
      dinner: false,
      freeLaundryInsteadMeals: false,
      fbCredits: true,
      restaurantInside: true,
      buffet: true,
      alaCarte: true,
      bar24x7: false,
      dailyEvents: true,
      cafeLounge: true,
      inRoomDining: true
    },
    facilities: {
      pool: true,
      poolFreeAccess: true,
      kidsArea: false,
      diningHall: true,
      banquetHall: true,
      banquetCapacity: "1500 guests",
      freeMeetingRoom: false,
      conferenceHall: true,
      projectorAudio: true,
      marriageSupport: true,
      weddingCoordinator: true,
      discotheque: false,
      spa: true,
      sauna: true,
      gym: true,
      businessCenter: true,
      lostFound: true,
      airportShuttle: true,
      wheelchair: true
    },
    services: {
      airportTransfer: true,
      guidedTours: true,
      localTravelDesk: true,
      foreignExchange: true,
      doctorOnCall: true,
      vipCheckIn: true,
      expressCheckOut: true,
      earlyLateCheckout: true,
      luggageStorage: true
    },
    business: {
      corporateDesk: true,
      workstations: true,
      conferenceRooms: true,
      hybridMeetingRooms: true,
      avSupport: true,
      boardRoom: true,
      eventCatering: true
    },
    wedding: {
      marriageSupport: true,
      banquetCapacity: "1500 guests",
      decorationSupport: true,
      bridalSuite: true,
      photographySupport: true,
      cateringPackages: true,
      weddingCoordinator: true
    },
    ratings: {
      location: 8.8,
      amenities: 9.6,
      service: 9.7,
      value: 8.0,
      cleanliness: 9.8,
      overall: 9.4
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
    specialty: "Iconic luxury with award-winning restaurants and central location",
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
    malls: {
      phoenixMarketCity: { km: 10, time: 25 },
      expressAvenue: { km: 5, time: 15 },
      vrChennai: { km: 8, time: 20 },
      forumVijaya: { km: 6, time: 15 }
    },
    roomFeatures: {
      suiteStyles: true,
      roomOccupancy: "2-4 guests",
      refreshingRoom6hr: true,
      refreshingRoom12hr: true,
      businessClass: true,
      longStay: true,
      cityView: true,
      seaView: false,
      soundproof: true,
      petFriendly: false,
      disabledFriendly: true,
      roomService24x7: true,
      miniBar: true,
      workDesk: true,
      smartTv: true,
      freeWifi: true,
      laundry: true,
      ironing: true,
      inRoomSafe: true
    },
    dining: {
      breakfast: true,
      lunch: false,
      dinner: false,
      freeLaundryInsteadMeals: false,
      fbCredits: false,
      restaurantInside: true,
      buffet: true,
      alaCarte: true,
      bar24x7: true,
      dailyEvents: false,
      cafeLounge: true,
      inRoomDining: true
    },
    facilities: {
      pool: true,
      poolFreeAccess: true,
      kidsArea: true,
      diningHall: true,
      banquetHall: true,
      banquetCapacity: "1200 guests",
      freeMeetingRoom: false,
      conferenceHall: true,
      projectorAudio: true,
      marriageSupport: true,
      weddingCoordinator: true,
      discotheque: false,
      spa: true,
      sauna: true,
      gym: true,
      businessCenter: true,
      lostFound: true,
      airportShuttle: true,
      wheelchair: true
    },
    services: {
      airportTransfer: true,
      guidedTours: true,
      localTravelDesk: true,
      foreignExchange: true,
      doctorOnCall: true,
      vipCheckIn: true,
      expressCheckOut: true,
      earlyLateCheckout: true,
      luggageStorage: true
    },
    business: {
      corporateDesk: true,
      workstations: true,
      conferenceRooms: true,
      hybridMeetingRooms: false,
      avSupport: true,
      boardRoom: true,
      eventCatering: true
    },
    wedding: {
      marriageSupport: true,
      banquetCapacity: "1200 guests",
      decorationSupport: true,
      bridalSuite: true,
      photographySupport: true,
      cateringPackages: true,
      weddingCoordinator: true
    },
    ratings: {
      location: 9.0,
      amenities: 9.3,
      service: 9.4,
      value: 8.2,
      cleanliness: 9.5,
      overall: 9.1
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
    specialty: "Strategic location with excellent connectivity and modern amenities",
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
    malls: {
      phoenixMarketCity: { km: 7, time: 18 },
      expressAvenue: { km: 4, time: 12 },
      vrChennai: { km: 6, time: 15 },
      forumVijaya: { km: 5, time: 12 }
    },
    roomFeatures: {
      suiteStyles: true,
      roomOccupancy: "2-4 guests",
      refreshingRoom6hr: true,
      refreshingRoom12hr: true,
      businessClass: true,
      longStay: true,
      cityView: true,
      seaView: false,
      soundproof: true,
      petFriendly: false,
      disabledFriendly: true,
      roomService24x7: true,
      miniBar: true,
      workDesk: true,
      smartTv: true,
      freeWifi: true,
      laundry: true,
      ironing: true,
      inRoomSafe: true
    },
    dining: {
      breakfast: true,
      lunch: false,
      dinner: false,
      freeLaundryInsteadMeals: false,
      fbCredits: false,
      restaurantInside: true,
      buffet: true,
      alaCarte: true,
      bar24x7: false,
      dailyEvents: false,
      cafeLounge: true,
      inRoomDining: true
    },
    facilities: {
      pool: true,
      poolFreeAccess: true,
      kidsArea: true,
      diningHall: true,
      banquetHall: true,
      banquetCapacity: "800 guests",
      freeMeetingRoom: true,
      conferenceHall: true,
      projectorAudio: true,
      marriageSupport: true,
      weddingCoordinator: false,
      discotheque: false,
      spa: true,
      sauna: false,
      gym: true,
      businessCenter: true,
      lostFound: true,
      airportShuttle: true,
      wheelchair: true
    },
    services: {
      airportTransfer: true,
      guidedTours: false,
      localTravelDesk: true,
      foreignExchange: true,
      doctorOnCall: true,
      vipCheckIn: true,
      expressCheckOut: true,
      earlyLateCheckout: true,
      luggageStorage: true
    },
    business: {
      corporateDesk: true,
      workstations: true,
      conferenceRooms: true,
      hybridMeetingRooms: true,
      avSupport: true,
      boardRoom: true,
      eventCatering: true
    },
    wedding: {
      marriageSupport: true,
      banquetCapacity: "800 guests",
      decorationSupport: true,
      bridalSuite: false,
      photographySupport: false,
      cateringPackages: true,
      weddingCoordinator: false
    },
    ratings: {
      location: 9.1,
      amenities: 8.9,
      service: 9.0,
      value: 8.6,
      cleanliness: 9.3,
      overall: 8.9
    },
    bookingUrl: "https://www.hyatt.com/en-US/hotel/india/hyatt-regency-chennai"
  }
];

// Feature check component
const FeatureCheck = ({ value }: { value: boolean | string }) => {
  if (typeof value === 'string') {
    return <span className="text-xs font-medium text-primary">{value}</span>;
  }
  return value ? (
    <Check className="h-4 w-4 text-green-600" />
  ) : (
    <X className="h-4 w-4 text-red-400" />
  );
};

// Rating circle component
const RatingCircle = ({ value, label }: { value: number; label: string }) => {
  const color = value >= 9 ? 'text-green-600' : value >= 8 ? 'text-primary' : value >= 7 ? 'text-yellow-600' : 'text-red-500';
  const bgColor = value >= 9 ? 'bg-green-100' : value >= 8 ? 'bg-primary/10' : value >= 7 ? 'bg-yellow-100' : 'bg-red-100';
  
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`w-12 h-12 rounded-full ${bgColor} flex items-center justify-center`}>
        <span className={`text-sm font-bold ${color}`}>{value}</span>
      </div>
      <span className="text-[10px] text-muted-foreground capitalize">{label}</span>
    </div>
  );
};

export default function HotelComparison() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHotels, setSelectedHotels] = useState(hotels);
  const [activeTab, setActiveTab] = useState('overview');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Filter hotels based on search
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSelectedHotels(hotels);
    } else {
      const filtered = hotels.filter(hotel => 
        hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hotel.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hotel.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSelectedHotels(filtered.length > 0 ? filtered : hotels);
    }
  }, [searchQuery]);

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/hotel-comparison#webpage",
        "url": "https://cabschennai.in/hotel-comparison",
        "name": "Compare Best Hotels in Chennai | Live Ratings & Airport Transfer",
        "description": "Compare top 5-star hotels in Chennai with live ratings, amenities, distances to railway stations, malls, and book airport taxi transfers with City Cabs Chennai.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/hotel-comparison#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Hotels", "item": "https://cabschennai.in/hotel-comparison" }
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
            "name": "What is the distance from Chennai Central Railway Station to major hotels?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "From Chennai Central: Taj Coromandel is 5km (15 min), Hyatt Regency is 6km (18 min), The Leela Palace is 8km (20 min), ITC Grand Chola is 12km (30 min). City Cabs offers railway station pickup and drop services."
            }
          },
          {
            "@type": "Question",
            "name": "Which Chennai hotels are near shopping malls?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The Leela Palace is closest to Express Avenue Mall (3km). Forum Vijaya Mall is near ITC Grand Chola (4km). Phoenix MarketCity is accessible from all major hotels within 6-10km. VR Chennai Mall is 5-12km from central hotels."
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
        }
      }))
    ]
  };

  return (
    <>
      <Helmet>
        <title>Compare Best Hotels in Chennai | Railway Station & Mall Distances | City Cabs</title>
        <meta name="description" content="Compare top 5-star hotels in Chennai - ITC Grand Chola, Leela Palace, Taj Coromandel, Hyatt Regency. Distances to Central/Egmore Railway Stations, Phoenix Mall, Express Avenue. Book airport taxi with City Cabs." />
        <meta name="keywords" content="Best Hotels Chennai, Chennai Hotel Comparison, Hotels near Chennai Airport, Hotels near Chennai Central Railway Station, Hotels near Phoenix Mall Chennai, Chennai Business Hotels, 5 Star Hotels Chennai, Airport Transfer Chennai, Chennai Outstation Taxi" />
        <link rel="canonical" href="https://cabschennai.in/hotel-comparison" />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-8 md:py-12 border-b-4 border-primary">
            <div className="container mx-auto px-4">
              {/* Breadcrumb */}
              <nav className="mb-4 text-sm" aria-label="Breadcrumb">
                <ol className="flex items-center gap-2">
                  <li><Link to="/" className="text-muted-foreground hover:text-primary">Home</Link></li>
                  <li className="text-muted-foreground">/</li>
                  <li><span className="text-primary font-medium">Hotel Comparison</span></li>
                </ol>
              </nav>
              
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center mb-3 text-primary">
                Compare Best Hotels in Chennai
              </h1>
              <p className="text-sm md:text-lg text-center text-muted-foreground max-w-3xl mx-auto mb-6">
                Amenities, Distance to Railway Stations, Malls & Ratings. Choose the perfect stay with unbiased comparison. City Cabs provides Airport Transfer, Outstation Cab Service, and Local Full-Day Cabs.
              </p>

              {/* Google Places Hotel Search */}
              <div className="max-w-2xl mx-auto mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <HotelSearchAutocomplete 
                    placeholder="Search Hotel 1..."
                    onSelect={(hotel) => console.log('Hotel 1:', hotel)}
                  />
                  <HotelSearchAutocomplete 
                    placeholder="Search Hotel 2..."
                    onSelect={(hotel) => console.log('Hotel 2:', hotel)}
                  />
                  <HotelSearchAutocomplete 
                    placeholder="Search Hotel 3..."
                    onSelect={(hotel) => console.log('Hotel 3:', hotel)}
                  />
                  <HotelSearchAutocomplete 
                    placeholder="Search Hotel 4..."
                    onSelect={(hotel) => console.log('Hotel 4:', hotel)}
                  />
                </div>
                <p className="text-xs text-center text-muted-foreground mt-2">
                  🔍 Google Places API - Search hotels in Chennai & Tamil Nadu only
                </p>
              </div>
              
              {/* Quick Filter */}
              <div className="max-w-xl mx-auto mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Quick filter: ITC, Taj, Leela, Hyatt..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 h-10 text-sm"
                  />
                </div>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center gap-3">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link to="/#home">
                    <Plane className="h-5 w-5 mr-2" /> Book Airport Taxi
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white">
                  <Link to="/#home">
                    <Car className="h-5 w-5 mr-2" /> Full Day Cab
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  <Link to="/#home">
                    <Users className="h-5 w-5 mr-2" /> Toyota Crysta
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Tabs Navigation */}
          <section className="py-6 bg-muted/30 sticky top-16 z-30 border-b">
            <div className="container mx-auto px-4">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-5 h-auto">
                  <TabsTrigger value="overview" className="text-xs md:text-sm py-2">Overview</TabsTrigger>
                  <TabsTrigger value="rooms" className="text-xs md:text-sm py-2">Rooms</TabsTrigger>
                  <TabsTrigger value="dining" className="text-xs md:text-sm py-2">Dining</TabsTrigger>
                  <TabsTrigger value="business" className="text-xs md:text-sm py-2">Business</TabsTrigger>
                  <TabsTrigger value="wedding" className="text-xs md:text-sm py-2">Wedding</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </section>

          {/* Hotels Comparison Table */}
          <section className="py-8 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-xl md:text-2xl font-bold text-center mb-6 text-primary">
                Side-by-Side Hotel Comparison
              </h2>

              {/* Comparison Grid */}
              <div className="overflow-x-auto">
                <div className="min-w-[900px]">
                  {/* Hotel Headers */}
                  <div className="grid grid-cols-5 gap-3 mb-4">
                    <div className="font-semibold text-sm text-muted-foreground">Features</div>
                    {selectedHotels.map(hotel => (
                      <div key={hotel.id} className="text-center">
                        <img 
                          src={hotel.image} 
                          alt={hotel.name}
                          className="w-full h-24 object-cover rounded-lg mb-2"
                          loading="lazy"
                        />
                        <h3 className="font-bold text-sm">{hotel.name}</h3>
                        <p className="text-xs text-muted-foreground">{hotel.locality}</p>
                        <Badge className="mt-1 text-[10px]">
                          {'⭐'.repeat(hotel.starRating)}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  {/* Overview Tab Content */}
                  {activeTab === 'overview' && (
                    <>
                      {/* Ratings Row */}
                      <div className="bg-muted/30 rounded-lg p-3 mb-3">
                        <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                          <Star className="h-4 w-4 text-primary" /> Overall Ratings
                        </h4>
                        <div className="grid grid-cols-5 gap-3">
                          <div className="text-xs text-muted-foreground">Rating /10</div>
                          {selectedHotels.map(hotel => (
                            <div key={hotel.id} className="flex justify-center">
                              <RatingCircle value={hotel.ratings.overall} label="Overall" />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Distance to Railway Stations */}
                      <div className="bg-muted/30 rounded-lg p-3 mb-3">
                        <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                          <Train className="h-4 w-4 text-primary" /> Railway Station Distances
                        </h4>
                        <div className="space-y-2">
                          <div className="grid grid-cols-5 gap-3 text-xs">
                            <div className="text-muted-foreground">Central Station</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="text-center font-medium">
                                {hotel.distances.centralStation.km}km ({hotel.distances.centralStation.time}min)
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-5 gap-3 text-xs">
                            <div className="text-muted-foreground">Egmore Station</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="text-center font-medium">
                                {hotel.distances.egmoreStation.km}km ({hotel.distances.egmoreStation.time}min)
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Distance to Malls */}
                      <div className="bg-muted/30 rounded-lg p-3 mb-3">
                        <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                          <ShoppingBag className="h-4 w-4 text-primary" /> Nearby Malls
                        </h4>
                        <div className="space-y-2">
                          <div className="grid grid-cols-5 gap-3 text-xs">
                            <div className="text-muted-foreground">Phoenix MarketCity</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="text-center font-medium">
                                {hotel.malls.phoenixMarketCity.km}km ({hotel.malls.phoenixMarketCity.time}min)
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-5 gap-3 text-xs">
                            <div className="text-muted-foreground">Express Avenue</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="text-center font-medium">
                                {hotel.malls.expressAvenue.km}km ({hotel.malls.expressAvenue.time}min)
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-5 gap-3 text-xs">
                            <div className="text-muted-foreground">VR Chennai</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="text-center font-medium">
                                {hotel.malls.vrChennai.km}km ({hotel.malls.vrChennai.time}min)
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-5 gap-3 text-xs">
                            <div className="text-muted-foreground">Forum Vijaya Mall</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="text-center font-medium">
                                {hotel.malls.forumVijaya.km}km ({hotel.malls.forumVijaya.time}min)
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Key Distances */}
                      <div className="bg-muted/30 rounded-lg p-3 mb-3">
                        <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" /> Key Locations
                        </h4>
                        <div className="space-y-2">
                          <div className="grid grid-cols-5 gap-3 text-xs">
                            <div className="text-muted-foreground">Airport</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="text-center font-medium">
                                {hotel.distances.airport.km}km ({hotel.distances.airport.time}min)
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-5 gap-3 text-xs">
                            <div className="text-muted-foreground">Marina Beach</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="text-center font-medium">
                                {hotel.distances.marinaBeach.km}km ({hotel.distances.marinaBeach.time}min)
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-5 gap-3 text-xs">
                            <div className="text-muted-foreground">IT Corridor</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="text-center font-medium">
                                {hotel.distances.itCorridor.km}km ({hotel.distances.itCorridor.time}min)
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Quick Amenities */}
                      <div className="bg-muted/30 rounded-lg p-3">
                        <h4 className="font-semibold text-sm mb-3">Quick Amenities</h4>
                        <div className="space-y-2">
                          {[
                            { label: 'Free WiFi', key: 'freeWifi', icon: Wifi },
                            { label: 'Swimming Pool', key: 'pool', icon: Waves },
                            { label: 'Gym/Fitness', key: 'gym', icon: Dumbbell },
                            { label: 'Spa & Sauna', key: 'spa', icon: Sparkles },
                            { label: 'Airport Shuttle', key: 'airportShuttle', icon: Plane },
                          ].map(amenity => (
                            <div key={amenity.key} className="grid grid-cols-5 gap-3 text-xs items-center">
                              <div className="text-muted-foreground flex items-center gap-1">
                                <amenity.icon className="h-3 w-3" /> {amenity.label}
                              </div>
                              {selectedHotels.map(hotel => (
                                <div key={hotel.id} className="flex justify-center">
                                  <FeatureCheck value={(hotel.facilities as any)[amenity.key] || (hotel.roomFeatures as any)[amenity.key]} />
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Room Features Tab */}
                  {activeTab === 'rooms' && (
                    <div className="bg-muted/30 rounded-lg p-3">
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                        <Bed className="h-4 w-4 text-primary" /> Room Features
                      </h4>
                      <div className="space-y-2">
                        {[
                          { label: 'Suite Styles', key: 'suiteStyles' },
                          { label: 'Business Class', key: 'businessClass' },
                          { label: '6-Hour Room Rent', key: 'refreshingRoom6hr' },
                          { label: '12-Hour Room Rent', key: 'refreshingRoom12hr' },
                          { label: 'Long Stay Package', key: 'longStay' },
                          { label: 'City View', key: 'cityView' },
                          { label: 'Sea View', key: 'seaView' },
                          { label: 'Soundproof Rooms', key: 'soundproof' },
                          { label: 'Pet Friendly', key: 'petFriendly' },
                          { label: 'Disabled Friendly', key: 'disabledFriendly' },
                          { label: 'Room Service 24/7', key: 'roomService24x7' },
                          { label: 'Mini Bar', key: 'miniBar' },
                          { label: 'Work Desk', key: 'workDesk' },
                          { label: 'Smart TV', key: 'smartTv' },
                          { label: 'Free WiFi', key: 'freeWifi' },
                          { label: 'Laundry Service', key: 'laundry' },
                          { label: 'Ironing', key: 'ironing' },
                          { label: 'In-Room Safe', key: 'inRoomSafe' },
                        ].map(feature => (
                          <div key={feature.key} className="grid grid-cols-5 gap-3 text-xs items-center">
                            <div className="text-muted-foreground">{feature.label}</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="flex justify-center">
                                <FeatureCheck value={(hotel.roomFeatures as any)[feature.key]} />
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Dining Tab */}
                  {activeTab === 'dining' && (
                    <div className="bg-muted/30 rounded-lg p-3">
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                        <Utensils className="h-4 w-4 text-primary" /> Dining & Food Options
                      </h4>
                      <div className="space-y-2">
                        {[
                          { label: 'Complimentary Breakfast', key: 'breakfast' },
                          { label: 'Complimentary Lunch', key: 'lunch' },
                          { label: 'Complimentary Dinner', key: 'dinner' },
                          { label: 'Free Laundry Instead', key: 'freeLaundryInsteadMeals' },
                          { label: 'F&B Credits', key: 'fbCredits' },
                          { label: 'Restaurant Inside', key: 'restaurantInside' },
                          { label: 'Buffet Options', key: 'buffet' },
                          { label: 'A-la-Carte Options', key: 'alaCarte' },
                          { label: '24/7 Bar', key: 'bar24x7' },
                          { label: 'Daily Events/DJ', key: 'dailyEvents' },
                          { label: 'Cafe/Lounge', key: 'cafeLounge' },
                          { label: 'In-Room Dining', key: 'inRoomDining' },
                        ].map(feature => (
                          <div key={feature.key} className="grid grid-cols-5 gap-3 text-xs items-center">
                            <div className="text-muted-foreground">{feature.label}</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="flex justify-center">
                                <FeatureCheck value={(hotel.dining as any)[feature.key]} />
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Business Tab */}
                  {activeTab === 'business' && (
                    <div className="bg-muted/30 rounded-lg p-3">
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-primary" /> Business Travel Support
                      </h4>
                      <div className="space-y-2">
                        {[
                          { label: 'Corporate Booking Desk', key: 'corporateDesk' },
                          { label: 'Workstations', key: 'workstations' },
                          { label: 'Conference Rooms', key: 'conferenceRooms' },
                          { label: 'Hybrid Meeting Rooms', key: 'hybridMeetingRooms' },
                          { label: 'AV Support', key: 'avSupport' },
                          { label: 'Board Room', key: 'boardRoom' },
                          { label: 'Event Catering', key: 'eventCatering' },
                        ].map(feature => (
                          <div key={feature.key} className="grid grid-cols-5 gap-3 text-xs items-center">
                            <div className="text-muted-foreground">{feature.label}</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="flex justify-center">
                                <FeatureCheck value={(hotel.business as any)[feature.key]} />
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Wedding Tab */}
                  {activeTab === 'wedding' && (
                    <div className="bg-muted/30 rounded-lg p-3">
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                        <Heart className="h-4 w-4 text-primary" /> Wedding & Events
                      </h4>
                      <div className="space-y-2">
                        {[
                          { label: 'Marriage Function Support', key: 'marriageSupport' },
                          { label: 'Banquet Capacity', key: 'banquetCapacity' },
                          { label: 'Decoration Support', key: 'decorationSupport' },
                          { label: 'Bridal Suite', key: 'bridalSuite' },
                          { label: 'Photography Support', key: 'photographySupport' },
                          { label: 'Catering Packages', key: 'cateringPackages' },
                          { label: 'Wedding Coordinator', key: 'weddingCoordinator' },
                        ].map(feature => (
                          <div key={feature.key} className="grid grid-cols-5 gap-3 text-xs items-center">
                            <div className="text-muted-foreground">{feature.label}</div>
                            {selectedHotels.map(hotel => (
                              <div key={hotel.id} className="flex justify-center">
                                <FeatureCheck value={(hotel.wedding as any)[feature.key]} />
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Booking Buttons Row */}
                  <div className="grid grid-cols-5 gap-3 mt-4 pt-4 border-t">
                    <div className="font-semibold text-sm text-muted-foreground">Book Now</div>
                    {selectedHotels.map(hotel => (
                      <div key={hotel.id} className="space-y-2">
                        <Button asChild size="sm" className="w-full text-xs">
                          <a href={hotel.bookingUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3 w-3 mr-1" /> Book Hotel
                          </a>
                        </Button>
                        <Button asChild size="sm" variant="outline" className="w-full text-xs border-secondary text-secondary hover:bg-secondary hover:text-white">
                          <Link to="/#home">
                            <Car className="h-3 w-3 mr-1" /> Airport Taxi
                          </Link>
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* City Cabs CTA Section */}
          <section className="py-10 bg-gradient-to-r from-primary/5 to-secondary/5 border-y-2 border-primary">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-3 text-primary">
                Need Airport Transfer or Cab Service?
              </h2>
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto mb-6">
                City Cabs Chennai provides trusted airport transfers and chauffeur-driven cab services for domestic and international travelers. Available 24/7 with sedan, SUV, and Toyota Crysta options. On-time pickup guarantee.
              </p>
              <div className="grid gap-3 grid-cols-2 md:grid-cols-4 max-w-3xl mx-auto">
                <Button asChild size="lg" className="h-14">
                  <Link to="/#home">
                    <Plane className="h-4 w-4 mr-2" /> Airport Transfer
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-14 border-primary text-primary hover:bg-primary hover:text-white">
                  <Link to="/tariff">
                    <Car className="h-4 w-4 mr-2" /> Outstation Cab
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-14 border-secondary text-secondary hover:bg-secondary hover:text-white">
                  <Link to="/#home">
                    <Clock className="h-4 w-4 mr-2" /> Full Day Cab
                  </Link>
                </Button>
                <Button asChild size="lg" className="h-14 bg-secondary hover:bg-secondary/90">
                  <Link to="/#home">
                    <Users className="h-4 w-4 mr-2" /> Crysta Booking
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Disclaimer */}
          <section className="py-6 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h3 className="text-sm font-semibold mb-2 text-muted-foreground">Disclaimer</h3>
                <p className="text-xs text-muted-foreground">
                  All hotel information, descriptions, amenities, pricing, distances, and features are sourced from publicly available online channels, including the respective hotel websites and third-party travel platforms. While City Cabs aims to provide accurate and updated data, we do not guarantee the completeness, reliability, or authenticity of any information displayed on this page. Users are advised to verify details directly with the hotel prior to booking. City Cabs is not responsible for any errors, variations, availability issues, or outcomes arising from hotel reservations. City Cabs provides transportation services only and does not act as a hotel booking agent.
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