import { useState, useRef, useEffect } from "react";
import { Mic, X, Loader2, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import cityCabsLogo from "@/assets/city-cabs-logo-optimized.webp";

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

// All topics from website content - will be shuffled
const ALL_TOPICS = [
  { label: "Cab to Pondicherry", query: "Book a cab to Pondicherry" },
  { label: "Airport pickup rates", query: "What are airport pickup rates?" },
  { label: "Tirupati trip", query: "Book a cab to Tirupati" },
  { label: "Contact us", query: "What is your contact number?" },
  { label: "Bangalore cab", query: "Book a cab to Bangalore" },
  { label: "Tariff details", query: "What are your tariff rates?" },
  { label: "Cancel booking", query: "What is your cancellation policy?" },
  { label: "Payment methods", query: "What payment methods do you accept?" },
  { label: "Sedan rates", query: "What are sedan cab rates?" },
  { label: "SUV rates", query: "What are SUV cab rates?" },
  { label: "Crysta rates", query: "What are Crysta cab rates?" },
  { label: "Vellore trip", query: "Book a cab to Vellore" },
  { label: "Sri City drop", query: "Book a cab to Sri City" },
  { label: "Round trip", query: "What are round trip rates?" },
  { label: "Half day package", query: "What is half day package price?" },
  { label: "Full day package", query: "What is full day package price?" },
  { label: "Night charges", query: "Do you have night surcharge?" },
  { label: "Waiting charges", query: "What are waiting charges?" },
  { label: "Airport toll", query: "Are toll charges included?" },
  { label: "Book for tomorrow", query: "How to book a cab for tomorrow?" },
];

const VoiceAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voiceGender, setVoiceGender] = useState<'male' | 'female'>('female');
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const { toast } = useToast();

  // Shuffle and pick random topics
  const [displayTopics, setDisplayTopics] = useState<typeof ALL_TOPICS>([]);
  
  useEffect(() => {
    // Shuffle and pick 4 random topics
    const shuffled = [...ALL_TOPICS].sort(() => Math.random() - 0.5);
    setDisplayTopics(shuffled.slice(0, 4));
  }, [isOpen]);

  // Get English voice based on gender - strictly English only
  const getEnglishVoice = (gender: 'male' | 'female') => {
    const voices = window.speechSynthesis.getVoices();
    
    // Filter ONLY English voices (exclude Indian English which may have accent issues)
    const englishVoices = voices.filter(v => 
      (v.lang === 'en-US' || v.lang === 'en-GB' || v.lang === 'en-AU') &&
      !v.lang.includes('hi')
    );
    
    if (englishVoices.length === 0) {
      // Fallback to any English voice
      return voices.find(v => v.lang.startsWith('en-')) || voices[0];
    }

    // Try to find voice matching gender
    const genderVoices = englishVoices.filter(v => {
      const nameLower = v.name.toLowerCase();
      if (gender === 'female') {
        return nameLower.includes('female') || nameLower.includes('samantha') || 
               nameLower.includes('victoria') || nameLower.includes('karen') ||
               nameLower.includes('moira') || nameLower.includes('tessa') ||
               nameLower.includes('fiona') || nameLower.includes('zira') ||
               nameLower.includes('susan') || nameLower.includes('hazel');
      } else {
        return nameLower.includes('male') || nameLower.includes('daniel') || 
               nameLower.includes('alex') || nameLower.includes('fred') ||
               nameLower.includes('thomas') || nameLower.includes('david') ||
               nameLower.includes('mark') || nameLower.includes('james');
      }
    });

    return genderVoices[0] || englishVoices[0];
  };

  // Format text for natural speech
  const formatForSpeech = (text: string): string => {
    let formatted = text;
    
    // Replace rupee symbols with "Rupees"
    formatted = formatted.replace(/₹\s*/g, 'Rupees ');
    formatted = formatted.replace(/Rs\.?\s*/gi, 'Rupees ');
    formatted = formatted.replace(/R\s+(\d)/g, 'Rupees $1');
    
    // Format phone numbers for natural reading with pauses
    formatted = formatted.replace(/\+91\s*84282\s*97982/g, 'plus 91, 84282, 97982');
    formatted = formatted.replace(/\+91\s*(\d{5})\s*(\d{5})/g, 'plus 91, $1, $2');
    
    return formatted;
  };

  // Text-to-speech - English only with alternating voices
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const formattedText = formatForSpeech(text);
    const utterance = new SpeechSynthesisUtterance(formattedText);
    utterance.lang = 'en-US'; // Force English
    utterance.rate = 0.75; // Natural speaking rate
    utterance.pitch = 1;
    
    const voice = getEnglishVoice(voiceGender);
    if (voice) utterance.voice = voice;
    
    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
      // Alternate voice gender for next response
      setVoiceGender(prev => prev === 'female' ? 'male' : 'female');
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
        recognitionRef.current.lang = 'en-US'; // Force English recognition

        recognitionRef.current.onresult = (event) => {
          const current = event.resultIndex;
          const result = event.results[current];
          const transcriptText = result[0].transcript;
          setTranscript(transcriptText);
          
          if (result.isFinal) {
            handleVoiceQuery(transcriptText);
          }
        };

        recognitionRef.current.onerror = (event) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
          if (event.error !== 'no-speech') {
            toast({
              title: "Voice Error",
              description: "Could not recognize speech. Please try again.",
              variant: "destructive",
            });
          }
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
        recognitionRef.current.lang = 'en-US'; // Ensure English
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

  const handleVoiceQuery = async (query: string) => {
    if (!query.trim()) return;
    
    setIsProcessing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('chatbot', {
        body: { message: query, conversationHistory: [] }
      });

      if (error) throw error;

      let botResponse = data?.response || 
        "I apologize for the inconvenience. Please call or WhatsApp plus 91, 84282, 97982 for immediate assistance.";
      
      // Clean response - remove asterisks and formatting
      botResponse = botResponse
        .replace(/\*+/g, '')
        .replace(/\. /g, '. ')
        .trim();
      
      setResponse(botResponse);
      speakText(botResponse);

    } catch (error) {
      console.error('Error processing voice query:', error);
      const fallback = "I'm having trouble right now. Please call plus 91, 84282, 97982 for assistance.";
      setResponse(fallback);
      speakText(fallback);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    // Shuffle topics on open
    const shuffled = [...ALL_TOPICS].sort(() => Math.random() - 0.5);
    setDisplayTopics(shuffled.slice(0, 4));
    // Greet user
    setTimeout(() => {
      speakText("Hello! I'm your City Cabs voice assistant. Tap the microphone and tell me where you'd like to go.");
    }, 500);
  };

  const handleClose = () => {
    stopSpeaking();
    stopListening();
    setIsOpen(false);
    setTranscript("");
    setResponse("");
  };

  return (
    <>
      {/* Voice Assistant Button - City Cabs branded */}
      {!isOpen && (
        <Button
          onClick={handleOpen}
          className="fixed bottom-56 right-4 md:right-6 z-40 w-12 h-12 rounded-full shadow-lg transition-all hover:scale-110 p-0 overflow-hidden border-2 border-primary/30"
          style={{
            background: 'linear-gradient(90deg, #4285F4 50%, #EA4335 50%)',
          }}
          aria-label="Open City Cabs voice assistant"
        >
          <div className="w-full h-full flex items-center justify-center">
            <Mic className="h-5 w-5 text-white" />
          </div>
        </Button>
      )}

      {/* Voice Assistant Modal */}
      {isOpen && (
        <Card className="fixed bottom-6 right-4 md:right-6 z-50 w-[320px] md:w-[360px] shadow-2xl animate-scale-in border-border overflow-hidden">
          <CardHeader className="py-3 bg-gradient-to-r from-primary to-primary/80">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img 
                  src={cityCabsLogo} 
                  alt="City Cabs" 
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
              <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-3 mb-4 max-h-[150px] overflow-y-auto">
                <p className="text-sm text-foreground whitespace-pre-wrap">{response}</p>
              </div>
            )}

            {/* Controls */}
            <div className="flex justify-center gap-3">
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

              {/* Pause/Play Button - only show when speaking */}
              {isSpeaking && (
                <button
                  onClick={togglePauseResume}
                  className="w-12 h-12 rounded-full bg-muted hover:bg-muted/80 transition-all flex items-center justify-center"
                  aria-label={isPaused ? "Resume speaking" : "Pause speaking"}
                >
                  {isPaused ? (
                    <Play className="h-5 w-5 text-foreground" />
                  ) : (
                    <Pause className="h-5 w-5 text-foreground" />
                  )}
                </button>
              )}
            </div>

            {/* Quick Prompts - Shuffled topics */}
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {displayTopics.map((topic, idx) => (
                <button
                  key={idx}
                  onClick={() => handleVoiceQuery(topic.query)}
                  className="text-xs px-3 py-1 bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors"
                >
                  {topic.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default VoiceAssistant;
