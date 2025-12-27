import { useState, useRef, useEffect } from "react";
import { Mic, X, Loader2, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import { useAssistantState } from "@/hooks/useAssistantState";
import cityCabsLogo from "@/assets/city-cabs-outstation-logo.png";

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

// All topics from website content - will be shuffled (30+ routes synced)
const ALL_TOPICS = [
  { label: "Pondicherry cab", query: "Book a cab to Pondicherry" },
  { label: "Airport rate", query: "What are airport pickup rates?" },
  { label: "Tirupati trip", query: "Book a cab to Tirupati" },
  { label: "Contact number", query: "What is your contact number?" },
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
  { label: "Half day", query: "What is half day package price?" },
  { label: "Full day", query: "What is full day package price?" },
  { label: "Ooty trip", query: "Book a cab to Ooty" },
  { label: "Kodaikanal cab", query: "What is the fare to Kodaikanal?" },
  { label: "Madurai fare", query: "How much for Chennai to Madurai cab?" },
  { label: "Rameswaram", query: "Book a cab to Rameswaram" },
  { label: "Mahabalipuram", query: "What is the fare to Mahabalipuram?" },
  { label: "Kanchipuram", query: "Book a cab to Kanchipuram" },
  { label: "All routes", query: "What are all the routes available?" },
  { label: "Hill station", query: "Which hill stations can I visit from Chennai?" },
  { label: "Coimbatore cab", query: "What is the fare to Coimbatore?" },
  { label: "Thanjavur trip", query: "Book a cab to Thanjavur" },
  { label: "Trichy cab", query: "What is the fare to Trichy?" },
  { label: "Mysore trip", query: "Book a cab to Mysore" },
  { label: "Yelagiri hills", query: "What is the fare to Yelagiri?" },
  { label: "Yercaud trip", query: "Book a cab to Yercaud" },
  { label: "Kanyakumari", query: "What is the fare to Kanyakumari?" },
  { label: "Hyderabad cab", query: "Book a cab to Hyderabad" },
  { label: "Kumbakonam", query: "What is the fare to Kumbakonam?" },
  { label: "Thiruvannamalai", query: "Book a cab to Thiruvannamalai" },
  { label: "Filter routes", query: "How can I filter routes on your website?" },
];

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
  const { toast } = useToast();

  // Shuffle and pick random topics
  const [displayTopics, setDisplayTopics] = useState<typeof ALL_TOPICS>([]);
  
  useEffect(() => {
    // Shuffle and pick 4 random topics
    const shuffled = [...ALL_TOPICS].sort(() => Math.random() - 0.5);
    setDisplayTopics(shuffled.slice(0, 4));
  }, [isOpen]);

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

  // Format text for speech - simple formatting only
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

  const handleVoiceQuery = async (query: string) => {
    if (!query.trim()) return;
    
    setIsProcessing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('chatbot', {
        body: { message: query, conversationHistory: [], tamilMode: false }
      });

      if (error) throw error;

      let botResponse = data?.response || 
        "Sorry, I am having trouble. Please call plus 91, 84282, 97982.";
      
      // Clean response - remove asterisks and formatting
      botResponse = botResponse
        .replace(/\*+/g, '')
        .replace(/\. /g, '. ')
        .trim();
      
      setResponse(botResponse);
      speakText(botResponse);

    } catch (error) {
      console.error('Error processing voice query:', error);
      const fallback = "Sorry, connection problem. Please call plus 91, 84282, 97982.";
      setResponse(fallback);
      speakText(fallback);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOpen = () => {
    openVoiceAssistant();
    // Shuffle topics on open
    const shuffled = [...ALL_TOPICS].sort(() => Math.random() - 0.5);
    setDisplayTopics(shuffled.slice(0, 4));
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

  return (
    <>
      {/* Voice Assistant Button - City Cabs branded with gradient border */}
      {activeAssistant === "none" && (
        <button
          onClick={handleOpen}
          className="fixed bottom-[160px] right-4 md:right-6 z-[60] w-12 h-12 rounded-full shadow-lg transition-all hover:scale-110"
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
        <Card className="fixed bottom-24 right-4 md:right-6 z-[60] w-[320px] md:w-[360px] shadow-2xl animate-scale-in border-border overflow-hidden">
          <CardHeader className="py-3 bg-gradient-to-r from-[#4285F4] to-[#EA4335]">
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

            {/* Quick Prompts - Shuffled topics */}
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {displayTopics.map((topic, idx) => (
                <button
                  key={idx}
                  onClick={() => handleVoiceQuery(topic.query)}
                  className="text-xs px-3 py-2 min-h-[44px] bg-gradient-to-r from-[#4285F4]/10 to-[#EA4335]/10 hover:from-[#4285F4]/20 hover:to-[#EA4335]/20 rounded-full text-muted-foreground transition-colors border border-primary/10"
                  aria-label={`Ask about ${topic.label}`}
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