import { useState, useRef, useEffect } from "react";
import { Mic, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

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

const VoiceAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const { toast } = useToast();

  // Get Indian female voice
  const getIndianFemaleVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    const indianFemale = voices.find(v => 
      v.lang.includes('en-IN') && v.name.toLowerCase().includes('female')
    );
    if (indianFemale) return indianFemale;
    const indianVoice = voices.find(v => v.lang.includes('en-IN'));
    if (indianVoice) return indianVoice;
    const hindiVoice = voices.find(v => v.lang.includes('hi'));
    if (hindiVoice) return hindiVoice;
    return voices.find(v => v.lang.includes('en')) || voices[0];
  };

  // Text-to-speech
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.75;
    utterance.pitch = 1;
    
    const voice = getIndianFemaleVoice();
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
        "I apologize for the inconvenience. Please call or WhatsApp +91 84282 97982 for immediate assistance.";
      
      // Clean response
      botResponse = botResponse
        .replace(/\*+/g, '')
        .replace(/\. /g, '. ')
        .trim();
      
      setResponse(botResponse);
      speakText(botResponse);

    } catch (error) {
      console.error('Error processing voice query:', error);
      const fallback = "I'm having trouble right now. Please call +91 84282 97982 for assistance.";
      setResponse(fallback);
      speakText(fallback);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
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
      {/* Voice Assistant Button - Google Style */}
      {!isOpen && (
        <Button
          onClick={handleOpen}
          className="fixed bottom-56 right-4 md:right-6 z-40 w-12 h-12 rounded-full shadow-lg transition-all hover:scale-110 p-0 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #4285F4 0%, #34A853 25%, #FBBC05 50%, #EA4335 75%, #4285F4 100%)',
            backgroundSize: '300% 300%',
            animation: 'gradient-shift 3s ease infinite',
          }}
          aria-label="Open voice assistant"
        >
          <div className="w-full h-full flex items-center justify-center bg-white/90 rounded-full m-[2px]">
            <Mic className="h-5 w-5 text-[#4285F4]" />
          </div>
        </Button>
      )}

      {/* Voice Assistant Modal */}
      {isOpen && (
        <Card className="fixed bottom-6 right-4 md:right-6 z-50 w-[320px] md:w-[360px] shadow-2xl animate-scale-in border-border overflow-hidden">
          <CardHeader className="py-3" style={{
            background: 'linear-gradient(135deg, #4285F4, #34A853)',
          }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                  <Mic className="h-4 w-4 text-[#4285F4]" />
                </div>
                <CardTitle className="text-lg text-white">Voice Assistant</CardTitle>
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
                  <p className="text-sm text-muted-foreground">Speaking...</p>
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

            {/* Mic Button */}
            <div className="flex justify-center">
              <Button
                onClick={isListening ? stopListening : startListening}
                disabled={isProcessing}
                className={`w-16 h-16 rounded-full transition-all ${
                  isListening 
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                    : 'bg-[#4285F4] hover:bg-[#3367D6]'
                }`}
                aria-label={isListening ? "Stop listening" : "Start listening"}
              >
                <Mic className="h-7 w-7 text-white" />
              </Button>
            </div>

            {/* Quick Prompts */}
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => handleVoiceQuery("Book a cab to Pondicherry")}
                className="text-xs px-3 py-1 bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors"
              >
                Cab to Pondicherry
              </button>
              <button
                onClick={() => handleVoiceQuery("Airport pickup rates")}
                className="text-xs px-3 py-1 bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors"
              >
                Airport rates
              </button>
              <button
                onClick={() => handleVoiceQuery("Contact number")}
                className="text-xs px-3 py-1 bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors"
              >
                Contact
              </button>
            </div>

            {/* Stop Speaking */}
            {isSpeaking && (
              <div className="mt-3 text-center">
                <button 
                  onClick={stopSpeaking}
                  className="text-xs text-primary hover:underline"
                >
                  Stop speaking
                </button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* CSS for gradient animation */}
      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </>
  );
};

export default VoiceAssistant;
