import { useState, useEffect } from "react";
import { Volume2, VolumeX, Pause, Play, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";

const VoiceReader = () => {
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [rate, setRate] = useState(0.9);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsSupported('speechSynthesis' in window);
  }, []);

  const getPageContent = (): string => {
    // Get main content, excluding navigation, footer, and interactive elements
    const mainContent = document.querySelector('main') || document.body;
    
    // Clone to avoid modifying the actual DOM
    const clone = mainContent.cloneNode(true) as HTMLElement;
    
    // Remove elements we don't want to read
    const selectorsToRemove = [
      'nav', 'footer', 'header', 'script', 'style', 'noscript',
      'button', 'input', 'textarea', 'select', 'form',
      '[aria-hidden="true"]', '.chatbot', '.voice-reader',
      '.floating-buttons', '[role="dialog"]'
    ];
    
    selectorsToRemove.forEach(selector => {
      clone.querySelectorAll(selector).forEach(el => el.remove());
    });
    
    // Get text content and clean it up
    let text = clone.textContent || '';
    text = text.replace(/\s+/g, ' ').trim();
    
    // Limit length for performance
    if (text.length > 5000) {
      text = text.substring(0, 5000) + '... Content truncated for reading.';
    }
    
    return text;
  };

  const startReading = () => {
    if (!isSupported) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const content = getPageContent();
    if (!content) return;
    
    const utterance = new SpeechSynthesisUtterance(content);
    utterance.lang = 'en-IN';
    utterance.rate = rate;
    utterance.pitch = 1;
    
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

  const pauseReading = () => {
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const resumeReading = () => {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  };

  const stopReading = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  if (!isSupported) return null;

  return (
    <div className="fixed bottom-24 right-4 md:right-6 z-40 voice-reader">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            className={`w-12 h-12 rounded-full shadow-lg transition-all hover:scale-110 ${
              isSpeaking 
                ? 'bg-green-500 hover:bg-green-600' 
                : 'bg-secondary hover:bg-secondary/90'
            }`}
            size="icon"
            aria-label="Listen to page content"
            title="Listen to this page"
          >
            {isSpeaking ? (
              <Volume2 className="h-5 w-5 text-white animate-pulse" />
            ) : (
              <Volume2 className="h-5 w-5 text-white" />
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-4" side="left" align="end">
          <div className="space-y-4">
            <div className="text-sm font-medium">🔊 Page Voice Reader</div>
            
            {!isSpeaking ? (
              <Button 
                onClick={startReading} 
                className="w-full"
                variant="default"
              >
                <Play className="h-4 w-4 mr-2" />
                Start Reading
              </Button>
            ) : (
              <div className="flex gap-2">
                {isPaused ? (
                  <Button 
                    onClick={resumeReading} 
                    className="flex-1"
                    variant="default"
                  >
                    <Play className="h-4 w-4 mr-1" />
                    Resume
                  </Button>
                ) : (
                  <Button 
                    onClick={pauseReading} 
                    className="flex-1"
                    variant="outline"
                  >
                    <Pause className="h-4 w-4 mr-1" />
                    Pause
                  </Button>
                )}
                <Button 
                  onClick={stopReading} 
                  variant="destructive"
                  size="icon"
                >
                  <Square className="h-4 w-4" />
                </Button>
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-xs text-muted-foreground">
                Speed: {rate.toFixed(1)}x
              </label>
              <Slider
                value={[rate]}
                onValueChange={(value) => setRate(value[0])}
                min={0.5}
                max={1.5}
                step={0.1}
                className="w-full"
              />
            </div>
            
            <p className="text-xs text-muted-foreground">
              Uses your browser's built-in text-to-speech to read page content aloud.
            </p>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default VoiceReader;
