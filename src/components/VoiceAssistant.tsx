import { useState, useRef, useEffect, useCallback } from "react";
import { ONEWAY_RATES, ROUNDTRIP_RATES, AIRPORT_SLABS, LOCAL_PACKAGES, calculateFare } from "@/lib/pricing";
import { Mic, X, Loader2, Pause, Play, ChevronLeft, ChevronRight, Sparkles, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import { useAssistantState } from "@/hooks/useAssistantState";
import { allRoutes } from "@/data/allRoutes";
import cityCabsLogo from "@/assets/city-cabs-logo-64.webp";

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

interface Topic {
  label: string;
  query: string;
  category: 'faq' | 'tariff' | 'routes' | 'services' | 'general' | 'luxury' | 'travel';
}

// FAQ Topics synced from main FAQ component
const FAQ_TOPICS: Topic[] = [
  { label: "Ekam Campus Transfers", query: "What are the owner-confirmed fares between Chennai Airport, Tirupati Airport or Nemam and Ekam campuses or Oneness headquarters?", category: "faq" },
  { label: "Sullurupeta Fares", query: "What are the fixed Sullurupeta to Chennai Airport and Chennai Central Sedan, SUV and Crysta fares?", category: "faq" },
  { label: "Book Outstation Cab", query: "How do I book an outstation cab from Chennai?", category: 'faq' },
  { label: "Chennai to Bangalore Fare", query: "What is the one-way cab fare from Chennai to Bangalore?", category: 'faq' },
  { label: "Airport Pickup", query: "Do you provide airport pickup services in Chennai?", category: 'faq' },
  { label: "Driver Details", query: "When are driver and vehicle details shared?", category: 'faq' },
  { label: "Cancellation Policy", query: "What is your cancellation policy for cab bookings?", category: 'faq' },
  { label: "Multiple Stops", query: "Can I make multiple stops during an outstation trip?", category: 'faq' },
  { label: "Vehicle Types", query: "What types of vehicles are available for booking?", category: 'faq' },
  { label: "Fare Calculation", query: "How is the cab fare calculated for outstation trips?", category: 'faq' },
  { label: "Payment Methods", query: "What payment methods do you accept for cab bookings?", category: 'faq' },
  { label: "Tirupati Darshan", query: "Do you provide cabs for Tirupati darshan from Chennai?", category: 'faq' },
  { label: "Minimum Kilometer", query: "Is there a minimum kilometer charge for one-way drop trips?", category: 'faq' },
  { label: "Multi-day Booking", query: "Can I book a cab for multiple days or outstation tour packages?", category: 'faq' },
  { label: "Chennai to Pondicherry", query: "How much does a cab from Chennai to Pondicherry cost?", category: 'faq' },
  { label: "Best Cab Service", query: "What is the best cab service in Chennai for outstation travel?", category: 'faq' },
  { label: "Corporate Travel", query: "Do you offer cab service for corporate travel and events?", category: 'faq' },
  { label: "Night Booking Safety", query: "Is it safe to book a cab late at night from Chennai?", category: 'faq' },
  { label: "Wedding Cars", query: "Can I book a cab for wedding or special occasions?", category: 'faq' },
  { label: "Flight Delay", query: "What if my flight is delayed for airport pickup?", category: 'faq' },
  { label: "Modify Booking", query: "Can I change my booking date or destination after confirmation?", category: 'faq' },
  { label: "Refund Policy", query: "What is your refund policy for cancelled bookings?", category: 'faq' },
  { label: "Privacy Policy", query: "How do you handle my personal data and privacy?", category: 'faq' },
];

// Tariff Topics — every figure is read from the fare engine (src/lib/pricing.ts).
const OW = ONEWAY_RATES, RT = ROUNDTRIP_RATES, AP = AIRPORT_SLABS;
const minOneWay = (v: "sedan" | "suv") => calculateFare({ serviceType: "outstation_oneway", vehicleType: v, distanceKm: 1 }).total;
const TARIFF_TOPICS: Topic[] = [
  { label: "Outstation Per KM Rate", query: `What is the per kilometer rate for outstation one-way drop from Chennai? Outstation one-way drop rates are Sedan ${OW.sedan.perKm} rupees per kilometer and SUV ${OW.suv.perKm} rupees per kilometer, with a minimum of ${OW.sedan.minBillableKm} kilometers. Innova Crysta is ${OW.crysta.perKm} rupees per kilometer with a minimum of ${OW.crysta.minBillableKm} kilometers. Tempo Traveller is round trip only at ${RT.tempo.perKm} rupees per kilometer; a one-way request is billed as a round trip. Driver allowance is extra.`, category: 'tariff' },
  { label: "Airport to City Cost", query: `How much does a cab from Chennai Airport to city cost? Chennai Airport transfers are priced by distance. Sedan starts at ${AP.sedan[0].price} rupees up to ${AP.sedan[0].maxKm} kilometers, SUV from ${AP.suv[0].price} rupees, Innova Crysta from ${AP.crysta[0].price} rupees up to 20 kilometers, and Tempo Traveller from ${AP.tempo[0].price} rupees up to 20 kilometers. There is no night surcharge.`, category: 'tariff' },
  { label: "Local Package", query: `What is included in the Local Chennai package? Half Day includes 6 hours and 60 kilometers at 1800 rupees for Sedan or 2700 rupees for SUV. Full Day includes 12 hours and 120 kilometers at 3300 rupees for Sedan or 4700 rupees for SUV. For local full-day packages, exceeding either 12 hours or 120 kilometers moves the booking to the next applicable package level. Each additional level costs 250 rupees for a Sedan or 350 rupees for an SUV and covers an additional 1 hour and 10 kilometers. If both limits are exceeded within the same level, only one increment applies. Additional usage is calculated and confirmed by our operations team. Online booking covers up to 12 hours and 120 kilometers only; any additional usage is calculated and confirmed manually by our operations team. Tempo Traveller is ${LOCAL_PACKAGES['8hr-80km'].tempo} rupees for 8 hours and 80 kilometers; any booking over 8 hours is strictly billed as the 12 hours and 120 kilometers package at ${LOCAL_PACKAGES['12hr-120km'].tempo} rupees.`, category: 'tariff' },
  { label: "Toll Charges", query: `Are toll charges included in the cab fare? On per kilometer trips, toll charges, parking fees, interstate permit charges and hill station entry fees are additional and charged as per actuals. Published all-inclusive route fares already include them.`, category: 'tariff' },
  { label: "Driver Allowance", query: `What is the driver bata allowance for outstation trips? On one-way trips, driver allowance is ${OW.sedan.driverBata} rupees per day for Sedan, ${OW.suv.driverBata} rupees for SUV and Innova Crysta, and ${OW.tempo.driverBata} rupees for Tempo Traveller. On round trips it is ${RT.sedan.driverBata} rupees for Sedan, ${RT.suv.driverBata} rupees for SUV, ${RT.crysta.driverBata} rupees for Innova Crysta and ${RT.tempo.driverBata} rupees for Tempo Traveller. Local packages have no driver allowance.`, category: 'tariff' },
  { label: "Minimum Fare", query: `What is the minimum fare for an outstation one-way trip? Minimum billing is ${OW.sedan.minBillableKm} kilometers for Sedan and SUV: ${minOneWay('sedan')} rupees for Sedan and ${minOneWay('suv')} rupees for SUV, including driver allowance. Innova Crysta has a ${OW.crysta.minBillableKm} kilometer minimum. Tempo Traveller is billed as a round trip.`, category: 'tariff' },
  { label: "Night Surcharge", query: "Is there a night surcharge? No night surcharge applies to airport transfers or local packages. Outstation round trips only: a pickup or drop between 23:00 and 05:00 may attract a driver allowance confirmed in the quotation. All-inclusive fares remain unchanged.", category: 'tariff' },
  { label: "Tempo Traveller", query: `Do you provide Tempo Traveller for groups? Yes. 12 plus 1 seater Tempo Travellers are standard, with 18, 21 and 24 seaters on demand. Outstation is round trip only at ${RT.tempo.perKm} rupees per kilometer with a minimum of ${RT.tempo.minKmPerDay} kilometers per day.`, category: 'tariff' },
];

// Quick Pricing Summary for voice
const PRICING_SUMMARY: Topic = {
  label: "Quick Pricing",
  query: `Tell me about your pricing. Airport Transfer starts from ${AP.sedan[0].price} rupees. Outstation One-Way is ${OW.sedan.perKm} rupees per kilometer for a Sedan. Round Trip is ${RT.sedan.perKm} rupees per kilometer for a Sedan. Local Half Day is ${LOCAL_PACKAGES["6hr-60km"].sedan} rupees. For more details, visit our tariff page at cabschennai.in/tariff`,
  category: 'tariff'
};

// Route & Destination Topics — derived from allRoutes.ts so the voice assistant
// always stays in sync with the canonical 48 indexable outstation routes.
const ROUTE_TOPICS: Topic[] = allRoutes.map((r) => ({
  label: r.to,
  query: `Tell me about Chennai to ${r.to} cab. Distance is approximately ${r.distance} kilometers. Visit cabschennai.in/chennai-to-${r.id.replace(/^chennai-/, '')}-taxi for fare and booking.`,
  category: 'routes' as const,
}));

// Service Topics — every dedicated service landing page
const SERVICE_TOPICS: Topic[] = [
  { label: "Airport Cabs", query: "Tell me about airport transfer services. We provide pre-booked 24/7 Chennai Airport pickup and drop. Flight monitoring is available for applicable pre-booked airport bookings. Name board meet and greet at the current airport pickup point. Prices start from 800 rupees. Visit cabschennai.in/airport-transfers.", category: 'services' },
  { label: "One Way Drop", query: "Tell me about one-way cab service from Chennai. Pay only for one-way travel with no return charges. Sedan at 15 rupees per kilometer. SUV at 22 rupees per kilometer. Visit cabschennai.in/one-way-cab-chennai.", category: 'services' },
  { label: "Outstation Taxi", query: "Tell me about outstation taxi from Chennai. We cover 48 destinations across South India with sedan, SUV and tempo traveller options. Visit cabschennai.in/outstation-taxi-chennai.", category: 'services' },
  { label: "Round Trip", query: "Tell me about round trip cab service. Book for multi-day tours with flexible itinerary. Sedan at 14 rupees per kilometer. SUV at 18 rupees per kilometer. Minimum 250 kilometers per day. Visit cabschennai.in/round-trip-taxi-chennai.", category: 'services' },
  { label: "Local Packages", query: "Tell me about local Chennai cab packages. Half Day package is 6 hours and 60 kilometers at 1800 rupees. Full Day is 12 hours and 120 kilometers at 3300 rupees for Sedan or 4700 rupees for SUV. For local full-day packages, exceeding either 12 hours or 120 kilometers moves the booking to the next applicable package level. Each additional level costs 250 rupees for a Sedan or 350 rupees for an SUV and covers an additional 1 hour and 10 kilometers. If both limits are exceeded within the same level, only one increment applies. Additional usage is calculated and confirmed by our operations team.", category: 'services' },
  { label: "Tempo Traveller", query: "Tell me about Tempo Traveller services. 12 plus 1 seater vehicles as standard, with 18, 21 and 24 seaters on demand, for group travel, weddings, and corporate events. Outstation is round trip only at 25 rupees per kilometer. Visit cabschennai.in/tempo-traveller-chennai.", category: 'services' },
  { label: "Corporate Cab", query: "Tell me about corporate cab service in Chennai. GST invoices available on request. Visit cabschennai.in/corporate-cab-chennai.", category: 'services' },
  { label: "Night Taxi", query: "Tell me about night taxi in Chennai. Late-night airport, station and outstation pickups on advance booking. No night surcharge. Visit cabschennai.in/night-taxi-chennai.", category: 'services' },
  { label: "Wedding Cars", query: "Tell me about wedding car hire in Chennai. Decorated premium vehicles including Innova Crysta and Fortuner for wedding processions. Visit cabschennai.in/wedding-car-hire-chennai.", category: 'services' },
  { label: "Luxury Car Rental", query: "Tell me about luxury car rental in Chennai. Premium fleet includes Innova Crysta, Innova Hycross, Kia Carnival, Fortuner and Vellfire. Innova Crysta is 21 rupees per kilometer and Innova Hycross is 27 rupees per kilometer. Visit cabschennai.in/luxury-car-rental-chennai.", category: 'luxury' },
  { label: "Hotel Comparison", query: "Tell me about the hotel comparison tool. Compare top Chennai hotels side by side for ratings, distances, amenities, and wedding venues at cabschennai.in/hotel-comparison.", category: 'travel' },
];

// General Topics
const GENERAL_TOPICS: Topic[] = [
  { label: "Book Now", query: "How do I book a cab with City Cabs? You can book by calling plus 91 8 4 2 8 2 9 7 9 8 2, or via WhatsApp, or through our website booking form at cabschennai.in/cab-booking-chennai.", category: 'general' },
  { label: "Contact", query: "What is your contact number? Call us at plus 91 8 4 2 8 2 9 7 9 8 2 or message on WhatsApp at the same number. Trips run 24/7 on advance booking, subject to confirmation. Human phone support is 05:00 to 22:00 IST; automated assistance is available overnight.", category: 'general' },
  { label: "WhatsApp Booking", query: "How can I book via WhatsApp? Send your travel details to plus 91 8 4 2 8 2 9 7 9 8 2 on WhatsApp. Include pickup location, drop location, date, time, and vehicle preference.", category: 'general' },
  { label: "24/7 Service", query: "Do you operate 24 hours? City Cabs offers 24/7 service on advance booking, including holidays. Human dispatch and support is 05:00 to 22:00, and AI support covers 22:01 to 04:59.", category: 'general' },
  { label: "Travel Guide", query: "Tell me about the travel guide for Mahabalipuram and Kanchipuram from Chennai Airport. Visit cabschennai.in/travel-guide for details.", category: 'travel' },
  { label: "Sitemap", query: "Where can I find all pages on your website? Visit cabschennai.in/sitemap for the full visual sitemap with every service, route and locality we cover.", category: 'general' },
  { label: "Refund Policy", query: "What is your refund policy? Refunds are processed within 3 to 5 business days for card payments and instant for UPI. Full details at cabschennai.in/refund-policy.", category: 'general' },
  { label: "Cancellation", query: "What is your cancellation policy? Free cancellation more than 6 hours before pickup, 10 percent of fare within 6 hours, 25 percent for no-shows. Full details at cabschennai.in/cancellation-policy.", category: 'general' },
  { label: "Privacy", query: "How do you protect my data? We collect only essential booking details and never share with third parties. Full privacy policy at cabschennai.in/privacy-policy.", category: 'general' },
];

// All topics combined
const ALL_TOPICS: Topic[] = [
  PRICING_SUMMARY,
  ...FAQ_TOPICS,
  ...TARIFF_TOPICS,
  ...ROUTE_TOPICS,
  ...SERVICE_TOPICS,
  ...GENERAL_TOPICS,
];

// Priority topics that always appear first (shuffled among themselves)
const PRIORITY_LABELS = ['Quick Pricing', 'Airport Cabs', 'One Way Drop', 'Outstation Per KM Rate', 'Book Now', 'Pondicherry', 'Tirupati', 'Bangalore', 'Luxury Car Rental', 'Tempo Traveller'];

// Local storage key for user preferences
const USER_TOPICS_KEY = 'citycabs_voice_topics';

const VoiceAssistant = () => {
  const { activeAssistant, openVoiceAssistant, closeAll } = useAssistantState();
  const isOpen = activeAssistant === "voice";
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Topics state with user preference tracking
  const [displayTopics, setDisplayTopics] = useState<Topic[]>([]);
  const [userSelectedTopics, setUserSelectedTopics] = useState<string[]>([]);

  // Load user preferences from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(USER_TOPICS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setUserSelectedTopics(parsed.slice(0, 3)); // Keep only top 3
        }
      }
    } catch (e) {
      console.log('Could not load topic preferences');
    }
  }, []);

  // Smart topic selection based on user preferences
  const getSmartTopics = useCallback(() => {
    // Start with user's preferred topics (if any)
    const preferredTopics: Topic[] = [];
    userSelectedTopics.forEach(label => {
      const topic = ALL_TOPICS.find(t => t.label === label);
      if (topic) preferredTopics.push(topic);
    });

    // Get priority topics (excluding user preferences already added)
    const priorityTopics = ALL_TOPICS.filter(t => 
      PRIORITY_LABELS.includes(t.label) && !userSelectedTopics.includes(t.label)
    );

    // Get remaining topics
    const remainingTopics = ALL_TOPICS.filter(t => 
      !PRIORITY_LABELS.includes(t.label) && !userSelectedTopics.includes(t.label)
    );

    // Shuffle priority topics
    const shuffledPriority = [...priorityTopics].sort(() => Math.random() - 0.5);
    
    // Shuffle remaining topics
    const shuffledRemaining = [...remainingTopics].sort(() => Math.random() - 0.5);

    // Combine: user preferences first, then priority, then rest
    return [...preferredTopics, ...shuffledPriority, ...shuffledRemaining];
  }, [userSelectedTopics]);

  useEffect(() => {
    if (isOpen) {
      setDisplayTopics(getSmartTopics());
      // Reshuffle every 30 seconds while the panel is open so suggestions
      // stay fresh and surface a wider slice of the catalog.
      const interval = setInterval(() => setDisplayTopics(getSmartTopics()), 30000);
      return () => clearInterval(interval);
    }
  }, [isOpen, getSmartTopics]);

  // Track topic selection for personalization
  const trackTopicSelection = (label: string) => {
    const newSelections = [label, ...userSelectedTopics.filter(t => t !== label)].slice(0, 3);
    setUserSelectedTopics(newSelections);
    try {
      localStorage.setItem(USER_TOPICS_KEY, JSON.stringify(newSelections));
    } catch (e) {
      console.log('Could not save topic preference');
    }
  };

  // Get soft female voice - same as Chatbot for consistency
  const getSoftFemaleVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    // Priority list of soft, natural female voices
    const preferredVoices = ['Samantha', 'Victoria', 'Karen', 'Moira', 'Fiona', 'Google UK English Female', 'Microsoft Zira'];
    for (const name of preferredVoices) {
      const voice = voices.find(v => v.name.includes(name));
      if (voice) return voice;
    }
    // Fallback to any English female voice
    const englishFemale = voices.find(v => 
      v.lang.startsWith('en') && 
      (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('woman'))
    );
    if (englishFemale) return englishFemale;
    // Final fallback to any English voice
    return voices.find(v => v.lang.startsWith('en')) || voices[0];
  };

  // Format text for speech - improved pronunciation
  const formatForSpeech = (text: string): string => {
    let formatted = text;
    
    // Replace rupee symbols with "rupees"
    formatted = formatted.replace(/₹\s*/g, 'rupees ');
    formatted = formatted.replace(/Rs\.?\s*/gi, 'rupees ');
    formatted = formatted.replace(/INR\s*/gi, 'rupees ');
    
    // Fix "hrs" and "hours" pronunciation
    formatted = formatted.replace(/(\d+)\s*hrs?\b/gi, '$1 hours');
    formatted = formatted.replace(/(\d+)\s*hr\b/gi, '$1 hour');
    
    // Fix "km" and "kilometers" pronunciation
    formatted = formatted.replace(/(\d+)\s*kms?\b/gi, '$1 kilometers');
    formatted = formatted.replace(/(\d+)\s*km\b/gi, '$1 kilometers');
    formatted = formatted.replace(/\/km\b/gi, ' per kilometer');
    formatted = formatted.replace(/per km\b/gi, 'per kilometer');
    
    // Fix time expressions
    formatted = formatted.replace(/(\d+)\s*PM/gi, '$1 P M');
    formatted = formatted.replace(/(\d+)\s*AM/gi, '$1 A M');
    
    // Fix percentage
    formatted = formatted.replace(/(\d+)%/g, '$1 percent');
    
    // Fix common abbreviations
    formatted = formatted.replace(/\bpax\b/gi, 'passengers');
    formatted = formatted.replace(/\bmin\b/gi, 'minimum');
    formatted = formatted.replace(/\bmax\b/gi, 'maximum');
    formatted = formatted.replace(/\bapprox\b/gi, 'approximately');
    formatted = formatted.replace(/\betc\b/gi, 'etcetera');
    formatted = formatted.replace(/\bAC\b/g, 'air conditioned');
    formatted = formatted.replace(/\bSUV\b/g, 'S U V');
    formatted = formatted.replace(/\bMAA\b/g, 'M A A');
    
    // Format phone numbers for digit-by-digit reading in groups
    // +91 84282 97982 → "plus nine one, eight four two eight two, nine seven nine eight two"
    formatted = formatted.replace(/\+91\s*84282\s*97982/g, 'plus 91, 8 4 2 8 2, 9 7 9 8 2');
    formatted = formatted.replace(/\+91\s*8428297982/g, 'plus 91, 8 4 2 8 2, 9 7 9 8 2');
    formatted = formatted.replace(/8428297982/g, '8 4 2 8 2, 9 7 9 8 2');
    
    // Clean up multiple spaces
    formatted = formatted.replace(/\s+/g, ' ').trim();
    
    return formatted;
  };

  // Text-to-speech - soft female voice with medium speed
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const formattedText = formatForSpeech(text);
    const utterance = new SpeechSynthesisUtterance(formattedText);
    utterance.lang = 'en-US'; // US English for better soft voice support
    utterance.rate = 0.85; // Medium speed - easy to understand
    utterance.pitch = 1.05; // Slightly higher for softer tone
    utterance.volume = 0.9;
    
    const voice = getSoftFemaleVoice();
    if (voice) utterance.voice = voice;
    
    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    
    window.speechSynthesis.speak(utterance);
  };

  const togglePauseResume = () => {
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'en-IN'; // Indian English

        recognitionRef.current.onresult = (event) => {
          const current = event.resultIndex;
          const result = event.results[current];
          const transcriptText = result[0].transcript;
          setTranscript(transcriptText);
          
          if (result.isFinal) {
            // Wait longer before processing to allow user to complete speaking - medium speed
            setTimeout(() => handleVoiceQuery(transcriptText), 800);
          }
        };

        recognitionRef.current.onerror = (event) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
          
          // Provide specific error messages for different error types
          let errorMessage = "Could not recognize speech. Please try again.";
          let errorTitle = "Voice Error";
          
          switch (event.error) {
            case 'not-allowed':
              errorTitle = "Microphone Access Denied";
              errorMessage = "Please allow microphone access in your browser settings, then try again.";
              break;
            case 'no-speech':
              // Don't show toast for no-speech, just silently stop
              return;
            case 'network':
              errorMessage = "Network error. Please check your connection.";
              break;
            case 'audio-capture':
              errorMessage = "No microphone detected. Please connect a microphone.";
              break;
            case 'aborted':
              // User or system aborted, no need to show error
              return;
            default:
              errorMessage = "Voice recognition error. Please try again.";
          }
          
          toast({
            title: errorTitle,
            description: errorMessage,
            variant: "destructive",
          });
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      stopSpeaking();
    };
  }, []);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setTranscript("");
      setResponse("");
      stopSpeaking();
      try {
        recognitionRef.current.lang = 'en-IN';
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error('Error starting recognition:', error);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handleVoiceQuery = async (query: string, topicLabel?: string) => {
    if (!query.trim()) return;
    
    // Track topic if selected from suggestions
    if (topicLabel) {
      trackTopicSelection(topicLabel);
    }
    
    setIsProcessing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('chatbot', {
        body: { message: query, conversationHistory: [], tamilMode: false }
      });

      console.info('[voice-assistant] response', { hasData: !!data, hasError: !!error, status: (error as any)?.status, data });

      let serverResponse: string | undefined = data?.response;
      if (!serverResponse && error && typeof (error as any).context?.json === 'function') {
        try {
          const body = await (error as any).context.json();
          if (body?.response) serverResponse = body.response;
          console.info('[voice-assistant] error body', body);
        } catch {}
      }

      if (!serverResponse && error) throw error;

      let botResponse = serverResponse ||
        "Sorry, I am having trouble. Please call plus 91, 8 4 2 8 2, 9 7 9 8 2.";
      
      // Clean response - remove asterisks and formatting
      botResponse = botResponse
        .replace(/\*+/g, '')
        .replace(/\. /g, '. ')
        .trim();
      
      setResponse(botResponse);
      speakText(botResponse);

    } catch (error) {
      console.error('Error processing voice query:', error);
      const fallback = "Sorry, connection problem. Please call plus 91, 8 4 2 8 2, 9 7 9 8 2.";
      setResponse(fallback);
      speakText(fallback);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTopicClick = (topic: Topic) => {
    handleVoiceQuery(topic.query, topic.label);
  };

  const handleOpen = () => {
    openVoiceAssistant();
    // Refresh topics with smart selection
    setDisplayTopics(getSmartTopics());
    // Simple English greeting
    setTimeout(() => {
      speakText("Welcome to City Cabs Chennai. How may I assist you today?");
    }, 500);
  };

  const handleClose = () => {
    stopSpeaking();
    stopListening();
    closeAll();
    setTranscript("");
    setResponse("");
  };

  // Scroll handlers — also reshuffle topics so the carousel exposes fresh
  // suggestions every time the user paginates.
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -150, behavior: 'smooth' });
    }
    setDisplayTopics(getSmartTopics());
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 150, behavior: 'smooth' });
    }
    setDisplayTopics(getSmartTopics());
  };

  // Category colors for visual variety
  const getCategoryStyle = (category: Topic['category']) => {
    switch (category) {
      case 'tariff':
        return 'from-emerald-500/15 to-teal-500/15 border-emerald-500/20 hover:from-emerald-500/25 hover:to-teal-500/25';
      case 'routes':
        return 'from-blue-500/15 to-indigo-500/15 border-blue-500/20 hover:from-blue-500/25 hover:to-indigo-500/25';
      case 'services':
        return 'from-amber-500/15 to-orange-500/15 border-amber-500/20 hover:from-amber-500/25 hover:to-orange-500/25';
      case 'faq':
        return 'from-purple-500/15 to-pink-500/15 border-purple-500/20 hover:from-purple-500/25 hover:to-pink-500/25';
      case 'luxury':
        return 'from-yellow-500/15 to-amber-500/15 border-yellow-500/20 hover:from-yellow-500/25 hover:to-amber-500/25';
      case 'travel':
        return 'from-cyan-500/15 to-sky-500/15 border-cyan-500/20 hover:from-cyan-500/25 hover:to-sky-500/25';
      default:
        return 'from-[#4285F4]/15 to-[#EA4335]/15 border-primary/20 hover:from-[#4285F4]/25 hover:to-[#EA4335]/25';
    }
  };

  return (
    <>
      {/* Voice Assistant Button - City Cabs branded with gradient border */}
      {activeAssistant === "none" && (
        <button
          onClick={handleOpen}
          className="fixed bottom-56 right-4 md:right-6 z-50 w-12 h-12 min-w-[48px] min-h-[48px] rounded-full shadow-lg transition-all hover:scale-110"
          style={{ background: 'linear-gradient(135deg, #4285F4, #EA4335)', padding: '2px' }}
          aria-label="Open City Cabs voice assistant"
        >
          <div className="w-full h-full rounded-full bg-gradient-to-r from-[#4285F4] to-[#EA4335] flex items-center justify-center">
            <Mic className="h-5 w-5 text-white" />
          </div>
        </button>
      )}

      {/* Voice Assistant Modal */}
      {isOpen && (
        <Card className="fixed bottom-24 right-4 md:right-6 z-[60] w-[320px] md:w-[380px] shadow-2xl animate-scale-in border-border overflow-hidden">
          <CardHeader className="py-3 bg-gradient-to-r from-[#4285F4] to-[#EA4335]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img 
                  src={cityCabsLogo} 
                  alt="City Cabs" 
                  width={32}
                  height={32}
                  loading="lazy"
                  className="w-8 h-8 rounded-full object-contain bg-white p-0.5"
                />
                <CardTitle className="text-base text-white">City Cabs Voice Assistance</CardTitle>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClose}
                className="text-white hover:bg-white/20 h-8 w-8"
                aria-label="Close voice assistant"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-4">
            {/* Status Display */}
            <div className="text-center mb-4">
              {isListening ? (
                <div className="flex flex-col items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-2 h-8 bg-[#4285F4] rounded animate-pulse" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-12 bg-[#34A853] rounded animate-pulse" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-6 bg-[#FBBC05] rounded animate-pulse" style={{ animationDelay: '300ms' }} />
                    <span className="w-2 h-10 bg-[#EA4335] rounded animate-pulse" style={{ animationDelay: '450ms' }} />
                    <span className="w-2 h-8 bg-[#4285F4] rounded animate-pulse" style={{ animationDelay: '600ms' }} />
                  </div>
                  <p className="text-sm text-muted-foreground">Listening...</p>
                </div>
              ) : isProcessing ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="h-8 w-8 animate-spin text-[#4285F4]" />
                  <p className="text-sm text-muted-foreground">Processing...</p>
                </div>
              ) : isSpeaking ? (
                <div className="flex flex-col items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-2 h-4 bg-[#4285F4] rounded animate-pulse" />
                    <span className="w-2 h-6 bg-[#34A853] rounded animate-pulse" />
                    <span className="w-2 h-3 bg-[#FBBC05] rounded animate-pulse" />
                    <span className="w-2 h-5 bg-[#EA4335] rounded animate-pulse" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {isPaused ? 'Paused' : 'Speaking...'}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Tap the mic to speak</p>
              )}
            </div>

            {/* Transcript */}
            {transcript && (
              <div className="bg-muted rounded-lg p-3 mb-4">
                <p className="text-sm font-medium text-foreground">You said:</p>
                <p className="text-sm text-muted-foreground">{transcript}</p>
              </div>
            )}

            {/* Response */}
            {response && (
              <div className="bg-gradient-to-r from-[#4285F4]/10 to-[#EA4335]/10 rounded-lg p-3 mb-4 max-h-[150px] overflow-y-auto border border-primary/10">
                <p className="text-sm text-foreground whitespace-pre-wrap">{response}</p>
              </div>
            )}

            {/* Controls - centered with equal spacing */}
            <div className="flex justify-center items-center gap-4">
              {/* Mic Button - Half Blue/Half Red for brand */}
              <button
                onClick={isListening ? stopListening : startListening}
                disabled={isProcessing}
                className={`w-16 h-16 rounded-full transition-all flex items-center justify-center ${
                  isListening ? 'animate-pulse' : ''
                } ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
                style={{
                  background: isListening 
                    ? 'linear-gradient(90deg, #EA4335 50%, #EA4335 50%)' 
                    : 'linear-gradient(90deg, #4285F4 50%, #EA4335 50%)',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}
                aria-label={isListening ? "Stop listening" : "Start listening"}
              >
                <Mic className="h-7 w-7 text-white" />
              </button>

              {/* Pause/Play Button - Brand colors, same size as mic, centered */}
              {isSpeaking && (
                <button
                  onClick={togglePauseResume}
                  className="w-16 h-16 rounded-full transition-all flex items-center justify-center hover:scale-105"
                  style={{
                    background: isPaused 
                      ? 'linear-gradient(90deg, #34A853 50%, #34A853 50%)'  // Green when paused
                      : 'linear-gradient(90deg, #4285F4 50%, #EA4335 50%)', // Blue/Red brand colors
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                  }}
                  aria-label={isPaused ? "Resume speaking" : "Pause speaking"}
                >
                  {isPaused ? (
                    <Play className="h-7 w-7 text-white" />
                  ) : (
                    <Pause className="h-7 w-7 text-white" />
                  )}
                </button>
              )}
            </div>

            {/* Topic Header with sparkle */}
            <div className="mt-4 flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-medium text-muted-foreground">Popular Topics</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Scrollable Topics with Navigation Arrows */}
            <div className="relative">
              {/* Left Arrow */}
              <button
                onClick={scrollLeft}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 flex items-center justify-center bg-background/95 border border-border rounded-full shadow-md hover:bg-muted transition-all hover:scale-110"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4 text-foreground" />
              </button>
              
              {/* Topics Container */}
              <div 
                ref={scrollContainerRef}
                className="flex gap-2 overflow-x-auto scrollbar-hide px-9 py-2"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {displayTopics.map((topic, idx) => (
                  <button
                    key={`${topic.label}-${idx}`}
                    onClick={() => handleTopicClick(topic)}
                    disabled={isProcessing}
                    className={`text-xs px-3 py-2 min-h-[40px] whitespace-nowrap bg-gradient-to-r ${getCategoryStyle(topic.category)} rounded-full text-foreground/80 transition-all border flex-shrink-0 hover:shadow-md hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed`}
                    aria-label={`Ask about ${topic.label}`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
              
              {/* Right Arrow */}
              <button
                onClick={scrollRight}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 flex items-center justify-center bg-background/95 border border-border rounded-full shadow-md hover:bg-muted transition-all hover:scale-110"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4 text-foreground" />
              </button>
            </div>

            {/* Quick Pricing Summary Card */}
            <div className="mt-3 p-3 rounded-lg bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-cyan-500/10 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Quick Pricing</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-foreground">₹800</span>
                  <span className="text-muted-foreground">Airport (min)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-foreground">₹15/km</span>
                  <span className="text-muted-foreground">One-Way</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-foreground">₹14/km</span>
                  <span className="text-muted-foreground">Round Trip</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-foreground">₹1,800</span>
                  <span className="text-muted-foreground">Half Day</span>
                </div>
              </div>
              <a 
                href="/tariff" 
                target="_blank"
                className="flex items-center gap-1 mt-2 text-xs text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <ExternalLink className="w-3 h-3" />
                View full tariff
              </a>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default VoiceAssistant;
