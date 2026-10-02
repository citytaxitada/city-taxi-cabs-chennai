export interface FarmHighlight {
  name: string;
  description: string;
  season: string;
  varieties: string[];
  priceRange: string;
  minOrder: string;
  contact: string;
  googleProfileLink: string;
}

export interface RouteDetail {
  id: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  overview: {
    summary: string;
    bestTimeToVisit: string;
    highlights: string[];
  };
  transportation: {
    modeOptions: string[];
    routeOptions: {
      name: string;
      description: string;
      distance: string;
      duration: string;
    }[];
    estimatedFares: {
      vehicleType: string;
      fare: string;
    }[];
    trustNote?: string;
  };
  enRouteAttractions: {
    touristSpots: {
      name: string;
      description: string;
      distanceFromChennai: string;
    }[];
    restaurants: {
      name: string;
      speciality: string;
      location: string;
    }[];
  };
  destinationGuide: {
    about: string;
    history: string;
    temples: {
      name: string;
      description: string;
    }[];
    educationalInstitutions: {
      name: string;
      type: string;
    }[];
    industries: {
      name: string;
      type: string;
    }[];
    landmarks: string[];
  };
  localCulture: {
    population: string;
    demographics: string;
    culture: string;
    traditions: string[];
    festivals: string[];
    cuisine: string[];
    mainActivities: string[];
  };
  agriculture: {
    mainCrops: string[];
    vegetables: string[];
    fruits: string[];
    specialties: string[];
    farmHighlights?: FarmHighlight[];
  };
  travelTips: {
    bestSeason: string;
    recommendedDuration: string;
    thingsToCarry: string[];
    additionalTips: string[];
  };
}

const CITY_CABS_TRUST_NOTE = (destination: string) => 
  `City Cabs Outstation is Chennai's most trusted outstation cab service for safe and comfortable travel to ${destination}. Our experienced drivers, well-maintained sedans, SUVs, and maxi cabs, combined with transparent pricing and 24/7 customer support, make us the preferred choice for Chennai airport taxi, one-way drop, and round trip services. Book your reliable Chennai cab today for a hassle-free journey with door-to-door pickup from anywhere in Chennai.`;

export const routeDetails: RouteDetail[] = [
  {
    id: "chennai-pondicherry",
    from: "Chennai",
    to: "Pondicherry",
    distance: "150 km",
    duration: "3 hours",
    overview: {
      summary: "Pondicherry, the French Riviera of the East, is a charming coastal town known for its French colonial architecture, serene beaches, spiritual centers, and vibrant café culture. The drive from Chennai via the scenic East Coast Road (ECR) offers breathtaking ocean views.",
      bestTimeToVisit: "October to March (pleasant weather, perfect for beach activities)",
      highlights: [
        "French Quarter (White Town) with colorful colonial buildings",
        "Auroville - The City of Dawn, an international township",
        "Sri Aurobindo Ashram - spiritual center",
        "Promenade Beach & Paradise Beach",
        "Rock Beach sunset views"
      ]
    },
    transportation: {
      modeOptions: ["Sedan (4 passengers)", "SUV (6-7 passengers)", "Maxi Cab (10-12 passengers)"],
      routeOptions: [
        {
          name: "East Coast Road (ECR)",
          description: "Scenic coastal route with beach views, restaurants, and resorts along the way",
          distance: "160 km",
          duration: "3-3.5 hours"
        },
        {
          name: "Old Mahabalipuram Road (OMR) + NH32",
          description: "Faster route via IT corridor, less scenic but quicker",
          distance: "150 km",
          duration: "2.5-3 hours"
        }
      ],
      estimatedFares: [
        { vehicleType: "Sedan", fare: "₹3,000 - ₹3,500" },
        { vehicleType: "SUV", fare: "₹4,500 - ₹4,800" },
        { vehicleType: "Maxi Cab", fare: "₹11,600 - ₹12,000" }
      ],
      trustNote: CITY_CABS_TRUST_NOTE("Pondicherry")
    },
    enRouteAttractions: {
      touristSpots: [
        {
          name: "Mahabalipuram (Mamallapuram)",
          description: "UNESCO World Heritage Site with ancient shore temples and rock-cut sculptures",
          distanceFromChennai: "60 km"
        },
        {
          name: "Crocodile Bank",
          description: "Conservation center housing various species of crocodiles and reptiles",
          distanceFromChennai: "40 km"
        },
        {
          name: "Muttukadu Boat House",
          description: "Popular spot for boating and water sports",
          distanceFromChennai: "35 km"
        }
      ],
      restaurants: [
        {
          name: "Bay 6 (ECR)",
          speciality: "Seafood, Continental cuisine with sea views",
          location: "Kovalam, ECR"
        },
        {
          name: "Kipling Café",
          speciality: "Wood-fired pizzas, Mediterranean food in artistic ambiance",
          location: "Near Mahabalipuram"
        },
        {
          name: "Moonrakers",
          speciality: "Fresh seafood, beach-side dining experience",
          location: "Mahabalipuram"
        }
      ]
    },
    destinationGuide: {
      about: "Pondicherry, officially known as Puducherry, is a Union Territory of India. Once a French colony until 1954, it retains its French heritage through architecture, cuisine, and culture. The town is divided into French Quarter (White Town) and Tamil Quarter, each with distinct characteristics.",
      history: "Pondicherry has a rich history dating back to 2nd century AD as a trading port. It was colonized by the French in 1674 and remained under French rule for nearly 300 years until 1954 when it merged with India.",
      temples: [
        {
          name: "Manakula Vinayagar Temple",
          description: "400-year-old temple dedicated to Lord Ganesha, known for the temple elephant"
        },
        {
          name: "Varadaraja Perumal Temple",
          description: "Ancient Vishnu temple with beautiful Dravidian architecture"
        },
        {
          name: "Immaculate Conception Cathedral",
          description: "One of the oldest churches in Pondicherry with stunning architecture"
        }
      ],
      educationalInstitutions: [
        { name: "Pondicherry University", type: "Central University" },
        { name: "JIPMER", type: "Medical Institute of National Importance" },
        { name: "Pondicherry Engineering College", type: "Engineering College" }
      ],
      industries: [
        { name: "Tourism & Hospitality", type: "Major Industry" },
        { name: "Textile & Garment Manufacturing", type: "Manufacturing" },
        { name: "IT & Software Services", type: "Technology" }
      ],
      landmarks: [
        "French War Memorial",
        "Bharathi Park",
        "Pondicherry Museum",
        "Goubert Avenue (Beach Road)",
        "Raj Niwas (Governor's Residence)"
      ]
    },
    localCulture: {
      population: "Approximately 2.5 lakhs (Pondicherry city)",
      demographics: "Mix of Tamil, French descendants, and international residents (especially around Auroville)",
      culture: "Unique blend of French and Tamil cultures, evident in architecture, food, and lifestyle. The town has a relaxed, bohemian vibe with yoga centers, meditation retreats, and artistic communities.",
      traditions: [
        "French National Day celebration (July 14)",
        "Bastille Day festivities",
        "Traditional Tamil festivals with French influence"
      ],
      festivals: [
        "Pongal (Tamil harvest festival)",
        "Masi Magam (Beach festival)",
        "International Yoga Day celebrations",
        "Fête de Puducherry (Foundation Day)"
      ],
      cuisine: [
        "French-Tamil fusion dishes",
        "Fresh seafood preparations",
        "Café culture with croissants and baguettes",
        "Traditional Tamil vegetarian meals"
      ],
      mainActivities: [
        "Tourism and hospitality",
        "Handicrafts and pottery (especially Auroville)",
        "Fishing (traditional occupation)",
        "Yoga and wellness retreats"
      ]
    },
    agriculture: {
      mainCrops: ["Paddy rice", "Sugarcane", "Groundnut"],
      vegetables: ["Brinjal", "Tomato", "Okra", "Spinach"],
      fruits: ["Coconut", "Banana", "Papaya", "Mango"],
      specialties: ["Organic farming in Auroville region", "Herbal cultivation for Ayurvedic products"]
    },
    travelTips: {
      bestSeason: "October to March for pleasant weather; avoid April-June (hot and humid)",
      recommendedDuration: "2-3 days for complete exploration",
      thingsToCarry: [
        "Light cotton clothes",
        "Sunscreen and sunglasses",
        "Comfortable walking shoes",
        "Camera for colonial architecture",
        "Cash (not all places accept cards)"
      ],
      additionalTips: [
        "Rent a bicycle to explore French Quarter",
        "Book Auroville visit in advance",
        "Try sunrise at Rock Beach",
        "Visit White Town in the evening for best photography"
      ]
    }
  },
  {
    id: "chennai-tirupati",
    from: "Chennai",
    to: "Tirupati",
    distance: "160 km",
    duration: "3 hours",
    overview: {
      summary: "Tirupati is one of the most sacred Hindu pilgrimage sites in India, home to the world-famous Sri Venkateswara Temple (Tirumala Temple) dedicated to Lord Vishnu. Millions of devotees visit annually, making it the most visited religious site globally.",
      bestTimeToVisit: "September to February (cooler weather); avoid peak festivals for shorter queues",
      highlights: [
        "Sri Venkateswara Temple (Tirumala) - world's richest temple",
        "Tirumala Hills at 853m elevation",
        "Silathoranam - natural rock arch formation",
        "Sri Padmavathi Temple - dedicated to Lord Vishnu's consort",
        "Chandragiri Fort - historic palace complex"
      ]
    },
    transportation: {
      modeOptions: ["Sedan (4 passengers)", "SUV (6-7 passengers)", "Maxi Cab (10-12 passengers)"],
      routeOptions: [
        {
          name: "NH716 via Tiruvallur, Nagari and Puttur",
          description: "Main highway route, well-maintained roads with good facilities",
          distance: "160 km",
          duration: "3 hours"
        },
        {
          name: "NH16 via Tada and Srikalahasti",
          description: "Alternative route via the Sri City corridor and Srikalahasti temple",
          distance: "160 km",
          duration: "3 hours"
        }
      ],
      estimatedFares: [
        { vehicleType: "Sedan", fare: "₹3,500 - ₹4,200" },
        { vehicleType: "SUV", fare: "₹5,800" },
        { vehicleType: "Maxi Cab", fare: "₹15,700 - ₹18,500" }
      ],
      trustNote: CITY_CABS_TRUST_NOTE("Tirupati")
    },
    enRouteAttractions: {
      touristSpots: [
        {
          name: "Sri Kalahasti Temple",
          description: "Ancient Shiva temple known for Rahu-Ketu Pooja, one of Pancha Bhoota Stalams",
          distanceFromChennai: "95 km"
        },
        {
          name: "Pulicat Lake",
          description: "Second largest brackish water lagoon in India, great for bird watching",
          distanceFromChennai: "60 km"
        },
        {
          name: "Tada Falls",
          description: "Beautiful waterfall amidst forests, popular trekking spot",
          distanceFromChennai: "90 km"
        }
      ],
      restaurants: [
        {
          name: "A2B (Adyar Ananda Bhavan)",
          speciality: "South Indian vegetarian, sweets and snacks",
          location: "Multiple locations on NH"
        },
        {
          name: "Hotel Bliss",
          speciality: "Pure vegetarian meals, authentic Andhra cuisine",
          location: "Tirupati"
        },
        {
          name: "Laxmi Narasimha Bhavan",
          speciality: "Traditional prasadam-style pure veg meals",
          location: "Tirumala"
        }
      ]
    },
    destinationGuide: {
      about: "Tirupati is the headquarters of Tirupati district in Andhra Pradesh. The city serves as the base camp for pilgrims visiting the Tirumala Venkateswara Temple located atop the Seven Hills (Saptagiri). It's a highly organized pilgrimage town with excellent infrastructure for millions of visitors.",
      history: "The temple's history dates back to the Pallava period (9th century AD). The Tirumala temple has been patronized by various dynasties including Pallavas, Cholas, Pandyas, and Vijayanagara Empire. The current temple structure was built by the Pallava kings and later expanded by the Vijayanagara rulers.",
      temples: [
        {
          name: "Sri Venkateswara Temple (Tirumala)",
          description: "The main temple, one of the most visited and richest religious sites in the world"
        },
        {
          name: "Sri Padmavathi Temple",
          description: "Temple dedicated to Goddess Padmavathi, consort of Lord Venkateswara"
        },
        {
          name: "Sri Govindaraja Swamy Temple",
          description: "One of the oldest temples in Tirupati town, important Vaishnavite shrine"
        },
        {
          name: "Kapila Theertham",
          description: "Sacred waterfalls with a Shiva temple, one of the 108 Divya Desams"
        }
      ],
      educationalInstitutions: [
        { name: "Sri Venkateswara University", type: "State University" },
        { name: "Indian Institute of Science Education and Research (IISER)", type: "Research Institute" },
        { name: "SV Medical College", type: "Medical College" }
      ],
      industries: [
        { name: "TTD (Temple Administration)", type: "Religious/Tourism" },
        { name: "Hospitality & Tourism", type: "Service Industry" },
        { name: "Handicrafts (Wooden toys, Kalamkari)", type: "Traditional Crafts" }
      ],
      landmarks: [
        "Tirumala Hills",
        "Silathoranam (Natural rock arch)",
        "Chandragiri Fort",
        "Sri Venkateswara Zoological Park",
        "ISKCON Temple"
      ]
    },
    localCulture: {
      population: "Approximately 5 lakhs (Tirupati city), millions of pilgrims annually",
      demographics: "Predominantly Telugu-speaking, strong Vaishnavite religious influence",
      culture: "Deeply religious culture centered around Lord Venkateswara worship. The entire economy and lifestyle revolve around the temple and pilgrimage activities. Known for traditional hospitality to pilgrims.",
      traditions: [
        "Hair tonsuring (offering hair to Lord)",
        "Walking barefoot up Tirumala (9km climb)",
        "Free prasadam distribution (Anna Daan)"
      ],
      festivals: [
        "Brahmotsavam (9-day annual festival in September/October)",
        "Vaikunta Ekadasi",
        "Ugadi (Telugu New Year)",
        "Rathasapthami"
      ],
      cuisine: [
        "Tirupati Laddu (world-famous temple prasadam)",
        "Pulihora (Tamarind rice)",
        "Daddojanam (Curd rice)",
        "Traditional Andhra vegetarian meals"
      ],
      mainActivities: [
        "Temple services and priesthood",
        "Hospitality and accommodation",
        "Prasadam and religious items production",
        "Traditional handicrafts (Kalamkari, wooden toys)"
      ]
    },
    agriculture: {
      mainCrops: ["Paddy", "Groundnut", "Sugarcane"],
      vegetables: ["Tomatoes", "Chillies", "Onions"],
      fruits: ["Mango", "Banana", "Sweet lime"],
      specialties: ["Organic farming for temple prasadam", "Flower cultivation for temple offerings"]
    },
    travelTips: {
      bestSeason: "September to February; October-November for Brahmotsavam festival",
      recommendedDuration: "1-2 days (including darshan time)",
      thingsToCarry: [
        "Traditional clothes for temple visit",
        "ID proof (Aadhaar mandatory for darshan)",
        "Advance darshan tickets (book online at TTD website)",
        "Comfortable footwear (remove at temple)",
        "Enough cash (limited ATMs in Tirumala)"
      ],
      additionalTips: [
        "Book Srivari Sevai tickets well in advance",
        "Special entry darshan available for senior citizens",
        "Accommodation available at TTD guest houses",
        "Free laddu for all darshan ticket holders"
      ]
    }
  },
  {
    id: "chennai-nellore",
    from: "Chennai",
    to: "Nellore",
    distance: "180 km",
    duration: "3.5 hours",
    overview: {
      summary: "Nellore is a historic city in Andhra Pradesh known for its rich cultural heritage, beautiful temples, and as the rice bowl of Andhra Pradesh. It's famous for Nellore buffalo breed and its contributions to Telugu literature.",
      bestTimeToVisit: "October to March (pleasant weather for sightseeing)",
      highlights: [
        "Sri Ranganathaswamy Temple - ancient Vishnu temple",
        "Penchalakona - scenic hill shrine",
        "Pulicat Lake - bird watching paradise",
        "Mypadu Beach - pristine coastal destination",
        "Udayagiri Fort - historical landmark"
      ]
    },
    transportation: {
      modeOptions: ["Sedan (4 passengers)", "SUV (6-7 passengers)", "Maxi Cab (10-12 passengers)"],
      routeOptions: [
        {
          name: "NH16 (Chennai-Kolkata Highway)",
          description: "Main highway route with excellent road conditions",
          distance: "180 km",
          duration: "3.5 hours"
        }
      ],
      estimatedFares: [
        { vehicleType: "Sedan", fare: "₹4,000 - ₹4,500" },
        { vehicleType: "SUV", fare: "₹6,500 - ₹7,600" },
        { vehicleType: "Maxi Cab", fare: "₹15,700 - ₹18,500" }
      ],
      trustNote: CITY_CABS_TRUST_NOTE("Nellore")
    },
    enRouteAttractions: {
      touristSpots: [
        {
          name: "Pulicat Lake Bird Sanctuary",
          description: "India's second-largest brackish water lagoon, home to flamingos and migratory birds",
          distanceFromChennai: "60 km"
        },
        {
          name: "Nelapattu Bird Sanctuary",
          description: "Famous for spot-billed pelicans, one of the largest pelican habitats",
          distanceFromChennai: "80 km"
        }
      ],
      restaurants: [
        {
          name: "Minerva Grand",
          speciality: "Andhra meals, biryani, and multicuisine",
          location: "Nellore"
        },
        {
          name: "Saravana Bhavan",
          speciality: "South Indian vegetarian",
          location: "NH16 Highway"
        }
      ]
    },
    destinationGuide: {
      about: "Nellore, the headquarters of SPSR Nellore district, is the fourth most populous city in Andhra Pradesh. It's situated on the banks of Penna River and is known as the 'Rice Bowl of Andhra Pradesh' due to extensive paddy cultivation.",
      history: "Nellore has a history dating back to the Pallava period. It was ruled by various dynasties including Cholas, Kakatiyas, Vijayanagara Empire, and the Nawabs of Carnatic before coming under British rule.",
      temples: [
        {
          name: "Sri Ranganathaswamy Temple",
          description: "Ancient temple dedicated to Lord Vishnu, considered among the 108 Divya Desams"
        },
        {
          name: "Penchalakona Narasimha Swamy Temple",
          description: "Hill shrine dedicated to Lord Narasimha with scenic surroundings"
        },
        {
          name: "Jonnawada Devi Temple",
          description: "Popular temple dedicated to Goddess Durga"
        }
      ],
      educationalInstitutions: [
        { name: "Vikrama Simhapuri University", type: "State University" },
        { name: "Narayana Medical College", type: "Medical College" },
        { name: "GIET Engineering College", type: "Engineering College" }
      ],
      industries: [
        { name: "Rice milling", type: "Agro-based Industry" },
        { name: "Aquaculture (Shrimp farming)", type: "Fisheries" },
        { name: "SPIC (Coromandel Fertilizers)", type: "Manufacturing" }
      ],
      landmarks: [
        "Udayagiri Fort",
        "Mypadu Beach",
        "Pulicat Lake",
        "Krishnapatnam Port",
        "Gandhi statue junction"
      ]
    },
    localCulture: {
      population: "Approximately 6 lakhs",
      demographics: "Predominantly Telugu-speaking with significant agricultural communities",
      culture: "Traditional Andhra culture with strong emphasis on agriculture and temple traditions. Known for hospitality and traditional Telugu festivals.",
      traditions: [
        "Traditional farming ceremonies",
        "Buffalo races and fairs",
        "Temple festivals with chariot processions"
      ],
      festivals: [
        "Ugadi",
        "Sankranti",
        "Brahmotsavams at local temples",
        "Karthika Deepam"
      ],
      cuisine: [
        "Nellore chicken biryani (famous regional specialty)",
        "Nellore fish curry",
        "Traditional Andhra meals with authentic spices",
        "Royyala iguru (Prawn curry)"
      ],
      mainActivities: [
        "Rice cultivation and trading",
        "Shrimp and prawn farming",
        "Dairy farming (Nellore buffaloes)",
        "Fishing along the coast"
      ]
    },
    agriculture: {
      mainCrops: ["Paddy rice (major producer)", "Groundnut", "Tobacco", "Chillies"],
      vegetables: ["Tomatoes", "Onions", "Brinjal", "Green chillies"],
      fruits: ["Mango", "Guava", "Coconut"],
      specialties: ["Nellore rice (premium variety)", "Tiger prawns from aquaculture"]
    },
    travelTips: {
      bestSeason: "October to March",
      recommendedDuration: "1-2 days",
      thingsToCarry: [
        "Light cotton clothes",
        "Hat/cap for temple visits",
        "Camera for bird watching",
        "Binoculars (if visiting sanctuaries)"
      ],
      additionalTips: [
        "Visit Pulicat Lake early morning for best bird watching",
        "Try the famous Nellore chicken biryani",
        "Combine with Tirupati for a longer trip",
        "Book hotel in advance during festival seasons"
      ]
    }
  },
  {
    id: "chennai-gummidipoondi",
    from: "Chennai",
    to: "Gummidipoondi",
    distance: "60 km",
    duration: "1.5 hours",
    overview: {
      summary: "Gummidipoondi is a rapidly developing industrial town in the northern outskirts of Chennai, serving as an important manufacturing hub. It's strategically located near major highways and close to the Tamil Nadu-Andhra Pradesh border.",
      bestTimeToVisit: "Year-round (primarily an industrial/business destination)",
      highlights: [
        "SIPCOT Industrial Estate - major manufacturing hub",
        "Pulicat Lake nearby - ecological tourism",
        "Gateway to Sri City and Tada",
        "Growing IT and manufacturing corridor"
      ]
    },
    transportation: {
      modeOptions: ["Sedan (4 passengers)", "SUV (6-7 passengers)", "Maxi Cab (10-12 passengers)"],
      routeOptions: [
        {
          name: "NH16 (Old NH5)",
          description: "Main highway connecting Chennai to Gummidipoondi",
          distance: "60 km",
          duration: "1.5 hours"
        },
        {
          name: "Ennore Expressway",
          description: "Alternative route via Ennore port area",
          distance: "55 km",
          duration: "1-1.5 hours"
        }
      ],
      estimatedFares: [
        { vehicleType: "Sedan", fare: "₹1,800" },
        { vehicleType: "SUV", fare: "₹2,800" },
        { vehicleType: "Tempo Traveller", fare: "₹7,500" }
      ],
      trustNote: CITY_CABS_TRUST_NOTE("Gummidipoondi")
    },
    enRouteAttractions: {
      touristSpots: [
        {
          name: "Pulicat Lake",
          description: "Large brackish water lagoon, excellent for bird watching",
          distanceFromChennai: "55 km"
        },
        {
          name: "Pazhaverkadu (Pulicat Town)",
          description: "Historic Dutch settlement with old church and lighthouse",
          distanceFromChennai: "58 km"
        }
      ],
      restaurants: [
        {
          name: "Highway Dhabas",
          speciality: "North Indian and South Indian highway food",
          location: "Along NH16"
        },
        {
          name: "Local Eateries",
          speciality: "Traditional Tamil meals",
          location: "Gummidipoondi town"
        }
      ]
    },
    destinationGuide: {
      about: "Gummidipoondi is a town and taluk headquarters in Tiruvallur district. It has transformed from a small agricultural town to a major industrial hub with SIPCOT industrial estate hosting numerous manufacturing units.",
      history: "Historically an agricultural area, Gummidipoondi gained importance with the establishment of SIPCOT industrial estate in the 1980s. The area has seen rapid industrialization and urbanization in recent decades.",
      temples: [
        {
          name: "Local Village Temples",
          description: "Several small temples dedicated to local deities"
        },
        {
          name: "Temples in nearby Pulicat",
          description: "Historic temples from the Dutch colonial period"
        }
      ],
      educationalInstitutions: [
        { name: "Government Schools and Colleges", type: "Public Education" },
        { name: "Industrial Training Institutes", type: "Vocational Training" }
      ],
      industries: [
        { name: "SIPCOT Industrial Estate", type: "Manufacturing Hub" },
        { name: "Automobile and Auto Components", type: "Manufacturing" },
        { name: "Chemical Industries", type: "Chemical Processing" },
        { name: "Textile Units", type: "Garment Manufacturing" }
      ],
      landmarks: [
        "SIPCOT Industrial Complex",
        "Gummidipoondi Railway Station",
        "NH16 Highway Junction",
        "Pulicat Lake entrance"
      ]
    },
    localCulture: {
      population: "Approximately 50,000 (rapidly growing due to industries)",
      demographics: "Mix of local Tamil population and industrial workers from various states",
      culture: "Traditional Tamil village culture transitioning to industrial town lifestyle. Mix of local and migrant worker populations.",
      traditions: [
        "Village temple festivals",
        "Traditional Tamil celebrations",
        "Agricultural festivals"
      ],
      festivals: [
        "Pongal",
        "Tamil New Year",
        "Local temple festivals",
        "Village annual celebrations"
      ],
      cuisine: [
        "Traditional Tamil meals",
        "Highway dhaba food",
        "North Indian food (due to migrant workers)"
      ],
      mainActivities: [
        "Industrial manufacturing jobs",
        "Agriculture (reducing)",
        "Trading and commerce",
        "Transportation and logistics"
      ]
    },
    agriculture: {
      mainCrops: ["Paddy (decreasing due to industrialization)", "Groundnut"],
      vegetables: ["Local varieties for domestic consumption"],
      fruits: ["Coconut", "Banana"],
      specialties: ["Fish from Pulicat Lake area"],
      farmHighlights: [
        {
          name: "Kokilammal Mango Farm (Arambakkam)",
          description: "Famous Arambakkam mango fruits - seasonal organic and natural mangoes from the border of Andhra Pradesh and Tamil Nadu. Large production of variety of mango fruits, more familiar in the Gummidipoondi, Sri City, and Thiruvallur regions. They supply only naturally ripened mango fruits (No Chemical, No Wax, No Spray). Sure you will get addicted to their real and natural taste! Quality, Quantity, Taste, Safety, Hygiene - Guaranteed. Farm visits available during mango season with option to pluck mangoes yourself.",
          season: "April to August",
          varieties: ["Banganapalli", "Senthooram", "Jawwari", "Himampasanth (Limited)", "Alphonsa (Limited)"],
          priceRange: "₹150 - ₹170 per kg",
          minOrder: "Minimum 10 kg for delivery across South India with reasonable shipment charges",
          contact: "Online booking available with doorstep delivery",
          googleProfileLink: "https://share.google/HxEYV7stnIGDcTKwh"
        }
      ]
    },
    travelTips: {
      bestSeason: "Year-round",
      recommendedDuration: "Day trip (primarily for business/industry visits)",
      thingsToCarry: [
        "Business documents if visiting industries",
        "ID proof",
        "Water and snacks"
      ],
      additionalTips: [
        "Plan visit during working hours if visiting industries",
        "Combine with Pulicat Lake visit for leisure",
        "Traffic can be heavy during shift timings",
        "Good base for visiting Sri City"
      ]
    }
  },
  {
    id: "chennai-bangalore",
    from: "Chennai",
    to: "Bangalore",
    distance: "330 km",
    duration: "6 hours",
    overview: {
      summary: "Bangalore (Bengaluru), the Silicon Valley of India, is Karnataka's capital and India's IT hub. The journey from Chennai offers scenic views through the Eastern Ghats with pleasant climate awaiting at the destination.",
      bestTimeToVisit: "Year-round (Bangalore has pleasant weather throughout); September to February ideal",
      highlights: [
        "IT Hub - Whitefield, Electronic City",
        "Lalbagh Botanical Gardens",
        "Bangalore Palace",
        "Cubbon Park",
        "Vibrant nightlife and food scene",
        "MG Road and Brigade Road shopping"
      ]
    },
    transportation: {
      modeOptions: ["Sedan (4 passengers)", "SUV (6-7 passengers)", "Maxi Cab (10-12 passengers)"],
      routeOptions: [
        {
          name: "Standard route via Vellore, Ambur, Vaniyambadi, Bargur, Hosur",
          description: "Tamil Nadu + Karnataka. Standard published fares are all-inclusive on this route.",
          distance: "330 km",
          duration: "About 6 hours"
        },
        {
          name: "Alternate via Arakkonam, Chittoor, Palamaner, Koolur, Hoskote",
          description: "Tamil Nadu + Andhra Pradesh + Karnataka. Distance/time may differ; additional AP permit and toll may apply and the fare is recalculated on the actual route.",
          distance: "Varies",
          duration: "Varies"
        }
      ],
      estimatedFares: [
        { vehicleType: "Sedan", fare: "₹6,500" },
        { vehicleType: "SUV", fare: "₹9,500" },
        { vehicleType: "Innova Crysta", fare: "₹11,640" },
        { vehicleType: "Tempo Traveller", fare: "₹21,500" }
      ],
      trustNote: CITY_CABS_TRUST_NOTE("Bangalore")
    },
    enRouteAttractions: {
      touristSpots: [
        {
          name: "Vellore Fort & Golden Temple",
          description: "Magnificent fort with the famous Sripuram Golden Temple nearby",
          distanceFromChennai: "140 km"
        },
        {
          name: "Krishnagiri",
          description: "Historic town with ancient fort and mango orchards",
          distanceFromChennai: "250 km"
        },
        {
          name: "Kolar Gold Fields",
          description: "Historic mining town with colonial-era structures",
          distanceFromChennai: "300 km"
        }
      ],
      restaurants: [
        {
          name: "A2B (Adyar Ananda Bhavan)",
          speciality: "South Indian vegetarian, sweets",
          location: "Multiple locations on highway"
        },
        {
          name: "Kamat Restaurant",
          speciality: "Karnataka-style meals and dosas",
          location: "Near Bangalore"
        },
        {
          name: "Hotel Saravana Bhavan",
          speciality: "South Indian vegetarian",
          location: "Vellore bypass"
        }
      ]
    },
    destinationGuide: {
      about: "Bangalore, officially Bengaluru, is Karnataka's capital and India's third most populous city. Known as the 'Garden City' and 'Silicon Valley of India', it's home to numerous IT companies, research institutions, and a thriving startup ecosystem.",
      history: "Founded in 1537 by Kempe Gowda I, Bangalore grew as a cantonment town under British rule. Post-independence, it became a hub for public sector industries and later transformed into India's IT capital in the 1990s.",
      temples: [
        {
          name: "ISKCON Temple",
          description: "One of the largest ISKCON temples in the world, beautiful architecture"
        },
        {
          name: "Bull Temple",
          description: "Ancient temple with massive Nandi statue, built in Dravidian style"
        },
        {
          name: "Gavi Gangadhareshwara Temple",
          description: "Cave temple with unique sun phenomenon during Makar Sankranti"
        }
      ],
      educationalInstitutions: [
        { name: "Indian Institute of Science (IISc)", type: "Premier Research Institute" },
        { name: "Indian Institute of Management (IIM-B)", type: "Management Institute" },
        { name: "National Law School of India University", type: "Law School" },
        { name: "Bangalore University", type: "State University" }
      ],
      industries: [
        { name: "Information Technology", type: "IT/Software (Infosys, Wipro, TCS)" },
        { name: "Aerospace & Defense", type: "HAL, ISRO, DRDO" },
        { name: "Biotechnology", type: "Biocon, Biotech Parks" },
        { name: "Startups", type: "Flipkart, Ola, Swiggy origins" }
      ],
      landmarks: [
        "Bangalore Palace",
        "Lalbagh Botanical Gardens",
        "Cubbon Park",
        "Vidhana Soudha",
        "UB City Mall",
        "MG Road"
      ]
    },
    localCulture: {
      population: "Approximately 1.2 crore (metropolitan area)",
      demographics: "Cosmopolitan mix - local Kannadigas, Tamilians, Telugus, North Indians, and international expats",
      culture: "Modern, cosmopolitan culture with traditional Kannada roots. Known for pub culture, live music scene, and vibrant nightlife. Strong IT professional community.",
      traditions: [
        "Kannada Rajyotsava celebrations",
        "Traditional Mysore-style customs",
        "Corporate culture and networking"
      ],
      festivals: [
        "Karaga Festival (oldest festival)",
        "Ugadi (Kannada New Year)",
        "Bengaluru Habba (cultural festival)",
        "Dussehra celebrations"
      ],
      cuisine: [
        "Bisi Bele Bath (signature Karnataka dish)",
        "Masala Dosa (Bangalore style)",
        "Filter Coffee",
        "Multicuisine options from around the world"
      ],
      mainActivities: [
        "Information Technology services",
        "Aerospace and defense research",
        "Biotechnology",
        "Startup ecosystem",
        "Education and research"
      ]
    },
    agriculture: {
      mainCrops: ["Ragi (finger millet)", "Paddy", "Jowar"],
      vegetables: ["Beetroot", "Carrot", "Beans", "Cabbage"],
      fruits: ["Grapes", "Mango", "Banana", "Sapota"],
      specialties: ["Organic farms around Bangalore", "Flower cultivation (rose, jasmine)"]
    },
    travelTips: {
      bestSeason: "Year-round; September to February for best weather",
      recommendedDuration: "2-4 days for comprehensive exploration",
      thingsToCarry: [
        "Light layers (weather can be unpredictable)",
        "Comfortable walking shoes",
        "Metro/Uber app for local transport",
        "Power bank for navigation"
      ],
      additionalTips: [
        "Book hotels in advance (busy city)",
        "Use metro for avoiding traffic",
        "Try Bisi Bele Bath and filter coffee",
        "Visit Lalbagh early morning for best experience",
        "Traffic is heavy - plan travel times accordingly"
      ]
    }
  },
  {
    id: "chennai-sullurupeta",
    from: "Chennai",
    to: "Sullurupeta",
    distance: "85 km",
    duration: "3 hours",
    overview: {
      summary: "Sullurupeta (Sullurpet) is a town in Andhra Pradesh's Tirupati district, known as a gateway to Sri City industrial hub and nearby tourist destinations. It's an important transit point for pilgrims heading to Tirupati.",
      bestTimeToVisit: "October to March (pleasant weather)",
      highlights: [
        "Gateway to Sri City Special Economic Zone",
        "Proximity to Tada waterfalls",
        "En route to Tirupati pilgrimage",
        "Agricultural heartland"
      ]
    },
    transportation: {
      modeOptions: ["Sedan (4 passengers)", "SUV (6-7 passengers)", "Maxi Cab (10-12 passengers)"],
      routeOptions: [
        {
          name: "City route via NH-16 (Chennai Central)",
          description: "Owner-confirmed route between Chennai Central and Sullurupeta",
          distance: "85 km",
          duration: "3 hours"
        }
      ],
      estimatedFares: [
        { vehicleType: "Sedan", fare: "₹3,500" },
        { vehicleType: "SUV (Ertiga/Rumion)", fare: "₹4,500" },
        { vehicleType: "Innova", fare: "₹5,000" },
        { vehicleType: "Innova Crysta", fare: "₹6,000" }
      ],
      trustNote: CITY_CABS_TRUST_NOTE("Sullurupeta")
    },
    enRouteAttractions: {
      touristSpots: [
        {
          name: "Pulicat Lake",
          description: "Second largest brackish water lagoon, bird sanctuary",
          distanceFromChennai: "60 km"
        }
      ],
      restaurants: [
        {
          name: "Highway Restaurants",
          speciality: "South Indian and Andhra cuisine",
          location: "Along NH16"
        }
      ]
    },
    destinationGuide: {
      about: "Sullurupeta is a mandal headquarters in Tirupati district, Andhra Pradesh. It has grown in importance due to its proximity to Sri City and serves as a residential area for employees working in the nearby industrial zones.",
      history: "Traditionally an agricultural town, Sullurupeta gained significance with the development of Sri City SEZ in the early 2000s, transforming it into a developing urban center.",
      temples: [
        {
          name: "Local Village Temples",
          description: "Various temples dedicated to local deities"
        },
        {
          name: "Nearby Temples",
          description: "Several temples in surrounding villages"
        }
      ],
      educationalInstitutions: [
        { name: "Government Schools", type: "Public Education" },
        { name: "Junior Colleges", type: "Higher Secondary" }
      ],
      industries: [
        { name: "Agriculture", type: "Primary Sector" },
        { name: "Sri City (nearby)", type: "Industrial Hub" },
        { name: "Small businesses", type: "Local Commerce" }
      ],
      landmarks: [
        "Sullurupeta Railway Station",
        "Bus Stand Junction",
        "Agricultural Markets",
        "Gateway to Sri City"
      ]
    },
    localCulture: {
      population: "Approximately 30,000",
      demographics: "Predominantly Telugu-speaking agricultural community",
      culture: "Traditional Andhra culture with strong agricultural roots. Growing urbanization due to proximity to Sri City.",
      traditions: [
        "Agricultural festivals",
        "Village temple celebrations",
        "Traditional weddings and ceremonies"
      ],
      festivals: [
        "Sankranti",
        "Ugadi",
        "Local temple festivals",
        "Bonalu"
      ],
      cuisine: [
        "Traditional Andhra meals",
        "Rice-based dishes",
        "Pickles and papads",
        "Local snacks"
      ],
      mainActivities: [
        "Agriculture and farming",
        "Employment in Sri City",
        "Small-scale trading",
        "Transportation services"
      ]
    },
    agriculture: {
      mainCrops: ["Paddy", "Groundnut", "Pulses"],
      vegetables: ["Tomatoes", "Chillies", "Brinjal"],
      fruits: ["Mango", "Banana"],
      specialties: ["Traditional farming practices"]
    },
    travelTips: {
      bestSeason: "October to March",
      recommendedDuration: "Transit point or day trip",
      thingsToCarry: [
        "ID proof",
        "Cash (limited ATMs)",
        "Water and snacks"
      ],
      additionalTips: [
        "Use as base for Sri City visits",
        "Combine with Tada Falls trip",
        "Book return cab in advance",
        "Local transport limited"
      ]
    }
  },
  {
    id: "chennai-sri-city",
    from: "Chennai",
    to: "Sri City",
    distance: "100 km",
    duration: "2 hours",
    overview: {
      summary: "Sri City is a world-class integrated business city spanning 100 sq km, hosting multinational companies from over 30 countries. It's a model industrial township with excellent infrastructure, green spaces, and sustainable practices.",
      bestTimeToVisit: "Year-round (business destination)",
      highlights: [
        "Integrated business city with 180+ companies",
        "Japanese Zone with major manufacturers",
        "World-class educational institutions (Krea, IIIT)",
        "Sustainable township with green practices",
        "Multi-product Special Economic Zone"
      ]
    },
    transportation: {
      modeOptions: ["Sedan (4 passengers)", "SUV (6-7 passengers)", "Maxi Cab (10-12 passengers)"],
      routeOptions: [
        {
          name: "NH16 via Sullurupeta",
          description: "Main highway route with good road conditions",
          distance: "100 km",
          duration: "2 hours"
        }
      ],
      estimatedFares: [
        { vehicleType: "Sedan", fare: "₹3,000 - ₹3,500" },
        { vehicleType: "SUV", fare: "₹5,500 - ₹6,500" },
        { vehicleType: "Maxi Cab", fare: "₹11,500 - ₹14,000" }
      ],
      trustNote: CITY_CABS_TRUST_NOTE("Sri City")
    },
    enRouteAttractions: {
      touristSpots: [
        {
          name: "Pulicat Lake",
          description: "Large brackish water lagoon with bird sanctuary",
          distanceFromChennai: "60 km"
        },
        {
          name: "Nelapattu Bird Sanctuary",
          description: "Home to spot-billed pelicans and other migratory birds",
          distanceFromChennai: "80 km"
        }
      ],
      restaurants: [
        {
          name: "Sri City Food Courts",
          speciality: "Multicuisine options within the business city",
          location: "Sri City"
        },
        {
          name: "Highway Restaurants",
          speciality: "South Indian cuisine",
          location: "Along NH16"
        }
      ]
    },
    destinationGuide: {
      about: "Sri City is a 100 sq km integrated business city developed by Sri City (India) Private Limited. It's a multi-product SEZ with manufacturing, services, and educational zones. The city is designed as a self-sustained ecosystem with residential, commercial, and recreational facilities.",
      history: "Sri City was conceptualized by Mr. Ravindra Sannareddy and began development in 2008. It has attracted over 180 companies from 30+ countries, including major Japanese, Korean, and European manufacturers.",
      temples: [
        {
          name: "Sri Venkateswara Temple",
          description: "Temple within Sri City premises for employees and residents"
        }
      ],
      educationalInstitutions: [
        { name: "Krea University", type: "Liberal Arts University" },
        { name: "IIIT Sri City", type: "IT Institute" },
        { name: "Great Lakes Institute of Management", type: "Business School" },
        { name: "SRM University (campus)", type: "Engineering" }
      ],
      industries: [
        { name: "Manufacturing (Electronics, Automobiles)", type: "Japanese Zone - Isuzu, Kobelco, etc." },
        { name: "Consumer Goods", type: "Colgate-Palmolive, Kellogg's, Cadbury, PepsiCo" },
        { name: "Solar and Renewable", type: "SunPower, First Solar" },
        { name: "Medical Devices", type: "Alcon, Medtronic" }
      ],
      landmarks: [
        "Sri City Gateway",
        "Central Business District",
        "Japanese Zone",
        "Knowledge Zone (Universities)",
        "Sri City Convention Center"
      ]
    },
    localCulture: {
      population: "Working population of 50,000+, growing residential community",
      demographics: "Highly diverse - employees from across India and international expatriates from Japan, Korea, Europe, USA",
      culture: "Modern corporate culture with international influence. English is widely spoken. Japanese and Korean communities have established their cultural practices.",
      traditions: [
        "Japanese cultural events (Matsuri)",
        "International celebrations",
        "Corporate events and conferences"
      ],
      festivals: [
        "International festivals celebrated by expat communities",
        "Indian festivals with multicultural participation",
        "Sri City Foundation Day"
      ],
      cuisine: [
        "Multicuisine food courts",
        "Japanese restaurants",
        "Korean food options",
        "South Indian and North Indian cuisines"
      ],
      mainActivities: [
        "Manufacturing and assembly",
        "Higher education",
        "Research and development",
        "Business process outsourcing"
      ]
    },
    agriculture: {
      mainCrops: ["Not applicable - Industrial zone"],
      vegetables: ["Local supply from surrounding areas"],
      fruits: ["Sourced from nearby agricultural regions"],
      specialties: ["Organic produce sourced for corporate cafeterias"]
    },
    travelTips: {
      bestSeason: "Year-round",
      recommendedDuration: "Day trip for business; students may stay in hostels",
      thingsToCarry: [
        "ID proof mandatory for entry",
        "Business documents if visiting companies",
        "University/institution appointment if visiting campuses",
        "Company pass/invitation for industry visits"
      ],
      additionalTips: [
        "Pre-authorization required for entry",
        "Contact respective company/institution before visit",
        "Photography restrictions in industrial zones",
        "Regular cab services available from Chennai Airport"
      ]
    }
  },
  {
    id: "chennai-kanchipuram",
    from: "Chennai",
    to: "Kanchipuram",
    distance: "75 km",
    duration: "1.5 hours",
    overview: {
      summary: "Kanchipuram, the 'City of a Thousand Temples', is one of the seven sacred cities of Hinduism and a UNESCO World Heritage candidate. Famous for its ancient temples and world-renowned silk sarees.",
      bestTimeToVisit: "October to March (pleasant weather for temple visits); any time for silk shopping",
      highlights: [
        "Ancient Pallava and Chola temples",
        "World-famous Kanchipuram silk sarees",
        "One of the Pancha Bhoota Stalams",
        "Kamakshi Amman Temple",
        "Ekambareswarar Temple (one of the largest in India)"
      ]
    },
    transportation: {
      modeOptions: ["Sedan (4 passengers)", "SUV (6-7 passengers)", "Maxi Cab (10-12 passengers)"],
      routeOptions: [
        {
          name: "NH48 via Sriperumbudur",
          description: "Main highway route through IT corridor",
          distance: "75 km",
          duration: "1.5 hours"
        },
        {
          name: "Via Poonamallee",
          description: "Alternative route through Poonamallee junction",
          distance: "80 km",
          duration: "2 hours"
        }
      ],
      estimatedFares: [
        { vehicleType: "Sedan", fare: "₹2,200 - ₹2,500" },
        { vehicleType: "SUV", fare: "₹2,700 - ₹3,200" },
        { vehicleType: "Maxi Cab", fare: "₹7,300 - ₹7,800" }
      ],
      trustNote: CITY_CABS_TRUST_NOTE("Kanchipuram")
    },
    enRouteAttractions: {
      touristSpots: [
        {
          name: "Sriperumbudur",
          description: "Birthplace of philosopher Ramanujacharya, historic temple town",
          distanceFromChennai: "45 km"
        },
        {
          name: "Rajiv Gandhi Memorial",
          description: "Memorial at the site of the former Prime Minister's assassination",
          distanceFromChennai: "45 km"
        }
      ],
      restaurants: [
        {
          name: "Saravana Bhavan",
          speciality: "South Indian vegetarian, traditional meals",
          location: "Kanchipuram town"
        },
        {
          name: "Hotel Babji",
          speciality: "Traditional Tamil Brahmin meals, idli-sambar",
          location: "Near bus stand, Kanchipuram"
        }
      ]
    },
    destinationGuide: {
      about: "Kanchipuram, also known as Kanchi, is the district headquarters of Kanchipuram district. It was the capital of the Pallava kingdom and is considered one of the holiest cities in India, sacred to both Shaivites and Vaishnavites.",
      history: "Kanchipuram was a learning center of Tamil and Sanskrit and served as capital of the Pallava dynasty from 4th to 9th century CE. It was later ruled by the Cholas, Vijayanagara Empire, and the Nawabs of Carnatic. The city's temples showcase the evolution of Dravidian architecture.",
      temples: [
        {
          name: "Ekambareswarar Temple",
          description: "One of the largest temples in India, Pancha Bhoota Stalam (Earth element), with 3,500-year-old mango tree"
        },
        {
          name: "Kamakshi Amman Temple",
          description: "One of the 51 Shakti Peethas, seat of Adi Shankaracharya's Kanchi Kamakoti Peetham"
        },
        {
          name: "Varadharaja Perumal Temple",
          description: "One of 108 Divya Desams, famous for the Athigiri Varadar deity"
        },
        {
          name: "Kailasanathar Temple",
          description: "Oldest temple in Kanchipuram built by Pallava king, architectural masterpiece"
        }
      ],
      educationalInstitutions: [
        { name: "Anna University Regional Campus", type: "Engineering" },
        { name: "Pachaiyappa's College", type: "Arts & Science" },
        { name: "Various Sanskrit Patashalas", type: "Traditional Education" }
      ],
      industries: [
        { name: "Silk Saree Weaving", type: "Traditional Handloom" },
        { name: "Temple Economy", type: "Tourism & Pilgrimage" },
        { name: "Small Scale Industries", type: "Manufacturing" }
      ],
      landmarks: [
        "1000+ ancient temples",
        "Kanchi Kamakoti Mutt",
        "Varadaraja Perumal Tank",
        "Silk weaving cooperatives",
        "Ancient city walls"
      ]
    },
    localCulture: {
      population: "Approximately 1.64 lakhs",
      demographics: "Predominantly Tamil-speaking, significant population of traditional weavers and temple priests",
      culture: "Deeply religious culture with strong emphasis on temple traditions, classical arts, and traditional crafts. The city is known for maintaining ancient customs and practices.",
      traditions: [
        "Traditional silk weaving passed through generations",
        "Temple rituals following ancient Agama texts",
        "Classical music and Bharatanatyam dance"
      ],
      festivals: [
        "Brahmotsavam at major temples",
        "Thai Poosam",
        "Panguni Uthiram",
        "Annual temple car festivals"
      ],
      cuisine: [
        "Traditional Tamil Brahmin meals",
        "Temple prasadams",
        "Idli-sambar varieties",
        "Sweet pongal and payasam"
      ],
      mainActivities: [
        "Silk saree weaving",
        "Temple services and priesthood",
        "Tourism and pilgrimage",
        "Traditional crafts"
      ]
    },
    agriculture: {
      mainCrops: ["Paddy", "Groundnut", "Sugarcane"],
      vegetables: ["Brinjal", "Tomato", "Chillies"],
      fruits: ["Mango", "Banana", "Coconut"],
      specialties: ["Mulberry cultivation for silk production"]
    },
    travelTips: {
      bestSeason: "October to March; temple festivals throughout the year",
      recommendedDuration: "Full day or overnight for comprehensive temple visits",
      thingsToCarry: [
        "Traditional clothes for temple visits",
        "Cash for silk shopping (better bargains)",
        "Comfortable walking footwear (remove at temples)",
        "Water bottle (temple visits can be tiring)"
      ],
      additionalTips: [
        "Start early to avoid crowds at popular temples",
        "Visit government silk emporium for authentic sarees",
        "Hire local guide for temple history",
        "Combine with Mahabalipuram for weekend trip"
      ]
    }
  },
  {
    id: "chennai-vellore",
    from: "Chennai",
    to: "Vellore",
    distance: "140 km",
    duration: "3 hours",
    overview: {
      summary: "Vellore is a historic city famous for the magnificent Vellore Fort, the stunning Sripuram Golden Temple, and the renowned CMC Hospital (Christian Medical College). It's an important educational and healthcare hub in Tamil Nadu.",
      bestTimeToVisit: "October to February (pleasant weather); Golden Temple visits best in evening for light show",
      highlights: [
        "Vellore Fort - magnificent 16th-century fortress",
        "Sripuram Golden Temple - covered in 1,500 kg of gold",
        "CMC Hospital - one of India's best healthcare institutions",
        "VIT University - premier educational institution",
        "Jalakandeswarar Temple inside the fort"
      ]
    },
    transportation: {
      modeOptions: ["Sedan (4 passengers)", "SUV (6-7 passengers)", "Maxi Cab (10-12 passengers)"],
      routeOptions: [
        {
          name: "NH48 via Kanchipuram",
          description: "Main highway route through Kanchipuram",
          distance: "140 km",
          duration: "3 hours"
        },
        {
          name: "Via Sriperumbudur-Ranipet",
          description: "Alternative route through IT corridor",
          distance: "145 km",
          duration: "3-3.5 hours"
        }
      ],
      estimatedFares: [
        { vehicleType: "Sedan", fare: "₹2,500 - ₹3,000" },
        { vehicleType: "SUV", fare: "₹3,600 - ₹4,500" },
        { vehicleType: "Maxi Cab", fare: "₹7,800 - ₹8,500" }
      ],
      trustNote: CITY_CABS_TRUST_NOTE("Vellore")
    },
    enRouteAttractions: {
      touristSpots: [
        {
          name: "Kanchipuram",
          description: "Ancient temple city, famous for silk sarees",
          distanceFromChennai: "75 km"
        },
        {
          name: "Ranipet",
          description: "Industrial town with historic churches",
          distanceFromChennai: "120 km"
        }
      ],
      restaurants: [
        {
          name: "Saravana Bhavan",
          speciality: "South Indian vegetarian",
          location: "Vellore town"
        },
        {
          name: "Hotel Palm Tree",
          speciality: "Multicuisine, biryani",
          location: "Near CMC Hospital"
        }
      ]
    },
    destinationGuide: {
      about: "Vellore is the headquarters of Vellore district and a major educational and healthcare hub. The city is built around the historic Vellore Fort and has grown as a center for medical tourism and higher education.",
      history: "Vellore Fort was built in the 16th century by Vijayanagara Empire's feudatory Chinna Bommi Nayaka. The city has witnessed significant historical events including the Vellore Mutiny of 1806, considered the first major rebellion against British rule.",
      temples: [
        {
          name: "Sripuram Golden Temple",
          description: "Lakshmi Narayani Temple covered with 1,500 kg of gold, stunning architecture and spiritual ambiance"
        },
        {
          name: "Jalakandeswarar Temple",
          description: "Ancient Shiva temple inside Vellore Fort, beautiful Vijayanagara architecture"
        },
        {
          name: "Rathinagiri Hill Temple",
          description: "Temple dedicated to Lord Murugan with panoramic city views"
        }
      ],
      educationalInstitutions: [
        { name: "VIT University", type: "Deemed University (Engineering, Management)" },
        { name: "CMC Vellore", type: "Medical College & Hospital" },
        { name: "Voorhees College", type: "Arts & Science" },
        { name: "DKM College", type: "Arts & Science" }
      ],
      industries: [
        { name: "Healthcare & Medical Tourism", type: "CMC Hospital and related services" },
        { name: "Leather Industry", type: "Ranipet-Ambur belt" },
        { name: "Education Sector", type: "VIT and other institutions" }
      ],
      landmarks: [
        "Vellore Fort",
        "Golden Temple (Sripuram)",
        "CMC Hospital complex",
        "VIT University campus",
        "Government Museum inside Fort"
      ]
    },
    localCulture: {
      population: "Approximately 5 lakhs (city), 40 lakhs (district)",
      demographics: "Tamil-speaking majority with significant Muslim and Christian populations",
      culture: "Mix of Tamil tradition and modern educational influence. Known for religious harmony with churches, temples, and mosques coexisting. Strong medical and educational culture.",
      traditions: [
        "Religious harmony - interfaith celebrations",
        "Traditional festivals celebrated by all communities",
        "Educational traditions from missionary era"
      ],
      festivals: [
        "Pongal",
        "Christmas (significant Christian population)",
        "Eid celebrations",
        "Temple festivals at Golden Temple"
      ],
      cuisine: [
        "Vellore biryani (unique local style)",
        "Muslim-influenced non-vegetarian dishes",
        "South Indian vegetarian meals",
        "Street food near Fort area"
      ],
      mainActivities: [
        "Healthcare and medical services",
        "Higher education",
        "Leather manufacturing",
        "Tourism"
      ]
    },
    agriculture: {
      mainCrops: ["Paddy", "Groundnut", "Mangoes"],
      vegetables: ["Tomatoes", "Onions", "Drumstick"],
      fruits: ["Mango (famous Vellore mangoes)", "Banana", "Guava"],
      specialties: ["Vellore mangoes (export quality)", "Floriculture"]
    },
    travelTips: {
      bestSeason: "October to February; visit Golden Temple in evening for best experience",
      recommendedDuration: "1-2 days for complete exploration",
      thingsToCarry: [
        "Traditional clothes for temple visits",
        "Comfortable walking shoes for Fort exploration",
        "Camera (photography allowed in Fort, restricted in Golden Temple)",
        "Cash for local shopping"
      ],
      additionalTips: [
        "Golden Temple entry is free but involves long walking through beautiful gardens",
        "Book CMC Hospital appointments well in advance if visiting for medical purposes",
        "Fort visit best in morning to avoid afternoon heat",
        "Try local Vellore biryani"
      ]
    }
  }
];

export const getRouteById = (id: string): RouteDetail | undefined => {
  return routeDetails.find(route => route.id === id);
};

export const getRouteByDestination = (destination: string): RouteDetail | undefined => {
  return routeDetails.find(route => 
    route.to.toLowerCase() === destination.toLowerCase()
  );
};
