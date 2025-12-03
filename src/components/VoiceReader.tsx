import { useState, useEffect } from "react";
import { Volume2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const VoiceReader = () => {
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [rate, setRate] = useState(0.75);

  useEffect(() => {
    setIsSupported('speechSynthesis' in window);
  }, []);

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

  const toggleReading = () => {
    if (!isSupported) return;
    
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    
    const content = getPageContent();
    if (!content) return;
    
    const utterance = new SpeechSynthesisUtterance(content);
    utterance.lang = 'en-IN';
    utterance.rate = rate;
    utterance.pitch = 1;
    
    const voice = getIndianFemaleVoice();
    if (voice) utterance.voice = voice;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const handleRateChange = (value: number[]) => {
    setRate(value[0]);
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  if (!isSupported) return null;

  return (
    <div className="fixed bottom-56 right-4 md:right-6 z-40 voice-reader flex items-center gap-2">
      <Slider
        value={[rate]}
        onValueChange={handleRateChange}
        min={0.5}
        max={1.0}
        step={0.05}
        className="w-16"
      />
      <button
        onClick={toggleReading}
        className={`h-12 w-12 rounded-full shadow-lg transition-all hover:scale-110 flex items-center justify-center ${
          isSpeaking 
            ? 'bg-green-500 hover:bg-green-600' 
            : 'bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20'
        }`}
        aria-label={isSpeaking ? "Stop reading" : "Listen to page content"}
      >
        <Volume2 className={`h-5 w-5 ${isSpeaking ? 'text-white animate-pulse' : 'text-foreground'}`} />
      </button>
    </div>
  );
};

export default VoiceReader;
