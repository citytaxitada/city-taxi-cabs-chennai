import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Loader2, Volume2, VolumeX, Mic, MicOff, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import { useAssistantState } from "@/hooks/useAssistantState";
import cityCabsLogo from "@/assets/city-cabs-logo-64.webp";
import { Link } from "react-router-dom";

interface Message {
  role: "user" | "bot";
  content: string;
}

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

// All topics organized by category
const ALL_TOPICS: Topic[] = [
  // Services
  { label: "Airport Cabs", query: "Tell me about airport transfer services", category: 'services' },
  { label: "One Way Drop", query: "Tell me about one-way cab service from Chennai", category: 'services' },
  { label: "Round Trip", query: "Tell me about round trip cab service from Chennai", category: 'services' },
  { label: "Tempo Traveller", query: "Do you provide Tempo Traveller or Maxi Cab for groups?", category: 'services' },
  { label: "Local Package", query: "What is included in the Local Chennai package?", category: 'tariff' },

  // Tariff
  { label: "Outstation Per KM Rate", query: "What is the per kilometer rate for outstation one-way drop from Chennai?", category: 'tariff' },
  { label: "Driver Allowance", query: "What is the driver bata allowance for outstation trips?", category: 'tariff' },
  { label: "Toll Charges", query: "Are toll charges included in the cab fare?", category: 'tariff' },
  { label: "Night Surcharge", query: "Is there a night surcharge?", category: 'tariff' },
  { label: "Minimum Fare", query: "What is the minimum fare for an outstation one-way trip?", category: 'tariff' },

  // Popular Routes
  { label: "Chennai to Pondicherry", query: "How much does a cab from Chennai to Pondicherry cost?", category: 'routes' },
  { label: "Tirupati", query: "Do you provide cabs for Tirupati darshan from Chennai?", category: 'routes' },
  { label: "Bangalore", query: "What is the one-way cab fare from Chennai to Bangalore?", category: 'routes' },
  { label: "Ooty", query: "How much for a cab from Chennai to Ooty?", category: 'routes' },
  { label: "Madurai", query: "Chennai to Madurai cab fare and duration?", category: 'routes' },
  { label: "Vellore", query: "Cab from Chennai to Vellore cost?", category: 'routes' },
  { label: "Sri City", query: "Cab from Chennai Airport to Sri City cost?", category: 'routes' },
  { label: "Kanyakumari", query: "How much for a cab from Chennai to Kanyakumari?", category: 'routes' },
  { label: "Mysore", query: "Chennai to Mysore cab fare and travel time?", category: 'routes' },
  { label: "Thanjavur", query: "Chennai to Thanjavur cab fare?", category: 'routes' },
  { label: "Hyderabad", query: "Chennai to Hyderabad one-way cab cost?", category: 'routes' },
  { label: "Kodaikanal", query: "Chennai to Kodaikanal cab fare?", category: 'routes' },
  { label: "Coimbatore", query: "Chennai to Coimbatore one-way cab cost?", category: 'routes' },
  { label: "Trichy", query: "Chennai to Trichy cab service and fare?", category: 'routes' },
  { label: "Rameswaram", query: "Chennai to Rameswaram pilgrimage cab cost?", category: 'routes' },
  { label: "Yelagiri", query: "Chennai to Yelagiri hill station cab fare?", category: 'routes' },
  { label: "Hosur", query: "Chennai to Hosur cab service?", category: 'routes' },
  { label: "Auroville", query: "Chennai to Auroville cab fare?", category: 'routes' },
  { label: "Munnar", query: "Chennai to Munnar cab fare and travel time?", category: 'routes' },

  // Luxury
  { label: "Luxury Cars", query: "Tell me about luxury car rental options in Chennai", category: 'luxury' },
  { label: "Wedding Cars", query: "Do you provide cars for weddings and special occasions?", category: 'luxury' },
  { label: "Corporate Travel", query: "Do you offer cab service for corporate travel with GST billing?", category: 'luxury' },
  { label: "Mercedes", query: "Do you have Mercedes cars available for hire?", category: 'luxury' },
  { label: "Innova Crysta", query: "What is the rate for Innova Crysta?", category: 'luxury' },

  // Travel
  { label: "Travel Guide", query: "Tell me about the travel guide for Mahabalipuram and Kanchipuram from Chennai Airport", category: 'travel' },
  { label: "Hotel Comparison", query: "How can I compare hotels near Chennai Airport?", category: 'travel' },
  { label: "Mahabalipuram", query: "Chennai to Mahabalipuram day trip details?", category: 'travel' },
  { label: "Kanchipuram", query: "Chennai to Kanchipuram temple tour details?", category: 'travel' },

  // FAQ
  { label: "Vehicle Types", query: "What types of vehicles are available for booking?", category: 'faq' },
  { label: "Cancellation Policy", query: "What is your cancellation policy for cab bookings?", category: 'faq' },
  { label: "Payment Methods", query: "What payment methods do you accept for cab bookings?", category: 'faq' },
  { label: "Refund Policy", query: "What is your refund policy?", category: 'faq' },
  { label: "Child Seats", query: "Do you provide child seats or infant carriers?", category: 'faq' },
  { label: "Flight Delay", query: "What if my flight is delayed for airport pickup?", category: 'faq' },

  // General
  { label: "Book Now", query: "How do I book a cab with City Cabs?", category: 'general' },
  { label: "24/7 Pre-booked", query: "Do you offer 24/7 trips on advance booking, and what are your human support hours?", category: 'general' },
  { label: "Contact", query: "What is your contact number and WhatsApp?", category: 'general' },
];

// Priority topics shown first (shuffled among themselves)
const PRIORITY_LABELS = ['Airport Cabs', 'Outstation Per KM Rate', 'Book Now', 'Luxury Cars', 'Tirupati', 'Pondicherry'];

// localStorage key
const CHATBOT_TOPICS_KEY = 'citycabs_chatbot_topics';

// Quick Pricing Summary
const PRICING_SUMMARY = {
  airport: "₹800 min",
  oneway: "₹15/km",
  roundtrip: "₹15/km",
  local: "₹1800"
};

const Chatbot = () => {
  const { activeAssistant, openChatbot, closeAll } = useAssistantState();
  const isOpen = activeAssistant === "chatbot";
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Welcome to City Cabs Chennai. How may I assist you today?" }
  ]);
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // User topic preferences
  const [userSelectedTopics, setUserSelectedTopics] = useState<string[]>([]);
  const [displayTopics, setDisplayTopics] = useState<Topic[]>([]);

  // Load preferences from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CHATBOT_TOPICS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setUserSelectedTopics(parsed.slice(0, 3));
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Smart topic selection with shuffle
  const getSmartTopics = useCallback(() => {
    const preferredTopics: Topic[] = [];
    userSelectedTopics.forEach(label => {
      const topic = ALL_TOPICS.find(t => t.label === label);
      if (topic) preferredTopics.push(topic);
    });

    const priorityTopics = ALL_TOPICS.filter(t =>
      PRIORITY_LABELS.includes(t.label) && !userSelectedTopics.includes(t.label)
    );

    const remainingTopics = ALL_TOPICS.filter(t =>
      !PRIORITY_LABELS.includes(t.label) && !userSelectedTopics.includes(t.label)
    );

    const shuffledPriority = [...priorityTopics].sort(() => Math.random() - 0.5);
    const shuffledRemaining = [...remainingTopics].sort(() => Math.random() - 0.5);

    return [...preferredTopics, ...shuffledPriority, ...shuffledRemaining];
  }, [userSelectedTopics]);

  // Refresh topics when chat opens
  useEffect(() => {
    if (isOpen) {
      setDisplayTopics(getSmartTopics());
    }
  }, [isOpen, getSmartTopics]);

  // Track topic selection
  const trackTopicSelection = (label: string) => {
    const newSelections = [label, ...userSelectedTopics.filter(t => t !== label)].slice(0, 3);
    setUserSelectedTopics(newSelections);
    try {
      localStorage.setItem(CHATBOT_TOPICS_KEY, JSON.stringify(newSelections));
    } catch {
      // ignore
    }
  };

  // Get category style for topic buttons
  const getCategoryStyle = (category: Topic['category']) => {
    switch (category) {
      case 'tariff': return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'routes': return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'services': return 'bg-purple-100 text-purple-800 hover:bg-purple-200';
      case 'faq': return 'bg-orange-100 text-orange-800 hover:bg-orange-200';
      case 'luxury': return 'bg-amber-100 text-amber-800 hover:bg-amber-200';
      case 'travel': return 'bg-cyan-100 text-cyan-800 hover:bg-cyan-200';
      case 'general': return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
      default: return 'bg-muted text-muted-foreground hover:bg-muted/80';
    }
  };

  // Scroll functions for topic navigation
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -150, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 150, behavior: 'smooth' });
    }
  };

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'en-IN';

        recognitionRef.current.onresult = (event) => {
          const current = event.resultIndex;
          const result = event.results[current];
          const transcriptText = result[0].transcript;
          setMessage(transcriptText);
          
          if (result.isFinal) {
            setIsListening(false);
          }
        };

        recognitionRef.current.onerror = (event) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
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
    };
  }, []);

  // Speak welcome message when chat opens
  useEffect(() => {
    if (isOpen && voiceEnabled && messages.length === 1) {
      setTimeout(() => {
        speakText(messages[0].content);
      }, 500);
    }
  }, [isOpen]);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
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

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  // Get soft female voice
  const getSoftFemaleVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    const preferredVoices = ['Samantha', 'Victoria', 'Karen', 'Moira', 'Fiona', 'Google UK English Female', 'Microsoft Zira'];
    for (const name of preferredVoices) {
      const voice = voices.find(v => v.name.includes(name));
      if (voice) return voice;
    }
    const englishFemale = voices.find(v => 
      v.lang.startsWith('en') && 
      (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('woman'))
    );
    if (englishFemale) return englishFemale;
    return voices.find(v => v.lang.startsWith('en')) || voices[0];
  };

  // Format text for speech
  const formatForSpeech = (text: string): string => {
    let formatted = text;
    formatted = formatted.replace(/₹\s*/g, 'Rupees ');
    formatted = formatted.replace(/Rs\.?\s*/gi, 'Rupees ');
    formatted = formatted.replace(/\+91\s*84282\s*97982/g, 'plus nine one, eight four two eight two, nine seven nine eight two');
    formatted = formatted.replace(/\+91\s*(\d)(\d)(\d)(\d)(\d)\s*(\d)(\d)(\d)(\d)(\d)/g, 
      (_, d1, d2, d3, d4, d5, d6, d7, d8, d9, d10) => 
        `plus nine one, ${d1} ${d2} ${d3} ${d4} ${d5}, ${d6} ${d7} ${d8} ${d9} ${d10}`
    );
    return formatted;
  };

  // Text-to-speech
  const speakText = (text: string) => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const formattedText = formatForSpeech(text);
    const utterance = new SpeechSynthesisUtterance(formattedText);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    utterance.pitch = 1.05;
    utterance.volume = 0.9;
    const voice = getSoftFemaleVoice();
    if (voice) utterance.voice = voice;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const toggleVoice = () => {
    if (voiceEnabled) {
      stopSpeaking();
    }
    setVoiceEnabled(!voiceEnabled);
  };

  const handleTopicClick = (topic: Topic) => {
    setMessage(topic.query);
    trackTopicSelection(topic.label);
  };

  const handleSend = async () => {
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();
    setMessage("");
    
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('chatbot', {
        body: { 
          message: userMessage,
          conversationHistory: messages.slice(-6)
        }
      });

      // Diagnostics so the next failure self-reports.
      console.info('[chatbot] response', { hasData: !!data, hasError: !!error, status: (error as any)?.status, data });

      // FunctionsHttpError still carries a body (e.g. 429 rate-limit text). Surface it.
      let serverResponse: string | undefined = data?.response;
      if (!serverResponse && error && typeof (error as any).context?.json === 'function') {
        try {
          const body = await (error as any).context.json();
          if (body?.response) serverResponse = body.response;
          console.info('[chatbot] error body', body);
        } catch {}
      }

      if (!serverResponse && error) {
        console.error('Chatbot error:', error);
        throw error;
      }

      let botResponse = serverResponse ||
        "I apologize for the inconvenience. Please call/WhatsApp +91 84282 97982 for immediate assistance.";
      
      botResponse = botResponse
        .replace(/\*+/g, '')
        .replace(/\. /g, '.\n\n')
        .replace(/: /g, ':\n')
        .trim();
      
      setMessages(prev => [...prev, { role: "bot", content: botResponse }]);
      
      if (voiceEnabled) {
        speakText(botResponse);
      }

    } catch (error) {
      console.error('Error calling chatbot:', error);
      
      const fallbackMessage = "I'm having trouble connecting right now. For immediate assistance, please call/WhatsApp +91 84282 97982. Human support is available 05:00–22:00 IST.";
      setMessages(prev => [...prev, { role: "bot", content: fallbackMessage }]);
      
      if (voiceEnabled) {
        speakText(fallbackMessage);
      }
      
      toast({
        title: "Connection issue",
        description: "Using offline mode. Call +91 84282 97982 for assistance.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      {activeAssistant === "none" && (
        <button
          onClick={openChatbot}
          className="fixed bottom-6 right-4 md:right-6 z-50 w-12 h-12 min-w-[48px] min-h-[48px] rounded-full shadow-lg bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all hover:scale-110 flex items-center justify-center text-primary-foreground"
          aria-label="Open chat assistant"
        >
          <MessageCircle className="h-5 w-5" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-4 md:right-6 z-50 w-[350px] md:w-[400px] shadow-2xl animate-scale-in border-border">
          <CardHeader className="bg-gradient-to-r from-primary to-secondary text-white rounded-t-lg py-3">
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
                <CardTitle className="text-lg">City Cabs Assistant</CardTitle>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleVoice}
                  className={`text-white hover:bg-white/20 h-8 w-8 ${voiceEnabled ? 'bg-white/20' : ''}`}
                  aria-label={voiceEnabled ? "Disable voice" : "Enable voice"}
                  title={voiceEnabled ? "Voice ON - Click to disable" : "Voice OFF - Click to enable"}
                >
                  {voiceEnabled ? (
                    isSpeaking ? (
                      <Volume2 className="h-4 w-4 animate-pulse" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )
                  ) : (
                    <VolumeX className="h-4 w-4" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    stopSpeaking();
                    closeAll();
                  }}
                  className="text-white hover:bg-white/20 h-8 w-8"
                  aria-label="Close chat"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-4">
            {/* Messages Container */}
            <div 
              ref={messagesContainerRef}
              className="h-[220px] overflow-y-auto mb-3 space-y-3 scrollbar-thin"
            >
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg p-3 ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-lg p-3 flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground">Typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={isListening ? "Listening..." : "Ask about our cab services..."}
                className="flex-1"
                disabled={isLoading || isListening}
                aria-label="Type your message"
              />
              <Button
                onClick={toggleListening}
                size="icon"
                className={`${isListening ? 'bg-red-500 hover:bg-red-600 animate-pulse' : 'bg-muted hover:bg-muted/80'}`}
                disabled={isLoading}
                aria-label={isListening ? "Stop listening" : "Start voice input"}
              >
                {isListening ? (
                  <MicOff className="h-4 w-4 text-white" />
                ) : (
                  <Mic className="h-4 w-4 text-foreground" />
                )}
              </Button>
              <Button 
                onClick={handleSend} 
                size="icon" 
                className="bg-primary hover:bg-primary/90"
                disabled={isLoading || !message.trim()}
                aria-label="Send message"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
            
            {/* Popular Topics with Scroll — shuffled & personalized */}
            <div className="mt-3">
              <p className="text-xs text-muted-foreground mb-2 font-medium">Popular Topics</p>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={scrollLeft}
                  className="h-7 w-7 shrink-0 bg-muted/50 hover:bg-muted"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div 
                  ref={scrollContainerRef}
                  className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth flex-1"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  {displayTopics.map((topic, index) => (
                    <button
                      key={`${topic.label}-${index}`}
                      onClick={() => handleTopicClick(topic)}
                      className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap transition-colors shrink-0 ${getCategoryStyle(topic.category)}`}
                      aria-label={`Ask about ${topic.label}`}
                    >
                      {topic.label}
                    </button>
                  ))}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={scrollRight}
                  className="h-7 w-7 shrink-0 bg-muted/50 hover:bg-muted"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Quick Pricing Section */}
            <div className="mt-3 p-3 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-green-800 dark:text-green-200 mb-1">Quick Pricing</h4>
                  <p className="text-xs text-green-700 dark:text-green-300">
                    {PRICING_SUMMARY.airport} Airport | {PRICING_SUMMARY.oneway} One-Way | {PRICING_SUMMARY.local} Local
                  </p>
                </div>
                <Link 
                  to="/tariff" 
                  className="text-xs text-green-600 dark:text-green-400 hover:underline flex items-center gap-1"
                  onClick={() => closeAll()}
                >
                  View Tariff
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            </div>
            
            {/* Voice Status */}
            {voiceEnabled && (
              <div className="mt-2 text-xs text-center text-muted-foreground">
                <span aria-hidden="true">🔊</span> Voice responses enabled
                {isSpeaking && (
                  <button 
                    onClick={stopSpeaking}
                    className="ml-2 text-primary hover:underline min-h-[44px] px-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    aria-label="Stop voice output"
                  >
                    Stop speaking
                  </button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default Chatbot;
