import { useState, useRef, useEffect } from "react";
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
  category: 'faq' | 'tariff' | 'routes' | 'services' | 'general';
}

// Popular Topics for quick access
const POPULAR_TOPICS: Topic[] = [
  { label: "Airport Cabs", query: "Tell me about airport transfer services", category: 'services' },
  { label: "Outstation Per KM Rate", query: "What is the per kilometer rate for outstation one-way drop from Chennai?", category: 'tariff' },
  { label: "Chennai to Pondicherry", query: "How much does a cab from Chennai to Pondicherry cost?", category: 'routes' },
  { label: "Tirupati", query: "Do you provide cabs for Tirupati darshan from Chennai?", category: 'routes' },
  { label: "Bangalore", query: "What is the one-way cab fare from Chennai to Bangalore?", category: 'routes' },
  { label: "Vehicle Types", query: "What types of vehicles are available for booking?", category: 'faq' },
  { label: "Driver Allowance", query: "What is the driver bata allowance for outstation trips?", category: 'tariff' },
  { label: "Book Now", query: "How do I book a cab with City Cabs?", category: 'general' },
  { label: "Toll Charges", query: "Are toll charges included in the cab fare?", category: 'tariff' },
  { label: "Cancellation Policy", query: "What is your cancellation policy for cab bookings?", category: 'faq' },
  { label: "Night Surcharge", query: "Is night surcharge applicable and how much?", category: 'tariff' },
  { label: "Tempo Traveller", query: "Do you provide Tempo Traveller or Maxi Cab for groups?", category: 'services' },
  { label: "Local Package", query: "What is included in the Local Chennai package?", category: 'tariff' },
  { label: "Payment Methods", query: "What payment methods do you accept for cab bookings?", category: 'faq' },
  { label: "24/7 Service", query: "Do you operate 24 hours?", category: 'general' },
];

// Quick Pricing Summary
const PRICING_SUMMARY = {
  airport: "₹600 min",
  oneway: "₹14/km",
  roundtrip: "₹13/km",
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

  // Get category style for topic buttons
  const getCategoryStyle = (category: Topic['category']) => {
    switch (category) {
      case 'tariff': return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'routes': return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'services': return 'bg-purple-100 text-purple-800 hover:bg-purple-200';
      case 'faq': return 'bg-orange-100 text-orange-800 hover:bg-orange-200';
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

  // Get soft female voice - prioritize gentle, natural voices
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

  // Format text for speech - digit-by-digit phone numbers
  const formatForSpeech = (text: string): string => {
    let formatted = text;
    
    // Replace rupee symbols with "Rupees"
    formatted = formatted.replace(/₹\s*/g, 'Rupees ');
    formatted = formatted.replace(/Rs\.?\s*/gi, 'Rupees ');
    
    // Format phone numbers for digit-by-digit reading in groups
    // +91 84282 97982 → "plus nine one, eight four two eight two, nine seven nine eight two"
    formatted = formatted.replace(/\+91\s*84282\s*97982/g, 'plus nine one, eight four two eight two, nine seven nine eight two');
    formatted = formatted.replace(/\+91\s*(\d)(\d)(\d)(\d)(\d)\s*(\d)(\d)(\d)(\d)(\d)/g, 
      (_, d1, d2, d3, d4, d5, d6, d7, d8, d9, d10) => 
        `plus nine one, ${d1} ${d2} ${d3} ${d4} ${d5}, ${d6} ${d7} ${d8} ${d9} ${d10}`
    );
    
    return formatted;
  };

  // Text-to-speech function with soft, medium speed
  const speakText = (text: string) => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const formattedText = formatForSpeech(text);
    const utterance = new SpeechSynthesisUtterance(formattedText);
    utterance.lang = 'en-US'; // US English for better soft voice support
    utterance.rate = 0.85; // Medium speed - easy to understand
    utterance.pitch = 1.05; // Slightly higher for softer tone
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

  const handleTopicClick = (query: string) => {
    setMessage(query);
  };

  const handleSend = async () => {
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();
    setMessage("");
    
    // Add user message immediately
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('chatbot', {
        body: { 
          message: userMessage,
          conversationHistory: messages.slice(-6)
        }
      });

      if (error) {
        console.error('Chatbot error:', error);
        throw error;
      }

      let botResponse = data?.response || 
        "I apologize for the inconvenience. Please call/WhatsApp +91 84282 97982 for immediate assistance.";
      
      // Remove asterisks and add line breaks between sentences
      botResponse = botResponse
        .replace(/\*+/g, '')
        .replace(/\. /g, '.\n\n')
        .replace(/: /g, ':\n')
        .trim();
      
      setMessages(prev => [...prev, { role: "bot", content: botResponse }]);
      
      // Speak the response if voice is enabled
      if (voiceEnabled) {
        speakText(botResponse);
      }

    } catch (error) {
      console.error('Error calling chatbot:', error);
      
      const fallbackMessage = "I'm having trouble connecting right now. For immediate assistance, please call/WhatsApp +91 84282 97982. We're available 24/7!";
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
                {/* Voice Toggle */}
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
            {/* Messages Container - scrolls to bottom */}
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
              {/* Scroll anchor */}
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
              {/* Mic Button */}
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
            
            {/* Popular Topics with Scroll */}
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
                  {POPULAR_TOPICS.map((topic, index) => (
                    <button
                      key={index}
                      onClick={() => handleTopicClick(topic.query)}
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