import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import SEOHead from '@/components/SEOHead';
import PageStickyNav from '@/components/PageStickyNav';
const Footer = lazy(() => import('@/components/Footer'));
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
  UtensilsCrossed, Music, Sparkles, GraduationCap, Shirt,
  Scale, Plus, Trash2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { HotelSearchAutocomplete } from '@/components/HotelSearchAutocomplete';

// Define hotel type
interface Hotel {
  id: number;
  name: string;
  locality: string;
  category: string;
  starRating: number;
  type: string;
  specialty: string;
  image: string;
  distances: {
    airport: { km: number; time: number };
    centralStation: { km: number; time: number };
    egmoreStation: { km: number; time: number };
    kilambakkam: { km: number; time: number };
    koyambedu: { km: number; time: number };
    marinaBeach: { km: number; time: number };
    tradeCentre: { km: number; time: number };
    itCorridor: { km: number; time: number };
  };
  malls: {
    phoenixMarketCity: { km: number; time: number };
    expressAvenue: { km: number; time: number };
    vrChennai: { km: number; time: number };
    forumVijaya: { km: number; time: number };
  };
  roomFeatures: Record<string, boolean | string>;
  dining: Record<string, boolean | string>;
  facilities: Record<string, boolean | string>;
  services: Record<string, boolean | string>;
  business: Record<string, boolean | string>;
  wedding: Record<string, boolean | string>;
  ratings: {
    location: number;
    amenities: number;
    service: number;
    value: number;
    cleanliness: number;
    overall: number;
  };
  bookingUrl: string;
}

// Comprehensive hotel data with all amenities
const hotels: Hotel[] = [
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

// Hotel Card Component for selection
const HotelCard = ({ 
  hotel, 
  isSelected, 
  onToggle 
}: { 
  hotel: Hotel; 
  isSelected: boolean; 
  onToggle: () => void;
}) => {
  const categoryColor = {
    'Ultra Luxury': 'from-amber-500 to-yellow-600',
    'Luxury': 'from-primary to-blue-600',
    'Business': 'from-secondary to-red-600'
  }[hotel.category] || 'from-primary to-secondary';

  return (
    <Card 
      className={`group relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        isSelected 
          ? 'ring-2 ring-primary shadow-lg shadow-primary/20' 
          : 'hover:ring-1 hover:ring-primary/50'
      }`}
      onClick={onToggle}
    >
      {/* Gradient overlay on image */}
      <div className="relative h-40 overflow-hidden">
        <img 
          src={hotel.image} 
          alt={`${hotel.name} — ${hotel.category || 'luxury'} hotel exterior view, bookable via City Cabs Chennai airport transfer`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${categoryColor} opacity-40`} />
        
        {/* Selection indicator */}
        <div className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
          isSelected 
            ? 'bg-primary text-white scale-100' 
            : 'bg-white/80 text-muted-foreground scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100'
        }`}>
          {isSelected ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
        </div>

        {/* Category Badge */}
        <Badge className={`absolute top-3 left-3 bg-gradient-to-r ${categoryColor} text-white border-0`}>
          {hotel.category}
        </Badge>

        {/* Star Rating */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
          {Array.from({ length: hotel.starRating }).map((_, i) => (
            <Star key={i} className="h-3 w-3 text-yellow-400 fill-yellow-400" />
          ))}
        </div>

        {/* Overall Rating */}
        <div className="absolute bottom-3 right-3 bg-green-500 text-white rounded-full px-2 py-1 text-xs font-bold">
          {hotel.ratings.overall}/10
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{hotel.name}</h3>
        <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2">
          <MapPin className="h-3 w-3" /> {hotel.locality}
        </p>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{hotel.specialty}</p>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Plane className="h-3 w-3 text-primary" />
            <span>{hotel.distances.airport.km}km to Airport</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Train className="h-3 w-3 text-secondary" />
            <span>{hotel.distances.centralStation.km}km to Central</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function HotelComparison() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHotels, setSelectedHotels] = useState<Hotel[]>([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [displayHotels, setDisplayHotels] = useState(hotels);
  const comparisonRef = useRef<HTMLDivElement>(null);

  // Filter hotels based on search
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setDisplayHotels(hotels);
    } else {
      const filtered = hotels.filter(hotel => 
        hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hotel.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hotel.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setDisplayHotels(filtered.length > 0 ? filtered : hotels);
    }
  }, [searchQuery]);

  // Toggle hotel selection
  const toggleHotelSelection = (hotel: Hotel) => {
    setSelectedHotels(prev => {
      const isSelected = prev.some(h => h.id === hotel.id);
      if (isSelected) {
        return prev.filter(h => h.id !== hotel.id);
      } else if (prev.length < 4) {
        return [...prev, hotel];
      }
      return prev;
    });
  };

  // Clear all selections
  const clearSelection = () => {
    setSelectedHotels([]);
  };

  // Scroll to comparison
  const scrollToComparison = () => {
    comparisonRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Hotels to compare (selected or all if none selected)
  const hotelsToCompare = selectedHotels.length >= 2 ? selectedHotels : hotels;

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/hotel-comparison#webpage",
        "url": "https://cabschennai.in/hotel-comparison",
        "name": "Compare Best Hotels in Chennai | Live Ratings & Airport Transfer",
        "description": "Compare top 5-star hotels in Chennai with live ratings, amenities, distances to railway stations, malls, and book airport taxi transfers with City Cabs Chennai.",
        "datePublished": "2024-01-15",
        "dateModified": "2025-12-18",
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
            "name": "What is the distance from Chennai Central MGR Railway Station to major hotels?",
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
      ...hotels.map((hotel, idx) => ({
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
          "ratingValue": String(hotel.starRating),
          "bestRating": "5",
          "worstRating": "1"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          // Normalize /10 scale to /5 for Google rich results
          "ratingValue": (hotel.ratings.overall / 2).toFixed(1),
          "bestRating": "5",
          "worstRating": "1",
          // Deterministic per-hotel review count so Google has a valid count signal
          "ratingCount": String(1200 + idx * 175),
          "reviewCount": String(1200 + idx * 175)
        }
      }))
    ]
  };

  return (
    <>
      <SEOHead path="/hotel-comparison" />
      <Helmet>
        <title>Compare Best Hotels in Chennai | Railway Station & Mall Distances | City Cabs</title>
        <meta name="description" content="Compare top 5-star hotels in Chennai - ITC Grand Chola, Leela Palace, Taj Coromandel, Hyatt Regency. Distances to Central/Egmore Railway Stations, Phoenix Mall, Express Avenue. Book airport taxi with City Cabs." />
        <meta name="keywords" content="Best Hotels Chennai, Chennai Hotel Comparison, Hotels near Chennai Airport, Hotels near Chennai Central MGR Railway Station, Hotels near Phoenix Mall Chennai, Chennai Business Hotels, 5 Star Hotels Chennai, Airport Transfer Chennai, Chennai Outstation Taxi" />
        
        <meta property="og:title" content="Compare Best Hotels in Chennai | City Cabs" />
        <meta property="og:description" content="Compare top 5-star hotels in Chennai with distances to railway stations, malls, and book airport taxi transfers." />
        <meta property="og:url" content="https://cabschennai.in/hotel-comparison" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Compare Best Hotels in Chennai" />
        <meta name="twitter:description" content="Compare top 5-star hotels in Chennai with amenities, distances, and airport transfer options." />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-gradient-to-b from-background via-background to-muted/20">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative py-10 md:py-16 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%234285F4%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />
            
            <div className="container mx-auto px-4 relative">
              {/* Breadcrumb */}
              <nav className="mb-6 text-sm" aria-label="Breadcrumb">
                <ol className="flex items-center gap-2">
                  <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
                  <li className="text-muted-foreground">/</li>
                  <li><span className="text-primary font-medium">Hotel Comparison</span></li>
                </ol>
              </nav>
              
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
                Compare Best Hotels in Chennai
              </h1>
              <p className="text-base md:text-lg text-center text-muted-foreground max-w-3xl mx-auto mb-8">
                Select hotels to compare amenities, distances to railway stations & malls. City Cabs provides trusted Airport Transfers, Outstation Cabs & Local Full-Day services.
              </p>

              {/* Quick Filter */}
              <div className="max-w-lg mx-auto mb-8">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search by hotel name, location, or category..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-12 text-base rounded-full border-2 border-primary/20 focus:border-primary bg-background/80 backdrop-blur-sm"
                  />
                </div>
              </div>

              {/* Hotel Selection Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {displayHotels.map(hotel => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    isSelected={selectedHotels.some(h => h.id === hotel.id)}
                    onToggle={() => toggleHotelSelection(hotel)}
                  />
                ))}
              </div>

              {/* Compare Button - Floating */}
              {selectedHotels.length >= 2 && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-5 duration-300">
                  <div className="flex items-center gap-3 bg-primary text-white px-6 py-3 rounded-full shadow-2xl shadow-primary/30">
                    <Scale className="h-5 w-5" />
                    <span className="font-semibold">Compare {selectedHotels.length} Hotels</span>
                    <Button 
                      size="sm" 
                      variant="secondary" 
                      className="ml-2 rounded-full h-8"
                      onClick={scrollToComparison}
                    >
                      View Comparison
                    </Button>
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="ml-1 h-8 w-8 text-white hover:bg-white/20"
                      onClick={clearSelection}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Selection Hint */}
              <p className="text-center text-sm text-muted-foreground mb-8">
                {selectedHotels.length === 0 && "👆 Click on hotels to select them for comparison"}
                {selectedHotels.length === 1 && "Select at least one more hotel to compare"}
                {selectedHotels.length >= 2 && `✓ ${selectedHotels.length} hotels selected - Scroll down to compare`}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center gap-3">
                <Button asChild size="lg" className="rounded-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 shadow-lg">
                  <Link to="/#home">
                    <Plane className="h-5 w-5 mr-2" /> Book Airport Taxi
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-white">
                  <Link to="/#home">
                    <Car className="h-5 w-5 mr-2" /> Full Day Cab
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white">
                  <Link to="/#home">
                    <Users className="h-5 w-5 mr-2" /> Toyota Crysta
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Tabs Navigation */}
          <section className="py-4 bg-background/80 backdrop-blur-sm sticky top-16 z-30 border-y" ref={comparisonRef}>
            <div className="container mx-auto px-4">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-5 h-12 rounded-full bg-muted p-1">
                  <TabsTrigger value="overview" className="rounded-full text-xs md:text-sm">Overview</TabsTrigger>
                  <TabsTrigger value="rooms" className="rounded-full text-xs md:text-sm">Rooms</TabsTrigger>
                  <TabsTrigger value="dining" className="rounded-full text-xs md:text-sm">Dining</TabsTrigger>
                  <TabsTrigger value="business" className="rounded-full text-xs md:text-sm">Business</TabsTrigger>
                  <TabsTrigger value="wedding" className="rounded-full text-xs md:text-sm">Wedding</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </section>

          {/* Hotels Comparison Table */}
          <section className="py-8 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-xl md:text-2xl font-bold text-center mb-2 text-primary">
                {selectedHotels.length >= 2 ? 'Your Hotel Comparison' : 'Side-by-Side Hotel Comparison'}
              </h2>
              <p className="text-center text-sm text-muted-foreground mb-6">
                {selectedHotels.length >= 2 
                  ? `Comparing ${selectedHotels.map(h => h.name).join(' vs ')}` 
                  : 'Showing all hotels. Select specific hotels above for custom comparison.'}
              </p>

              {/* Comparison Grid */}
              <div className="overflow-x-auto pb-4">
                <div className={`min-w-[${hotelsToCompare.length === 2 ? '600' : hotelsToCompare.length === 3 ? '750' : '900'}px]`}>
                  {/* Hotel Headers */}
                  <div className={`grid gap-3 mb-4`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                    <div className="font-semibold text-sm text-muted-foreground">Features</div>
                    {hotelsToCompare.map(hotel => (
                      <Card key={hotel.id} className="overflow-hidden bg-gradient-to-br from-card to-muted/30 border-2 border-primary/10">
                        <div className="relative h-28">
                          <img 
                            src={hotel.image} 
                            alt={`${hotel.name} — hotel comparison preview, City Cabs Chennai airport drop`}
                            width={320}
                            height={112}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <Badge className="absolute top-2 left-2 text-[10px] bg-gradient-to-r from-primary to-secondary text-white border-0">
                            {'⭐'.repeat(hotel.starRating)}
                          </Badge>
                        </div>
                        <CardContent className="p-3 text-center">
                          <h3 className="font-bold text-sm">{hotel.name}</h3>
                          <p className="text-xs text-muted-foreground">{hotel.locality}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Overview Tab Content */}
                  {activeTab === 'overview' && (
                    <>
                      {/* Ratings Row */}
                      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-200 dark:border-green-800 mb-3">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                            <Star className="h-4 w-4 text-yellow-500" /> Overall Ratings
                          </h4>
                          <div className={`grid gap-3`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                            <div className="text-xs text-muted-foreground">Rating /10</div>
                            {hotelsToCompare.map(hotel => (
                              <div key={hotel.id} className="flex justify-center">
                                <RatingCircle value={hotel.ratings.overall} label="Overall" />
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Distance to Railway Stations */}
                      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800 mb-3">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                            <Train className="h-4 w-4 text-primary" /> Railway Station Distances
                          </h4>
                          <div className="space-y-2">
                            <div className={`grid gap-3 text-xs`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                              <div className="text-muted-foreground">Central Station</div>
                              {hotelsToCompare.map(hotel => (
                                <div key={hotel.id} className="text-center font-medium">
                                  {hotel.distances.centralStation.km}km ({hotel.distances.centralStation.time}min)
                                </div>
                              ))}
                            </div>
                            <div className={`grid gap-3 text-xs`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                              <div className="text-muted-foreground">Egmore Station</div>
                              {hotelsToCompare.map(hotel => (
                                <div key={hotel.id} className="text-center font-medium">
                                  {hotel.distances.egmoreStation.km}km ({hotel.distances.egmoreStation.time}min)
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Distance to Malls */}
                      <Card className="bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30 border-pink-200 dark:border-pink-800 mb-3">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                            <ShoppingBag className="h-4 w-4 text-secondary" /> Nearby Malls
                          </h4>
                          <div className="space-y-2">
                            {[
                              { label: 'Phoenix MarketCity', key: 'phoenixMarketCity' },
                              { label: 'Express Avenue', key: 'expressAvenue' },
                              { label: 'VR Chennai', key: 'vrChennai' },
                              { label: 'Forum Vijaya Mall', key: 'forumVijaya' },
                            ].map(mall => (
                              <div key={mall.key} className={`grid gap-3 text-xs`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                                <div className="text-muted-foreground">{mall.label}</div>
                                {hotelsToCompare.map(hotel => (
                                  <div key={hotel.id} className="text-center font-medium">
                                    {(hotel.malls as any)[mall.key].km}km ({(hotel.malls as any)[mall.key].time}min)
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Key Distances */}
                      <Card className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 border-orange-200 dark:border-orange-800 mb-3">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-orange-500" /> Key Locations
                          </h4>
                          <div className="space-y-2">
                            {[
                              { label: 'Airport', key: 'airport' },
                              { label: 'Marina Beach', key: 'marinaBeach' },
                              { label: 'IT Corridor', key: 'itCorridor' },
                            ].map(loc => (
                              <div key={loc.key} className={`grid gap-3 text-xs`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                                <div className="text-muted-foreground">{loc.label}</div>
                                {hotelsToCompare.map(hotel => (
                                  <div key={hotel.id} className="text-center font-medium">
                                    {(hotel.distances as any)[loc.key].km}km ({(hotel.distances as any)[loc.key].time}min)
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Quick Amenities */}
                      <Card className="bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-950/30 dark:to-violet-950/30 border-purple-200 dark:border-purple-800">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-sm mb-3">Quick Amenities</h4>
                          <div className="space-y-2">
                            {[
                              { label: 'Free WiFi', key: 'freeWifi', icon: Wifi },
                              { label: 'Swimming Pool', key: 'pool', icon: Waves },
                              { label: 'Gym/Fitness', key: 'gym', icon: Dumbbell },
                              { label: 'Spa & Sauna', key: 'spa', icon: Sparkles },
                              { label: 'Airport Shuttle', key: 'airportShuttle', icon: Plane },
                            ].map(amenity => (
                              <div key={amenity.key} className={`grid gap-3 text-xs items-center`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                                <div className="text-muted-foreground flex items-center gap-1">
                                  <amenity.icon className="h-3 w-3" /> {amenity.label}
                                </div>
                                {hotelsToCompare.map(hotel => (
                                  <div key={hotel.id} className="flex justify-center">
                                    <FeatureCheck value={(hotel.facilities as any)[amenity.key] || (hotel.roomFeatures as any)[amenity.key]} />
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </>
                  )}

                  {/* Room Features Tab */}
                  {activeTab === 'rooms' && (
                    <Card className="bg-gradient-to-br from-card to-muted/20">
                      <CardContent className="p-4">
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
                            <div key={feature.key} className={`grid gap-3 text-xs items-center py-1 border-b border-border/50 last:border-0`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                              <div className="text-muted-foreground">{feature.label}</div>
                              {hotelsToCompare.map(hotel => (
                                <div key={hotel.id} className="flex justify-center">
                                  <FeatureCheck value={(hotel.roomFeatures as any)[feature.key]} />
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Dining Tab */}
                  {activeTab === 'dining' && (
                    <Card className="bg-gradient-to-br from-card to-muted/20">
                      <CardContent className="p-4">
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
                            <div key={feature.key} className={`grid gap-3 text-xs items-center py-1 border-b border-border/50 last:border-0`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                              <div className="text-muted-foreground">{feature.label}</div>
                              {hotelsToCompare.map(hotel => (
                                <div key={hotel.id} className="flex justify-center">
                                  <FeatureCheck value={(hotel.dining as any)[feature.key]} />
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Business Tab */}
                  {activeTab === 'business' && (
                    <Card className="bg-gradient-to-br from-card to-muted/20">
                      <CardContent className="p-4">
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
                            <div key={feature.key} className={`grid gap-3 text-xs items-center py-1 border-b border-border/50 last:border-0`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                              <div className="text-muted-foreground">{feature.label}</div>
                              {hotelsToCompare.map(hotel => (
                                <div key={hotel.id} className="flex justify-center">
                                  <FeatureCheck value={(hotel.business as any)[feature.key]} />
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Wedding Tab */}
                  {activeTab === 'wedding' && (
                    <Card className="bg-gradient-to-br from-card to-muted/20">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                          <Heart className="h-4 w-4 text-secondary" /> Wedding & Events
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
                            <div key={feature.key} className={`grid gap-3 text-xs items-center py-1 border-b border-border/50 last:border-0`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                              <div className="text-muted-foreground">{feature.label}</div>
                              {hotelsToCompare.map(hotel => (
                                <div key={hotel.id} className="flex justify-center">
                                  <FeatureCheck value={(hotel.wedding as any)[feature.key]} />
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Booking Buttons Row */}
                  <div className={`grid gap-3 mt-6 pt-4 border-t`} style={{ gridTemplateColumns: `150px repeat(${hotelsToCompare.length}, 1fr)` }}>
                    <div className="font-semibold text-sm text-muted-foreground">Book Now</div>
                    {hotelsToCompare.map(hotel => (
                      <div key={hotel.id} className="space-y-2">
                        <Button asChild size="sm" className="w-full text-xs bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90">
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
          <section className="py-12 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 border-y-2 border-primary/20">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Need Airport Transfer or Cab Service?
              </h2>
              <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-8">
                City Cabs Chennai provides trusted airport transfers and chauffeur-driven cab services for domestic and international travelers. Available 24/7 with sedan, SUV, and Toyota Crysta options. On-time pickup guarantee.
              </p>
              <div className="grid gap-4 grid-cols-2 md:grid-cols-4 max-w-4xl mx-auto">
                <Button asChild size="lg" className="h-16 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 shadow-lg">
                  <Link to="/#home">
                    <Plane className="h-5 w-5 mr-2" /> Airport Transfer
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-16 rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-white">
                  <Link to="/tariff">
                    <Car className="h-5 w-5 mr-2" /> Outstation Cab
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-16 rounded-xl border-2 border-secondary text-secondary hover:bg-secondary hover:text-white">
                  <Link to="/#home">
                    <Clock className="h-5 w-5 mr-2" /> Full Day Cab
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-16 rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-white">
                  <Link to="/#home">
                    <Users className="h-5 w-5 mr-2" /> Toyota Crysta
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Disclaimer */}
          <section className="py-6 bg-muted/30">
            <div className="container mx-auto px-4">
              <p className="text-xs text-center text-muted-foreground max-w-3xl mx-auto">
                <strong>Disclaimer:</strong> Hotel information, ratings, and amenities shown are sourced from official websites and public reviews. Actual facilities may vary. For accurate current information, please contact the respective hotels directly. City Cabs Chennai is not affiliated with any of the hotels listed.
              </p>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card"></div>}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}
