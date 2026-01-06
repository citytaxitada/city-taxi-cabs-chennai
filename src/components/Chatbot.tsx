import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Volume2, VolumeX, Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import { useAssistantState } from "@/hooks/useAssistantState";
import cityCabsLogo from "@/assets/city-cabs-logo-64.webp";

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
        <Button
          onClick={openChatbot}
          className="fixed bottom-6 right-4 md:right-6 z-50 w-12 h-12 rounded-full shadow-lg bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all hover:scale-110"
          size="icon"
          aria-label="Open chat assistant"
        >
          <MessageCircle className="h-5 w-5" />
        </Button>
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
              className="h-[300px] overflow-y-auto mb-4 space-y-3 scrollbar-thin"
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
            
            {/* Quick Actions */}
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Quick question buttons">
              <button
                onClick={() => setMessage("What are your rates?")}
                className="text-xs px-3 py-2 min-h-[44px] min-w-[44px] bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label="Ask about cab rates"
              >
                Rates
              </button>
              <button
                onClick={() => setMessage("How do I book a cab?")}
                className="text-xs px-3 py-2 min-h-[44px] min-w-[44px] bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label="Ask how to book a cab"
              >
                Book a cab
              </button>
              <button
                onClick={() => setMessage("Chennai to Pondicherry fare")}
                className="text-xs px-3 py-2 min-h-[44px] min-w-[44px] bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label="Ask about route fares"
              >
                Routes
              </button>
              <button
                onClick={() => setMessage("Airport pickup services")}
                className="text-xs px-3 py-2 min-h-[44px] min-w-[44px] bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label="Ask about airport services"
              >
                Airport
              </button>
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
