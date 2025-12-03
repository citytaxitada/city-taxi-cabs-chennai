import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

interface Message {
  role: "user" | "bot";
  content: string;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Hello! I'm City Cabs Assistant. How can I help you today? Ask me about our cab services, routes, pricing, or booking!" }
  ]);
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Get Indian female voice
  const getIndianFemaleVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    // Try Indian English female voice
    const indianFemale = voices.find(v => 
      v.lang.includes('en-IN') && v.name.toLowerCase().includes('female')
    );
    if (indianFemale) return indianFemale;
    // Try Indian English
    const indianVoice = voices.find(v => v.lang.includes('en-IN'));
    if (indianVoice) return indianVoice;
    // Try Hindi
    const hindiVoice = voices.find(v => v.lang.includes('hi'));
    if (hindiVoice) return hindiVoice;
    return voices.find(v => v.lang.includes('en')) || voices[0];
  };

  // Text-to-speech function with natural speed
  const speakText = (text: string) => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.75; // Natural speaking speed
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
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-4 md:right-6 z-50 w-14 h-14 rounded-full shadow-2xl bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all hover:scale-110"
          size="icon"
          aria-label="Open chat assistant"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-4 md:right-6 z-50 w-[350px] md:w-[400px] shadow-2xl animate-scale-in border-border">
          <CardHeader className="bg-gradient-to-r from-primary to-secondary text-white rounded-t-lg py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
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
                    setIsOpen(false);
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
                placeholder="Ask about our cab services..."
                className="flex-1"
                disabled={isLoading}
                aria-label="Type your message"
              />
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
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={() => setMessage("What are your rates?")}
                className="text-xs px-2 py-1 bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors"
              >
                Rates
              </button>
              <button
                onClick={() => setMessage("How do I book a cab?")}
                className="text-xs px-2 py-1 bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors"
              >
                Book a cab
              </button>
              <button
                onClick={() => setMessage("Chennai to Pondicherry fare")}
                className="text-xs px-2 py-1 bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors"
              >
                Routes
              </button>
              <button
                onClick={() => setMessage("Airport pickup services")}
                className="text-xs px-2 py-1 bg-muted hover:bg-muted/80 rounded-full text-muted-foreground transition-colors"
              >
                Airport
              </button>
            </div>
            
            {/* Voice Status */}
            {voiceEnabled && (
              <div className="mt-2 text-xs text-center text-muted-foreground">
                🔊 Voice responses enabled
                {isSpeaking && (
                  <button 
                    onClick={stopSpeaking}
                    className="ml-2 text-primary hover:underline"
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
