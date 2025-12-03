import { useState, useEffect } from "react";
import { Volume2, Pause, Play, Square } from "lucide-react";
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
  const [rate, setRate] = useState(0.75);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsSupported('speechSynthesis' in window);
  }, []);

  const getIndianFemaleVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    // Try to find Indian English female voice
    const indianFemale = voices.find(v => 
      v.lang.includes('en-IN') && v.name.toLowerCase().includes('female')
    );
    if (indianFemale) return indianFemale;
    
    // Try Indian English voice
    const indianVoice = voices.find(v => v.lang.includes('en-IN'));
    if (indianVoice) return indianVoice;
    
    // Try Hindi voice
    const hindiVoice = voices.find(v => v.lang.includes('hi'));
    if (hindiVoice) return hindiVoice;
    
    // Fallback to any English voice
    return voices.find(v => v.lang.includes('en')) || voices[0];
  };

  const getPageContent = (): string => {
    const mainContent = document.querySelector('main') || document.body;
    const clone = mainContent.cloneNode(true) as HTMLElement;
    
    const selectorsToRemove = [
      'nav', 'footer', 'header', 'script', 'style', 'noscript',
      'button', 'input', 'textarea', 'select', 'form',
      '[aria-hidden="true"]', '.chatbot', '.voice-reader',
      '.floating-buttons', '[role="dialog"]'
    ];
    
    selectorsToRemove.forEach(selector => {
      clone.querySelectorAll(selector).forEach(el => el.remove());
    });
    
    let text = clone.textContent || '';
    text = text.replace(/\s+/g, ' ').trim();
    
    if (text.length > 5000) {
      text = text.substring(0, 5000) + '... Content truncated for reading.';
    }
    
    return text;
  };

  const startReading = () => {
    if (!isSupported) return;
    
    window.speechSynthesis.cancel();
    
    const content = getPageContent();
    if (!content) return;
    
    const utterance = new SpeechSynthesisUtterance(content);
    utterance.lang = 'en-IN';
    utterance.rate = rate;
    utterance.pitch = 1;
    
    const voice = getIndianFemaleVoice();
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
    <div className="fixed bottom-[220px] right-4 z-40 voice-reader">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            size="icon"
            className={`h-10 w-10 rounded-full shadow-lg transition-all hover:scale-110 ${
              isSpeaking 
                ? 'bg-green-500 hover:bg-green-600' 
                : 'bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20'
            }`}
            aria-label="Listen to page content"
          >
            <Volume2 className={`h-4 w-4 ${isSpeaking ? 'text-white animate-pulse' : 'text-foreground'}`} />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-48 p-3" side="left" align="end">
          <div className="space-y-3">
            <p className="text-xs font-medium flex items-center gap-1">
              <Volume2 className="h-3 w-3" /> Listen
            </p>
            
            {!isSpeaking ? (
              <Button onClick={startReading} size="sm" className="w-full text-xs">
                <Play className="h-3 w-3 mr-1" /> Play
              </Button>
            ) : (
              <div className="flex flex-col gap-2">
                {isPaused ? (
                  <Button onClick={resumeReading} size="sm" className="w-full text-xs">
                    <Play className="h-3 w-3 mr-1" /> Resume
                  </Button>
                ) : (
                  <Button onClick={pauseReading} size="sm" variant="outline" className="w-full text-xs">
                    <Pause className="h-3 w-3 mr-1" /> Pause
                  </Button>
                )}
                <Button onClick={stopReading} size="sm" variant="destructive" className="w-full text-xs">
                  <Square className="h-3 w-3 mr-1" /> Stop
                </Button>
              </div>
            )}
            
            <div className="space-y-1">
              <label className="text-[10px] text-muted-foreground">
                Speed: {rate.toFixed(2)}x
              </label>
              <Slider
                value={[rate]}
                onValueChange={(value) => setRate(value[0])}
                min={0.5}
                max={1.0}
                step={0.05}
                className="w-full"
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default VoiceReader;
