import { lazy, Suspense, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
const Footer = lazy(() => import('@/components/Footer'));
import PageStickyNav from '@/components/PageStickyNav';
import SEOHead from '@/components/SEOHead';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Building2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

const contactFaqs = [
  {
    question: "What taxi services does City Cabs Chennai offer?",
    answer: "City Cabs Chennai provides comprehensive taxi services including airport transfers to Chennai International Airport, outstation trips to popular destinations like Pondicherry, Tirupati, Coimbatore, and Bangalore, full-day rentals (12 hours/120 km), half-day rentals (4 hours/40 km), corporate transportation, wedding car rentals, and intercity travel across Tamil Nadu. We operate 24/7 with professional drivers and well-maintained vehicles."
  },
  {
    question: "What types of vehicles are available for booking?",
    answer: "Our diverse fleet includes Hyundai Aura sedans (4 passengers), Toyota Innova Crysta SUVs (6-7 passengers), and Tempo Traveller maxi cabs (12-17 passengers). All vehicles are air-conditioned, regularly serviced, sanitized, and equipped with GPS tracking for your safety and comfort. Choose the perfect vehicle based on your group size and luggage requirements."
  },
  {
    question: "How do I book a taxi with City Cabs Chennai?",
    answer: "Booking is quick and easy! Call us at +91 8428297982 for instant booking, message us on WhatsApp for quick quotes, email booking@cabschennai.in with your travel details, or use our online booking form on this website. We accept advance bookings and provide immediate confirmation with driver details sent to your phone and email."
  },
  {
    question: "What are your taxi rates and pricing structure?",
    answer: "We offer transparent, competitive pricing with no hidden charges. Sedan rates start at ₹12/km, SUV rates at ₹18/km, and Maxi Cab rates at ₹22/km. Airport transfers have fixed rates based on distance. Outstation trips are calculated based on distance and duration. Driver allowance, toll charges, and parking fees are additional. Request a free quote for accurate pricing tailored to your specific journey."
  },
  {
    question: "What areas does City Cabs Chennai serve?",
    answer: "Based in Anna Nagar West Extension, Chennai, we serve all areas of Chennai including T Nagar, Anna Nagar, Velachery, OMR, Guindy, Adyar, Mylapore, and surrounding suburbs. For outstation trips, we cover Tamil Nadu, Kerala, Karnataka, and Andhra Pradesh. Popular routes include Chennai to Pondicherry, Chennai to Bangalore, Chennai to Coimbatore, Chennai to Tirupati, and Chennai to Madurai."
  },
  {
    question: "Is advance booking required for Chennai taxi services?",
    answer: "While we accept last-minute bookings based on availability, advance booking is recommended especially during peak seasons, holidays, festivals, weekends, and for outstation trips. Advance booking ensures vehicle availability, better planning, preferred vehicle selection, and confirmed driver assignment. Book at least 24-48 hours in advance for outstation trips and 2-4 hours for local Chennai taxi services."
  },
  {
    question: "What is one-way drop service and how does it work?",
    answer: "Our one-way drop service allows you to travel from Chennai to any destination without paying for return journey. You only pay for the distance traveled one way plus applicable toll charges. This is ideal for airport pickups/drops, intercity relocations, and outstation travel where you don't need a return ride. Minimum charges apply based on route (typically 140km minimum). Book via phone, WhatsApp, or our website for instant quotes."
  },
  {
    question: "How do I book airport pickup for late-night or early morning flights?",
    answer: "We provide 24/7 airport transfer services for all flight timings including red-eye and early morning flights. Our drivers track your flight status in real-time to adjust for delays. For international arrivals, we offer meet & greet service at the terminal exit with name board display. Book at least 4 hours in advance for domestic flights and 6 hours for international arrivals. Night surcharge of 10% applies between 10 PM - 6 AM."
  },
  {
    question: "What is the one-way fare from Chennai Airport to popular destinations?",
    answer: "One-way drop fares from Chennai Airport (MAA): To T Nagar/Anna Nagar: ₹800-1000 (Sedan), To OMR/Velachery: ₹700-900, To Pondicherry: ₹3000-3300, To Tirupati: ₹3500-4200, To Bangalore: ₹6300-7000. Fares include fuel and driver charges. Toll, permit, parking, and night surcharges are extra. SUVs cost approximately 40% more. Get exact quotes by sharing your pickup and drop locations."
  },
  {
    question: "Do you provide airport transfers for both domestic and international terminals?",
    answer: "Yes, we serve both Domestic Terminal 1 (T1) and International Terminal (T3) at Chennai International Airport (MAA). Our drivers are familiar with terminal layouts, pickup zones, and airport protocols. For arrivals, we wait at designated pickup points with name boards. For departures, we drop at the correct terminal entrance based on your airline. We also provide assistance with luggage and can arrange wheelchair support on request."
  }
];

const branchOffices = [
  {
    name: "City Cabs Chennai Head Office - Anna Nagar",
    address: "#W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai 600101",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5!2d80.1995!3d13.095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5264!2sAnna%20Nagar%20West%20Extension!5e0!3m2!1sen!2sin!4v1701590000000!5m2!1sen!2sin"
  },
  {
    name: "City Cabs Gummidipoondi Branch",
    address: "#4/99, K.A.T Complex, Apple Scans, GNT Road, Gummidipoondi, Thiruvallur, Tamil Nadu 601201",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15532.5!2d80.1095!3d13.4067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a528d2b5c8a2f75%3A0x6b37f9e6c1c2e8a1!2sGummidipoondi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1701590000001!5m2!1sen!2sin"
  },
  {
    name: "City Cabs Sri City Branch",
    address: "Near KREA University, Central Expressway, Appaiahpalem, Chengambakkam, Sri City, Andhra Pradesh 517646",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15524.5!2d79.9895!3d13.5567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d3d7f8c9e1b2d%3A0x5e4a9f8c7b6d5e4a!2sSri%20City%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1701590000002!5m2!1sen!2sin"
  },
  {
    name: "City Cabs Sullurupeta Branch",
    address: "NH-16 Chennai-Kolkata Highway, Near Bus Stand, Sullurupeta, Tirupati District, Andhra Pradesh 524121",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3884.5!2d80.0209!3d13.7009!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSullurupeta%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1701590000003!5m2!1sen!2sin"
  },
  {
    name: "City Cabs Ponneri Branch",
    address: "GNT Road, Near Railway Station, NGO Nagar, Near LNG College, Ponneri, Thiruvallur District, Tamil Nadu 601204",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3886.5!2d80.1944!3d13.3340!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPonneri%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1701590000004!5m2!1sen!2sin"
  },
  {
    name: "City Cabs MAA Chennai Airport Branch",
    address: "Chennai International Airport (MAA), Terminals T1 , T2, T3 & T4 Meenambakkam, Chennai, Tamil Nadu 600027",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3889.5!2d80.1667!3d12.9817!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sChennai%20International%20Airport!5e0!3m2!1sen!2sin!4v1701590000005!5m2!1sen!2sin"
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: formData
      });

      if (error) throw error;

      toast.success('Thank you! We will get back to you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://cabschennai.in/contact#contactpage",
        "url": "https://cabschennai.in/contact",
        "name": "Contact City Cabs Chennai",
        "description": "Get in touch with City Cabs Chennai for reliable taxi services",
        "isPartOf": { "@id": "https://cabschennai.in/#website" }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/#localbusiness-hq",
        "name": "City Cabs Chennai - Head Office",
        "image": "https://cabschennai.in/og-image.jpg",
        "telephone": "+918428297982",
        "email": "booking@cabschennai.in",
        "url": "https://cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "13.095",
          "longitude": "80.1995"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "priceRange": "₹₹",
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": "Gummidipoondi" },
          { "@type": "City", "name": "Ponneri" },
          { "@type": "City", "name": "Sullurupeta" },
          { "@type": "City", "name": "Sri City" },
          { "@type": "Place", "name": "Chennai International Airport (MAA)" }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850"
        },
        "review": [
          { "@type": "Review", "author": { "@type": "Person", "name": "Harini Venkat" }, "datePublished": "2025-10-15", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Called City Cabs at midnight for an emergency hospital trip. They arranged a cab within 15 minutes. Very responsive customer service, available 24/7." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Naveen Prakash" }, "datePublished": "2025-08-25", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "WhatsApp booking was so convenient. Got instant confirmation with driver details. The Gummidipoondi branch pickup was right on time. Great service." }
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/#localbusiness-gummidipoondi",
        "name": "City Cabs Chennai - Gummidipoondi Branch",
        "telephone": "+918428297982",
        "email": "booking@cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#4/99, K.A.T Complex, Apple Scans, GNT Road",
          "addressLocality": "Gummidipoondi",
          "addressRegion": "Thiruvallur, Tamil Nadu",
          "postalCode": "601201",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "13.4067",
          "longitude": "80.1095"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/#localbusiness-sricity",
        "name": "City Cabs Chennai - Sri City Branch",
        "telephone": "+918428297982",
        "email": "booking@cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Near KREA University, Central Expressway, Appaiahpalem, Chengambakkam",
          "addressLocality": "Sri City",
          "addressRegion": "Andhra Pradesh",
          "postalCode": "517646",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "13.5567",
          "longitude": "79.9895"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/#localbusiness-sullurupeta",
        "name": "City Cabs Chennai - Sullurupeta Branch",
        "telephone": "+918428297982",
        "email": "booking@cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "NH-16 Chennai-Kolkata Highway, Near Bus Stand",
          "addressLocality": "Sullurupeta",
          "addressRegion": "Andhra Pradesh",
          "postalCode": "524121",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "13.7009",
          "longitude": "80.0209"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/#localbusiness-ponneri",
        "name": "City Cabs Chennai - Ponneri Branch",
        "telephone": "+918428297982",
        "email": "booking@cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "GNT Road, Near Railway Station",
          "addressLocality": "Ponneri",
          "addressRegion": "Tamil Nadu",
          "postalCode": "601204",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "13.3340",
          "longitude": "80.1944"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/#localbusiness-maa-airport",
        "name": "City Cabs Chennai - MAA Chennai Airport Branch",
        "telephone": "+918428297982",
        "email": "booking@cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Chennai International Airport (MAA), Terminals T1 , T2, T3 & T4 Meenambakkam",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600027",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "12.9817",
          "longitude": "80.1667"
        }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://cabschennai.in/og-image.jpg",
          "width": "1200",
          "height": "630"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+918428297982",
          "contactType": "customer service",
          "email": "booking@cabschennai.in",
        "availableLanguage": ["English", "Tamil", "Hindi"],
          "areaServed": "IN"
        },
        "sameAs": [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/city_taxi_chennai/",
          "https://www.linkedin.com/in/city-taxi-461053227/",
          "https://www.youtube.com/@taxitrends"
        ]
      },
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/contact#webpage",
        "url": "https://cabschennai.in/contact",
        "name": "Contact City Cabs Chennai - 24/7 Taxi Booking",
        "description": "Contact City Cabs Chennai for reliable taxi services. Call +91 8428297982 for airport transfers, outstation cabs, and local taxi booking.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "datePublished": "2024-01-15",
        "dateModified": new Date().toISOString().split('T')[0]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/contact#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://cabschennai.in/contact" }
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/#organization" }
      },
      {
        "@type": "FAQPage",
        "mainEntity": contactFaqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      },
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/#taxiservice",
        "name": "City Cabs Chennai Airport Transfer",
        "serviceType": "Airport Transfer",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": [
          {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": "13.0950",
              "longitude": "80.1995"
            },
            "geoRadius": "50 km",
            "name": "Chennai Metropolitan Area"
          },
          {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": "13.4067",
              "longitude": "80.1095"
            },
            "geoRadius": "25 km",
            "name": "Gummidipoondi Area"
          },
          {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": "13.5567",
              "longitude": "79.9895"
            },
            "geoRadius": "20 km",
            "name": "Sri City Area"
          },
          {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": "13.7009",
              "longitude": "80.0209"
            },
            "geoRadius": "25 km",
            "name": "Sullurupeta Area"
          },
          {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": "13.3340",
              "longitude": "80.1944"
            },
            "geoRadius": "20 km",
            "name": "Ponneri Area"
          },
          {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": "12.9817",
              "longitude": "80.1667"
            },
            "geoRadius": "40 km",
            "name": "MAA Chennai Airport Service Zone"
          }
        ],
        "availableChannel": {
          "@type": "ServiceChannel",
          "servicePhone": "+918428297982",
          "serviceUrl": "https://cabschennai.in"
        }
      },
      {
        "@type": "Place",
        "@id": "https://cabschennai.in/contact#airport",
        "name": "Chennai International Airport",
        "alternateName": "MAA",
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "12.9817",
          "longitude": "80.1667"
        }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/contact#service-airport-transfer",
        "name": "MAA Chennai Airport Transfer Service",
        "serviceType": "Airport Transfer",
        "description": "24/7 reliable, safe and affordable airport transfers to and from Chennai International Airport (MAA) — fixed fares, flight tracking, meet & greet, and intercity drops to Tirupati, Sullurupeta, Sri City, Ponneri, Pondicherry and Bangalore.",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": "Tirupati" },
          { "@type": "City", "name": "Sullurupeta" },
          { "@type": "City", "name": "Sri City" },
          { "@type": "City", "name": "Ponneri" },
          { "@type": "City", "name": "Gummidipoondi" }
        ],
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "INR",
          "lowPrice": "700",
          "highPrice": "5500",
          "offerCount": "20",
          "availability": "https://schema.org/InStock"
        }
      },
      {
        "@type": "ItemList",
        "@id": "https://cabschennai.in/contact#branch-list",
        "name": "City Cabs Chennai Branch Network",
        "numberOfItems": 6,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Anna Nagar Head Office", "url": "https://cabschennai.in/contact#localbusiness-hq" },
          { "@type": "ListItem", "position": 2, "name": "Gummidipoondi Branch", "url": "https://cabschennai.in/contact#localbusiness-gummidipoondi" },
          { "@type": "ListItem", "position": 3, "name": "Sri City Branch", "url": "https://cabschennai.in/contact#localbusiness-sricity" },
          { "@type": "ListItem", "position": 4, "name": "Sullurupeta Branch", "url": "https://cabschennai.in/contact#localbusiness-sullurupeta" },
          { "@type": "ListItem", "position": 5, "name": "Ponneri Branch", "url": "https://cabschennai.in/contact#localbusiness-ponneri" },
          { "@type": "ListItem", "position": 6, "name": "MAA Chennai Airport Branch", "url": "https://cabschennai.in/contact#localbusiness-maa-airport" }
        ]
      }
    ]
  };

  const seo = {
    title: "Contact City Cabs Chennai | 24/7 Taxi Booking | +91 8428297982",
    description: "Contact City Cabs Chennai for reliable, safe & affordable cab service across Chennai, Gummidipoondi, Ponneri, Sullurupeta, Sri City and MAA Airport counter. Call +91 8428297982 for 24/7 airport transfers, outstation cabs and one-way drops.",
    keywords: "Chennai taxi contact, cabs near me Chennai, cab near Gummidipoondi, taxi in Sri City, airport cab Chennai, MAA airport cab counter, Sullurupeta cab, Ponneri taxi, Chennai airport drop taxi, City Cabs booking, drop taxi Chennai"
  };

  return (
    <>
      <SEOHead path="/contact" />
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        
        
        {/* Open Graph - matches title/description */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content="https://cabschennai.in/contact" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        {/* Twitter - matches title/description */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        {/* Sticky Navigation Bar */}
        <PageStickyNav 
          breadcrumbs={[{ label: "Contact" }]}
          shareUrl="https://cabschennai.in/contact"
          shareTitle={seo.title}
          shareDescription={seo.description}
        />
        
        <main className="flex-1">
          {/* Contact Information & Form - Moved to Top */}
          <section className="py-12 bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-b-4 border-primary">
            <div className="container mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-10 text-primary">
                Contact City Cabs Chennai - Your Trusted Transportation Partner
              </h1>
              
              <div className="grid gap-8 lg:grid-cols-2">
                {/* Contact Information */}
                <div className="space-y-6">
                  <Card className="brand-border-card rounded-lg">
                    <CardHeader>
                      <CardTitle>Contact Information</CardTitle>
                      <CardDescription>Get in touch with us through any of these channels</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start gap-4 p-4 rounded-lg contact-input-border">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Phone</h3>
                          <p className="text-muted-foreground">+91 8428297982</p>
                          <p className="text-sm text-muted-foreground">Available 24/7</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-4 rounded-lg contact-input-border">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Email</h3>
                          <p className="text-muted-foreground">booking@cabschennai.in</p>
                          <p className="text-sm text-muted-foreground">We'll respond within 24 hours</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-4 rounded-lg contact-input-border">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Head Office Address</h3>
                          <p className="text-muted-foreground">
                            #W 303, 20th St, C-Sector,<br />
                            Anna Nagar West Extension,<br />
                            Chennai, Tamil Nadu 600101, India
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-4 rounded-lg contact-input-border">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Business Hours</h3>
                          <p className="text-muted-foreground">
                            <strong>24/7 Service Available</strong> (Reservation)<br />
                            Office: Monday - Sunday<br />
                            09:00 hours - 21:00 hours
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="brand-border-card rounded-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                        Quick Links - Instant Support
                      </CardTitle>
                      <CardDescription>Get immediate assistance through multiple channels</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <Button variant="default" size="lg" className="w-full justify-start" asChild>
                          <a href="https://wa.me/918428297982?text=Hello%20City%20Cabs!%20I%20need%20assistance." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with City Cabs Chennai">
                            <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />
                            Chat on WhatsApp
                          </a>
                        </Button>
                        <Button variant="outline" size="lg" className="w-full justify-start border-primary text-primary hover:bg-primary/10" asChild>
                          <a href="tel:+918428297982" aria-label="Call City Cabs Chennai at +91 8428297982">
                            <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                            Call Now - 24/7 Available
                          </a>
                        </Button>
                        <Button variant="outline" size="lg" className="w-full justify-start border-primary text-primary hover:bg-primary/10" asChild>
                          <a href="mailto:booking@cabschennai.in" aria-label="Email City Cabs Chennai">
                            <Mail className="mr-2 h-5 w-5" aria-hidden="true" />
                            Email Us
                          </a>
                        </Button>
                      </div>
                      <div className="mt-4 p-3 bg-primary/5 rounded-lg contact-input-border">
                        <p className="text-sm text-muted-foreground text-center">
                          <strong>Response Time:</strong> Typically within 5 minutes
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Contact Form */}
                <Card className="brand-border-card rounded-lg">
                  <CardHeader>
                    <CardTitle>Send us a Message</CardTitle>
                    <CardDescription>Fill out the form below and we'll get back to you soon</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          aria-required="true"
                          className="contact-input-border focus:border-primary"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          aria-required="true"
                          className="contact-input-border focus:border-primary"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          aria-required="true"
                          className="contact-input-border focus:border-primary"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={5}
                          required
                          aria-required="true"
                          className="contact-input-border focus:border-primary"
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Branch Offices Section - 3 Horizontal Cards with Maps */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-4 text-primary">
                <Building2 className="inline-block h-8 w-8 mr-2 mb-1" />
                City Cabs Chennai Branch Offices
              </h2>
              <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
                Visit any of our conveniently located offices across Tamil Nadu and Andhra Pradesh for in-person assistance with your travel needs.
              </p>
              
              <div className="grid gap-6 md:grid-cols-3">
                {branchOffices.map((office, index) => (
                  <Card key={index} className="brand-border-card rounded-lg overflow-hidden h-full flex flex-col">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                        {office.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <p className="text-muted-foreground text-sm mb-4 flex-1">
                        {office.address}
                      </p>
                      <div className="w-full h-[200px] rounded-lg overflow-hidden border-2 border-primary/20">
                        <iframe 
                          src={office.mapEmbed}
                          width="100%" 
                          height="100%"
                          style={{ border: 0 }}
                          loading="lazy"
                          title={`${office.name} Location Map`}
                          allowFullScreen
                          referrerPolicy="no-referrer-when-downgrade"
                          aria-label={`Google Maps showing ${office.name}`}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* SEO/AEO Service Coverage & Trust Block */}
          <section className="py-16 bg-background" aria-labelledby="coverage-heading">
            <div className="container mx-auto px-4">
              <h2 id="coverage-heading" className="text-3xl font-bold text-center mb-4 text-primary">
                Reliable, Safe & Affordable Cab Service Across Chennai, Tamil Nadu & Andhra Pradesh
              </h2>
              <p className="text-center text-muted-foreground mb-10 max-w-3xl mx-auto text-justify">
                City Cabs Chennai operates a 6-branch network covering Anna Nagar (HQ), Gummidipoondi, Ponneri, Sullurupeta, Sri City and a dedicated branch is very near Chennai International Airport (MAA). Whether you need a quick local ride, a cross-state outstation trip, or a 24/7 airport transfer, our verified drivers, GPS-tracked fleet and transparent fixed fares deliver a consistently safe, secure and affordable experience for families, corporates, NRIs and international travellers.
              </p>

              <Card className="brand-border-card rounded-lg mb-8 max-w-5xl mx-auto bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl text-primary">
                    <MapPin className="h-6 w-6 flex-shrink-0" />
                    MAA Airport Transfers — Our Most-Booked Service
                  </CardTitle>
                  <CardDescription className="text-base">
                    Chennai International Airport (MAA) transfers are the #1 service chosen by our customers for intercity travel — both arrivals and departures, including red-eye and early-morning flights.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="grid md:grid-cols-2 gap-3 text-sm text-foreground/90">
                    <li className="flex gap-2"><span className="text-primary font-bold">✓</span> Real-time flight tracking with free wait time on delays</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">✓</span> Meet & greet at T1 (Domestic) and T3 (International) with name board</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">✓</span> Fixed transparent fares — no surge, no hidden charges</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">✓</span> Sanitised AC sedans, SUVs and Tempo Travellers (4–17 seats)</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">✓</span> Direct intercity drops: MAA → Tirupati, Sullurupeta, Sri City, Ponneri, Pondicherry, Bangalore, Vellore, Mahabalipuram</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">✓</span> 24/7 helpline, GPS-tracked rides, multilingual drivers (English, Tamil, Hindi)</li>
                  </ul>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto mb-10">
                <Card className="brand-border-card rounded-lg">
                  <CardHeader>
                    <CardTitle className="text-base text-primary">Safety First</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 text-sm text-muted-foreground text-justify">
                    Police-verified, background-checked drivers. Every vehicle GPS-tracked in real time. 24/7 emergency helpline and SOS support for women and solo travellers.
                  </CardContent>
                </Card>
                <Card className="brand-border-card rounded-lg">
                  <CardHeader>
                    <CardTitle className="text-base text-primary">Transparent Pricing</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 text-sm text-muted-foreground text-justify">
                    Fixed airport fares from ₹700, sedans from ₹12/km, SUVs from ₹18/km. Instant WhatsApp quotes, no surge pricing, no hidden tolls — what you see is what you pay.
                  </CardContent>
                </Card>
                <Card className="brand-border-card rounded-lg">
                  <CardHeader>
                    <CardTitle className="text-base text-primary">Wide Coverage</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 text-sm text-muted-foreground text-justify">
                    6 physical branches plus 350+ Tamil Nadu locations served. Outstation reach across Tamil Nadu, Andhra Pradesh, Karnataka and Kerala — round-trip or one-way.
                  </CardContent>
                </Card>
              </div>

              <div className="max-w-5xl mx-auto">
                <h3 className="text-xl font-semibold text-primary mb-3 text-center">Cab Service Available Across</h3>
                <p className="text-sm text-muted-foreground leading-relaxed text-justify">
                  Chennai · Anna Nagar · T Nagar · Velachery · OMR · Adyar · Guindy · Tambaram · Meenambakkam · MAA Chennai International Airport (T1 & T3) · Gummidipoondi · Ponneri · Tiruvallur · Sullurupeta · Sri City · Tada · Naidupet · Tirupati · Pondicherry · Mahabalipuram · Vellore · Kanchipuram · Bangalore · Coimbatore · Madurai · Trichy · Salem · Tanjore · Rameshwaram · Kanyakumari
                </p>
              </div>
            </div>
          </section>

          {/* FAQ Section with Accordion */}
          <section className="py-16 bg-secondary/5">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-4 text-primary">Frequently Asked Questions - Chennai Taxi Services</h2>
              <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-justify">
                Get answers to common questions about City Cabs Chennai taxi services, airport transfers, outstation trips, one-way drops, vehicle options, booking process, payment methods, and more.
              </p>
              
              <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="space-y-3">
                  {contactFaqs.map((faq, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`faq-${index}`}
                      className="border rounded-lg px-6 bg-background shadow-sm"
                    >
                      <AccordionTrigger className="text-left hover:no-underline py-4">
                        <span className="font-semibold text-primary text-sm md:text-base">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-sm md:text-base pb-4 text-justify">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          {/* Live Chat Widget Section - Uniform CTA Styles */}
          <section className="py-16 bg-gradient-to-r from-secondary/5 to-primary/5 border-y-2 border-primary">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <MessageCircle className="h-16 w-16 text-primary mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-3xl font-bold mb-4 text-primary">Need Immediate Assistance? Chat With Us Now!</h2>
                <p className="text-lg text-muted-foreground mb-8 text-justify">
                  Get instant support through our live chat channels. Whether you need urgent taxi booking, have questions about our services, want to modify an existing booking, or need assistance with your journey, our customer support team is available 24/7 to help you. Connect via WhatsApp for fastest response time or call us directly for immediate booking confirmation.
                </p>
                <div className="grid gap-4 md:grid-cols-2 max-w-2xl mx-auto">
                  {/* Blue Filled Button */}
                  <Button size="lg" className="h-16 text-lg bg-primary hover:bg-primary/90" asChild>
                    <a href="https://wa.me/918428297982?text=Hello%20City%20Cabs!%20I%20need%20assistance%20with%20booking." target="_blank" rel="noopener noreferrer" aria-label="Start WhatsApp chat with City Cabs Chennai">
                      <MessageCircle className="mr-2 h-6 w-6" aria-hidden="true" />
                      WhatsApp Live Chat
                    </a>
                  </Button>
                  {/* Blue Border, No Fill Button */}
                  <Button size="lg" variant="outline" className="h-16 text-lg border-2 border-primary text-primary bg-transparent hover:bg-primary/10" asChild>
                    <a href="tel:+918428297982" aria-label="Call City Cabs Chennai now">
                      <Phone className="mr-2 h-6 w-6" aria-hidden="true" />
                      Call Now - 24/7
                    </a>
                  </Button>
                </div>
                <div className="mt-6 p-4 bg-primary/10 rounded-lg border-2 border-primary/20">
                  <p className="text-sm font-semibold text-primary">
                    ⚡ Average Response Time: Under 2 Minutes | Available in English, Tamil & Hindi
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Thank You Section - Uniform CTA Styles */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16 border-t-4 border-primary">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold mb-4 text-primary">Thank You for Choosing City Cabs Chennai!</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6 text-justify">
                We sincerely appreciate your interest in City Cabs Chennai, the leading taxi service provider in Chennai and Tamil Nadu. 
                Whether you're planning an airport transfer, outstation trip, wedding transportation, corporate travel, or daily commute, we're committed to 
                making your journey safe, comfortable, and memorable. Your trust drives us to maintain the highest standards of service, 
                cleanliness, and punctuality. Our professional drivers and well-maintained fleet are ready to serve you 24/7.
              </p>
              <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-8 text-justify">
                Thank you for choosing City Cabs Chennai - where every journey matters. We look forward to serving you and making your travel experience exceptional!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {/* Blue Filled Button */}
                <Link to="/#booking">
                  <Button size="lg" className="bg-primary hover:bg-primary/90" aria-label="Book your ride now with City Cabs Chennai">
                    Book Your Ride Now
                  </Button>
                </Link>
                {/* Red Border, No Fill Button */}
                <Link to="/about">
                  <Button size="lg" variant="outline" className="border-2 border-secondary text-secondary bg-transparent hover:bg-secondary/10" aria-label="Learn more about City Cabs Chennai">
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          {/* About Paragraph - Moved to Bottom for SEO */}
          <section className="py-16 bg-background border-t">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold text-center mb-6 text-primary">About City Cabs Chennai</h2>
                <p className="text-lg text-muted-foreground text-justify leading-relaxed">
                  Welcome to City Cabs Chennai, your premier taxi service provider in Chennai and Tamil Nadu. We specialize in airport transfers, outstation trips, full-day and half-day rentals, and intercity travel. Our professional drivers ensure safe, comfortable, and punctual service 24/7. Located in Anna Nagar West Extension, Chennai, we offer competitive rates, well-maintained vehicles including sedans, SUVs, and maxi cabs, and instant booking through phone, email, or WhatsApp. Whether you need a quick airport pickup, a family trip to Pondicherry, or corporate transportation, City Cabs Chennai delivers reliable service with a smile. Our fleet includes Hyundai Aura sedans, Toyota Innova Crysta SUVs, and Tempo Traveller maxi cabs to accommodate all your travel needs. Contact us today for hassle-free booking and experience the difference of traveling with Chennai's most trusted cab service.
                </p>
              </div>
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
