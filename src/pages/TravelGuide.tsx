import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShare from "@/components/SocialShare";
import TimestampBadge from "@/components/TimestampBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MapPin, Clock, Car, Camera, Phone, MessageCircle, Home } from "lucide-react";

const TravelGuide = () => {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/travel-guide#webpage",
        "url": "https://cabschennai.in/travel-guide",
        "name": "How to Reach Mahabalipuram & Kanchipuram from Chennai Airport | Travel Guide",
        "description": "Complete travel guide to reach Mahabalipuram and Kanchipuram from Chennai Airport with distances, routes, and cab booking.",
        "isPartOf": { "@id": "https://cabschennai.in/travel-guide#website" },
        "datePublished": "2024-01-15",
        "dateModified": "2025-12-18"
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/travel-guide#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/travel-guide#organization" }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/travel-guide#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://cabschennai.in/logo.png",
          "width": "250",
          "height": "60"
        }
      },
      {
        "@type": "TouristDestination",
        "@id": "https://cabschennai.in/travel-guide#mahabalipuram",
        "name": "Mahabalipuram UNESCO World Heritage Site",
        "description": "Ancient port city established by Pallava dynasty featuring rock-cut temples, Shore Temple, Five Rathas, and Arjuna's Penance.",
        "touristType": "History enthusiasts, Beach lovers, Photographers",
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "12.6269",
          "longitude": "80.1928"
        }
      },
      {
        "@type": "TouristDestination",
        "@id": "https://cabschennai.in/travel-guide#kanchipuram",
        "name": "Kanchipuram - City of Thousand Temples",
        "description": "One of India's seven sacred cities, famous for ancient temples and handloom silk sarees.",
        "touristType": "Pilgrims, History enthusiasts, Shopping enthusiasts",
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "12.8342",
          "longitude": "79.7036"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/travel-guide#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Travel Guide", "item": "https://cabschennai.in/travel-guide" }
        ]
      },
      {
        "@type": "HowTo",
        "@id": "https://cabschennai.in/travel-guide#howto-mahabalipuram",
        "name": "How to Reach Mahabalipuram from Chennai Airport",
        "description": "Step-by-step guide to travel from Chennai Airport to Mahabalipuram",
        "totalTime": "PT1H30M",
        "step": [
          {
            "@type": "HowToStep",
            "position": 1,
            "name": "Exit Chennai Airport",
            "text": "Exit Chennai International Airport and head towards the taxi pickup area"
          },
          {
            "@type": "HowToStep",
            "position": 2,
            "name": "Take OMR/ECR Route",
            "text": "Connect to Old Mahabalipuram Road (OMR) which merges into East Coast Road (ECR)"
          },
          {
            "@type": "HowToStep",
            "position": 3,
            "name": "Follow ECR Coastal Highway",
            "text": "Drive along the scenic East Coast Road passing Sholinganallur, Kelambakkam, and Kovalam"
          },
          {
            "@type": "HowToStep",
            "position": 4,
            "name": "Arrive at Mahabalipuram",
            "text": "Reach Mahabalipuram in approximately 1-1.5 hours covering 55-60 km"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/travel-guide#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the distance from Chennai Airport to Mahabalipuram?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Mahabalipuram is approximately 55-60 km from Chennai Airport. The journey takes about 1 hour 15 minutes to 1 hour 45 minutes via the scenic East Coast Road (ECR)."
            }
          },
          {
            "@type": "Question",
            "name": "What is the distance from Chennai Airport to Kanchipuram?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Kanchipuram is approximately 70-75 km from Chennai Airport. The journey takes about 1.5 to 2 hours via GST Road (NH 45)."
            }
          },
          {
            "@type": "Question",
            "name": "Can I visit both Mahabalipuram and Kanchipuram in one day?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we offer combined tour packages covering both destinations. A full-day tour of 10-12 hours allows you to explore Shore Temple, Five Rathas in Mahabalipuram and main temples in Kanchipuram."
            }
          },
          {
            "@type": "Question",
            "name": "What is the best time to visit Mahabalipuram temples?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The best time to visit is October to March for pleasant weather. Shore Temple is best visited during sunrise or sunset for magnificent views and photography."
            }
          },
          {
            "@type": "Question",
            "name": "What should I wear when visiting Kanchipuram temples?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Modest clothing is required. Men should wear dhoti or full pants, women should wear sarees, salwar kameez, or long skirts. Avoid shorts, sleeveless tops, and revealing clothing."
            }
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/travel-guide#tour-service",
        "name": "Mahabalipuram & Kanchipuram Tour Service",
        "description": "Heritage tour cab service from Chennai Airport to Mahabalipuram and Kanchipuram",
        "provider": { "@id": "https://cabschennai.in/travel-guide#organization" },
        "offers": {
          "@type": "Offer",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "price": "3500",
            "priceCurrency": "INR",
            "minPrice": "3500",
            "maxPrice": "9500"
          }
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850"
        }
      },
      {
        "@type": "Article",
        "@id": "https://cabschennai.in/travel-guide#article",
        "headline": "Complete Travel Guide: Mahabalipuram & Kanchipuram from Chennai Airport",
        "author": { "@type": "Organization", "name": "City Cabs Chennai" },
        "publisher": { "@id": "https://cabschennai.in/travel-guide#organization" },
        "datePublished": "2024-01-01",
        "dateModified": "2025-01-01"
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/travel-guide#localbusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/og-image.jpg",
        "url": "https://cabschennai.in",
        "telephone": "+91-8428297982",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850"
        }
      }
    ]
  };

  const faqs = [
    {
      question: "What is the distance from Chennai Airport to Mahabalipuram?",
      answer: "Mahabalipuram is approximately 55-60 km from Chennai Airport. The journey takes about 1 hour 15 minutes to 1 hour 45 minutes via the scenic East Coast Road (ECR)."
    },
    {
      question: "What is the distance from Chennai Airport to Kanchipuram?",
      answer: "Kanchipuram is approximately 70-75 km from Chennai Airport. The journey takes about 1.5 to 2 hours via GST Road (NH 45)."
    },
    {
      question: "Can I visit both Mahabalipuram and Kanchipuram in one day?",
      answer: "Yes, we offer combined tour packages covering both destinations. A full-day tour of 10-12 hours allows you to explore Shore Temple, Five Rathas in Mahabalipuram and main temples in Kanchipuram. Sedan package: ₹6,500-7,500, SUV package: ₹8,000-9,500."
    },
    {
      question: "What is the best time to visit Mahabalipuram temples?",
      answer: "The best time to visit is October to March for pleasant weather. Shore Temple is best visited during sunrise or sunset for magnificent views and photography. Summer (April-June) can be very hot."
    },
    {
      question: "What should I wear when visiting Kanchipuram temples?",
      answer: "Modest clothing is required. Men should wear dhoti or full pants, women should wear sarees, salwar kameez, or long skirts. Avoid shorts, sleeveless tops, and revealing clothing."
    }
  ];

  return (
    <>
      <SEOHead path="/travel-guide" />
      <Helmet>
        <title>How to Reach Mahabalipuram & Kanchipuram from Chennai Airport | Travel Guide</title>
        <meta name="description" content="Complete travel guide to reach Mahabalipuram and Kanchipuram from Chennai Airport. Distance, routes, cab booking, tourist attractions. Book Chennai cab service." />
        <meta name="keywords" content="Chennai Airport to Mahabalipuram, Chennai Airport to Kanchipuram, Mahabalipuram cab booking, Kanchipuram taxi Chennai, temple town tour, ECR coastal drive, Kanchipuram silk sarees" />
        <link rel="canonical" href="https://cabschennai.in/travel-guide" />
        <meta property="og:title" content="How to Reach Mahabalipuram & Kanchipuram from Chennai Airport | Travel Guide" />
        <meta property="og:description" content="Complete travel guide to reach Mahabalipuram and Kanchipuram from Chennai Airport. Distance, routes, cab booking, tourist attractions." />
        <meta property="og:url" content="https://cabschennai.in/travel-guide" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mahabalipuram & Kanchipuram Travel Guide from Chennai Airport" />
        <meta name="twitter:description" content="Complete travel guide with distances, routes, attractions, and cab booking information." />
        <script type="application/ld+json">
          {JSON.stringify(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Timestamp Badge */}
        <div className="container px-4 pt-20 pb-2 flex justify-center">
          <TimestampBadge />
        </div>

        {/* Breadcrumb */}
        <div className="container px-4 pt-2 pb-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/" className="flex items-center gap-1">
                    <Home className="h-4 w-4" />
                    Home
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Travel Guide</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
          <div className="container px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Travel Guide: <span className="text-primary">Mahabalipuram</span> & <span className="text-primary">Kanchipuram</span>
            </h1>
            <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto" style={{ textAlign: 'justify' }}>
              Discover the ancient heritage of Tamil Nadu with our comprehensive travel guide to Mahabalipuram and Kanchipuram from Chennai Airport. Plan your perfect day trip or weekend getaway with City Cab Outstation.
            </p>
          </div>
        </section>

        {/* Social Share */}
        <div className="container px-4">
          <SocialShare 
            url="https://cabschennai.in/travel-guide"
            title="Mahabalipuram & Kanchipuram Travel Guide from Chennai Airport"
            description="Complete travel guide with distances, routes, attractions, and cab booking information for Tamil Nadu heritage sites."
          />
        </div>

        {/* Main Content */}
        <section className="container px-4 py-12">
          {/* Mahabalipuram Section */}
          <Card className="mb-8" id="mahabalipuram">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-6 w-6 text-primary" />
                How to Reach Mahabalipuram from Chennai Airport?
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="bg-primary/10 p-4 rounded-lg mb-4">
                <h3 className="font-semibold text-lg mb-2">Quick Facts:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Distance:</strong> Approximately 55-60 km from Chennai Airport</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Travel Time:</strong> 1 hour 15 minutes to 1 hour 45 minutes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Car className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Best Route:</strong> Via East Coast Road (ECR) - Scenic coastal highway</span>
                  </li>
                </ul>
              </div>

              <h3 className="font-semibold text-lg text-primary">About Mahabalipuram:</h3>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                Mahabalipuram, also known as Mamallapuram, is a UNESCO World Heritage Site and one of Tamil Nadu's most famous tourist destinations. This ancient port city was established by the Pallava dynasty in the 7th century CE and is renowned for its magnificent rock-cut temples, monolithic sculptures, and intricate stone carvings. The town sits along the scenic Coromandel Coast of the Bay of Bengal, offering visitors a perfect blend of history, culture, architecture, and natural beauty with pristine beaches.
              </p>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                The Shore Temple, one of India's oldest structural stone temples, stands majestically on the beach shore and is a masterpiece of Dravidian architecture. The Five Rathas (Pancha Rathas) are monolithic rock-cut temples carved from single granite stones, each representing different architectural styles. Arjuna's Penance, also called Descent of the Ganges, is the world's largest bas-relief sculpture measuring 27 meters long and 9 meters high, depicting scenes from Hindu mythology with extraordinary detail. Krishna's Butterball, a massive natural rock boulder balancing on a hillside, defies gravity and has become an iconic symbol of the town. The town also features the Mahishasuramardini Cave Temple with beautiful sculptural panels depicting goddess Durga slaying the buffalo demon.
              </p>

              <h3 className="font-semibold text-lg text-primary mt-4">Route & Transportation:</h3>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                The journey from Chennai International Airport to Mahabalipuram is one of the most scenic coastal drives in South India. After exiting the airport, you connect to the Old Mahabalipuram Road (OMR), which merges into the famous East Coast Road (ECR). This coastal highway runs parallel to the Bay of Bengal, offering stunning views of the sea, fishing villages, backwaters, and beach resorts along the way. The road passes through areas like Sholinganallur, Kelambakkam, and Kovalam before reaching Mahabalipuram.
              </p>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                The ECR is a well-maintained four-lane highway that makes the journey comfortable and enjoyable. Along the route, you'll find several notable landmarks including MGM Dizzee World amusement park, Muttukadu Boat House, Crocodile Bank reptile zoo, and numerous beach resorts and seafood restaurants. The drive itself becomes part of the tourist experience, especially for first-time visitors to Tamil Nadu. Traffic is generally smooth except during peak weekend hours when Chennai residents head to ECR for leisure drives and beach visits.
              </p>

              <h3 className="font-semibold text-lg text-primary mt-4">Best Way to Travel:</h3>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                While public buses operated by state transport corporations connect Chennai and Mahabalipuram, booking a private cab with City Cab Outstation offers the most convenient and comfortable option. A private cab allows you to travel at your own pace, make photo stops along the scenic ECR, visit additional attractions en route, and customize your itinerary. This is particularly valuable for international tourists, elderly travelers, families with children, and those with limited time who want to maximize their sightseeing experience.
              </p>

              <h3 className="font-semibold text-lg text-primary mt-4">What to See in Mahabalipuram:</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Camera className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Shore Temple:</strong> 8th-century structural temple on the beach, best visited during sunrise or sunset for magnificent views and photography.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Camera className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Five Rathas:</strong> Monolithic rock-cut temples showcasing different architectural styles, named after the Pandava brothers from Mahabharata.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Camera className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Arjuna's Penance:</strong> Massive bas-relief carving depicting hundreds of figures from Hindu mythology, considered an architectural marvel.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Camera className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Krishna's Butterball:</strong> Giant natural boulder in precarious balance, perfect for creative photographs and a must-see wonder.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Camera className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Mahabalipuram Beach:</strong> Clean sandy beach ideal for relaxation, sunset views, and trying local seafood at beachside shacks.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Camera className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Crocodile Bank:</strong> En route attraction featuring various reptile species, educational tours, and conservation programs.</span>
                </li>
              </ul>

              <h3 className="font-semibold text-lg text-primary mt-4">Cab Tariff - Chennai Airport to Mahabalipuram:</h3>
              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h4 className="font-semibold text-primary mb-2">Sedan (Round Trip)</h4>
                  <p className="text-xl font-bold">₹3,500 - ₹4,000</p>
                  <p className="text-sm text-muted-foreground mt-1">Including waiting time</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h4 className="font-semibold text-primary mb-2">SUV (Round Trip)</h4>
                  <p className="text-xl font-bold">₹4,500 - ₹5,500</p>
                  <p className="text-sm text-muted-foreground mt-1">For families/groups</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h4 className="font-semibold text-primary mb-2">Full Day Package</h4>
                  <p className="text-xl font-bold">From ₹4,000</p>
                  <p className="text-sm text-muted-foreground mt-1">8hrs / 80km base</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Kanchipuram Section */}
          <Card className="mb-8" id="kanchipuram">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                How to Reach Kanchipuram from Chennai Airport?
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="bg-primary/10 p-4 rounded-lg mb-4">
                <h3 className="font-semibold text-lg mb-2">Quick Facts:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Distance:</strong> Approximately 70-75 km from Chennai Airport</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Travel Time:</strong> 1 hour 30 minutes to 2 hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Car className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Best Route:</strong> Via GST Road (NH 45) or via Poonamallee High Road</span>
                  </li>
                </ul>
              </div>

              <h3 className="font-semibold text-lg text-primary">About Kanchipuram:</h3>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                Kanchipuram, often reverentially called "The City of Thousand Temples" and "The Golden City of Temples," is one of India's seven sacred cities (Sapta Puri) and holds immense religious significance in Hinduism. The city served as the capital of the great Pallava dynasty from the 6th to 9th centuries CE and was a major center of Tamil learning, culture, and religion. Kanchipuram is equally famous as a pilgrimage destination and as the handloom silk weaving capital of India, producing the world-renowned Kanchipuram silk sarees that are prized for their quality, luster, and intricate designs.
              </p>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                The city is home to magnificent temples representing different Hindu traditions. The Kailasanathar Temple, built by the Pallava king Narasimhavarman II, is the oldest structure in Kanchipuram and showcases exquisite Pallava architecture with intricate sandstone carvings. The Ekambareswarar Temple, dedicated to Lord Shiva, is one of the Pancha Bhoota Stalas representing the element of Earth and features a towering 59-meter gopuram (temple tower). The Kamakshi Amman Temple, dedicated to the goddess Parvati, is one of the three most important Shakti Peethas in India. The Varadaraja Perumal Temple and Vaikunta Perumal Temple are magnificent Vishnu temples with stunning sculptural work. The 3,500-year-old mango tree inside Ekambareswarar Temple is believed to have four branches representing the four Vedas and is a major attraction for devotees and botanists alike.
              </p>

              <h3 className="font-semibold text-lg text-primary mt-4">Route & Transportation:</h3>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                There are two main routes from Chennai Airport to Kanchipuram. The most common route is via GST Road (Grand Southern Trunk Road, NH 45), which goes through Tambaram, Chrompet, and Chengalpattu before reaching Kanchipuram. This route is approximately 75 kilometers and is well-connected with a four-lane highway. An alternative route goes via Poonamallee High Road through Porur and Sriperumbudur, which is slightly longer but may be preferred depending on traffic conditions and if you want to visit the Rajiv Gandhi Memorial at Sriperumbudur en route.
              </p>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                The GST Road route is generally preferred as it's more direct and has better road conditions throughout. The highway passes through several towns and offers glimpses of rural Tamil Nadu alongside urban development. Sriperumbudur, about 40 kilometers from Chennai, is the birthplace of the great Vaishnava saint and philosopher Ramanujacharya and can be included as a stop on the way. The journey gives travelers a good sense of the landscape transitioning from coastal Chennai to the inland temple town of Kanchipuram.
              </p>

              <h3 className="font-semibold text-lg text-primary mt-4">Best Way to Travel:</h3>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                While trains and buses connect Chennai and Kanchipuram, booking a private cab service is highly recommended for temple visits. A private cab allows you to visit multiple temples at your own pace, as the major temples are spread across the city. Temple visits require proper time for darshan (viewing of deity), and having your own cab means no rushing between locations. Additionally, if you're interested in shopping for famous Kanchipuram silk sarees, your driver can take you to reputed weaving centers and silk showrooms. City Cab Outstation drivers are familiar with temple timings, locations, parking spots, and can suggest the best sequence for temple visits based on your interests and time available.
              </p>

              <h3 className="font-semibold text-lg text-primary mt-4">What to See in Kanchipuram:</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Ekambareswarar Temple:</strong> Massive Shiva temple with towering gopuram, ancient mango tree, and beautiful architecture representing Earth element.</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Kamakshi Amman Temple:</strong> Principal goddess temple, one of three Shakti Peethas in India, with vibrant religious ceremonies.</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Kailasanathar Temple:</strong> Oldest temple in Kanchipuram built by Pallavas, known for intricate sandstone carvings and small shrines.</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Varadaraja Perumal Temple:</strong> Impressive Vishnu temple with 100-pillar hall showcasing Vijayanagara architectural style.</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Silk Weaving Centers:</strong> Visit handloom weaving units to see traditional Kanchipuram silk saree production and purchase authentic silk.</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Vaikunta Perumal Temple:</strong> Notable for its three-tiered structure with separate shrines dedicated to Lord Vishnu's various forms.</span>
                </li>
              </ul>

              <h3 className="font-semibold text-lg text-primary mt-4">Cab Tariff - Chennai Airport to Kanchipuram:</h3>
              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h4 className="font-semibold text-primary mb-2">Sedan (Round Trip)</h4>
                  <p className="text-xl font-bold">₹4,000 - ₹4,500</p>
                  <p className="text-sm text-muted-foreground mt-1">Including waiting time</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h4 className="font-semibold text-primary mb-2">SUV (Round Trip)</h4>
                  <p className="text-xl font-bold">₹5,000 - ₹6,000</p>
                  <p className="text-sm text-muted-foreground mt-1">For families/groups</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h4 className="font-semibold text-primary mb-2">Full Day Package</h4>
                  <p className="text-xl font-bold">From ₹4,500</p>
                  <p className="text-sm text-muted-foreground mt-1">8hrs / 80km base</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Combined Tour Option */}
          <Card className="mb-8 border-primary/30" id="combined-tour">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
              <CardTitle className="text-primary">Combined Mahabalipuram + Kanchipuram Tour</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4" style={{ textAlign: 'justify' }}>
                Want to experience both UNESCO World Heritage Sites in one trip? We offer combined tour packages covering Mahabalipuram and Kanchipuram from Chennai Airport. This comprehensive full-day tour allows you to explore ancient Pallava rock-cut temples by the sea in Mahabalipuram and then visit the magnificent structural temples of Kanchipuram, providing a complete perspective on Tamil Nadu's rich temple architecture spanning different periods and styles.
              </p>
              <div className="bg-primary/5 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Combined Tour Package:</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• <strong>Duration:</strong> 10-12 hours full day tour</li>
                  <li>• <strong>Coverage:</strong> Shore Temple, Five Rathas, Arjuna's Penance + Main Kanchipuram temples</li>
                  <li>• <strong>Sedan Package:</strong> ₹6,500 - ₹7,500 (including all waiting time)</li>
                  <li>• <strong>SUV Package:</strong> ₹8,000 - ₹9,500 (for families and groups)</li>
                  <li>• <strong>Includes:</strong> Experienced driver, fuel, parking, and flexible itinerary</li>
                  <li>• <strong>Best suited for:</strong> First-time visitors to Tamil Nadu, culture and history enthusiasts, photographers, and families</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Tips for Travelers */}
          <Card className="mb-8" id="travel-tips">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle>Travel Tips & Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Best Time to Visit:</strong> October to March for pleasant weather. Summer (April-June) can be very hot. Start early in the morning to avoid midday heat and crowds.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Temple Dress Code:</strong> Modest clothing required. Men should wear dhoti or full pants, women should wear sarees, salwar kameez, or long skirts. Avoid shorts, sleeveless tops, and revealing clothing.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Temple Timings:</strong> Most temples open 6 AM - 12 PM and 4 PM - 8 PM. Check specific temple timings before planning your visit, especially for large temples with afternoon closures.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Photography:</strong> Photography may be restricted inside temple sanctums. Always ask permission before photographing inside temples. Exterior photography is generally allowed.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Food & Water:</strong> Carry water bottles. Try local South Indian vegetarian meals at temple-area restaurants. Mahabalipuram is famous for seafood at beach shacks.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Shopping:</strong> Kanchipuram silk sarees, stone sculptures, and handicrafts in Mahabalipuram. Negotiate prices and buy from reputable shops.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card className="mb-8" id="travel-guide-faq">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center space-y-6 py-8">
            <h2 className="text-2xl md:text-3xl font-bold">
              Book Your Heritage Tour Today
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto" style={{ textAlign: 'justify' }}>
              Experience the ancient wonders of Mahabalipuram and Kanchipuram with our comfortable cab services. Perfect for families, solo travelers, and groups.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <Phone className="mr-2 h-5 w-5" />
                Call: +91 84282 97982
              </Button>
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Booking
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default TravelGuide;
