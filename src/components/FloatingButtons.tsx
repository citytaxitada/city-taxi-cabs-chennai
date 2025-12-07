import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronUp, ChevronDown, Phone } from "lucide-react";

const PRIORITY_LANGUAGES = [
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'es', name: 'Spanish', native: 'Español' },
  { code: 'zh-CN', name: 'Chinese', native: '中文' },
  { code: 'ar', name: 'Arabic', native: 'العربية' },
  { code: 'fr', name: 'French', native: 'Français' },
];

const MORE_LANGUAGES = [
  { code: 'pt', name: 'Portuguese', native: 'Português' },
  { code: 'de', name: 'German', native: 'Deutsch' },
  { code: 'ja', name: 'Japanese', native: '日本語' },
  { code: 'ko', name: 'Korean', native: '한국어' },
  { code: 'ru', name: 'Russian', native: 'Русский' },
  { code: 'it', name: 'Italian', native: 'Italiano' },
  { code: 'th', name: 'Thai', native: 'ไทย' },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt' },
  { code: 'id', name: 'Indonesian', native: 'Bahasa' },
  { code: 'nl', name: 'Dutch', native: 'Nederlands' },
  { code: 'pl', name: 'Polish', native: 'Polski' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'ur', name: 'Urdu', native: 'اردو' },
  { code: 'ms', name: 'Malay', native: 'Melayu' },
  { code: 'sv', name: 'Swedish', native: 'Svenska' },
  { code: 'el', name: 'Greek', native: 'Ελληνικά' },
];

const ALL_LANGUAGES = [...PRIORITY_LANGUAGES, ...MORE_LANGUAGES];

// Section IDs to detect on pages
const SECTION_IDS = ['home', 'services', 'about', 'routes', 'faq', 'tariff', 'contact', 'blog'];

const FloatingButtons = () => {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [sections, setSections] = useState<HTMLElement[]>([]);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Detect sections on the page
  const detectSections = useCallback(() => {
    const foundSections: HTMLElement[] = [];
    
    SECTION_IDS.forEach(id => {
      const element = document.getElementById(id);
      if (element) foundSections.push(element);
    });

    // Also detect any section elements with IDs
    document.querySelectorAll('section[id]').forEach(el => {
      if (el instanceof HTMLElement && !foundSections.includes(el)) {
        foundSections.push(el);
      }
    });

    // Sort by vertical position
    foundSections.sort((a, b) => a.offsetTop - b.offsetTop);
    setSections(foundSections);
  }, []);

  // Update current section based on scroll
  const updateCurrentSection = useCallback(() => {
    if (sections.length === 0) return;

    const scrollTop = window.scrollY;
    const headerOffset = 100;

    let currentIdx = 0;
    for (let i = sections.length - 1; i >= 0; i--) {
      if (scrollTop >= sections[i].offsetTop - headerOffset) {
        currentIdx = i;
        break;
      }
    }
    setCurrentSectionIndex(currentIdx);
  }, [sections]);

  useEffect(() => {
    detectSections();
    const handleRouteChange = () => setTimeout(detectSections, 100);
    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, [detectSections]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 150);
      updateCurrentSection();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [updateCurrentSection]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowLanguageDropdown(false);
      }
    };
    if (showLanguageDropdown) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showLanguageDropdown]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!showLanguageDropdown) return;
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setSelectedIndex(prev => (prev + 1) % ALL_LANGUAGES.length);
          break;
        case 'ArrowUp':
          event.preventDefault();
          setSelectedIndex(prev => (prev - 1 + ALL_LANGUAGES.length) % ALL_LANGUAGES.length);
          break;
        case 'Enter':
          event.preventDefault();
          translatePage(ALL_LANGUAGES[selectedIndex].code);
          break;
        case 'Escape':
          setShowLanguageDropdown(false);
          break;
        default:
          const key = event.key.toLowerCase();
          const index = ALL_LANGUAGES.findIndex(lang => lang.name.toLowerCase().startsWith(key));
          if (index !== -1) setSelectedIndex(index);
      }
    };
    if (showLanguageDropdown) document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [showLanguageDropdown, selectedIndex]);

  const scrollToSection = (direction: 'up' | 'down') => {
    if (sections.length === 0) {
      // Fallback: top/bottom scroll
      window.scrollTo({ 
        top: direction === 'up' ? 0 : document.documentElement.scrollHeight, 
        behavior: 'smooth' 
      });
      return;
    }

    const targetIdx = direction === 'down'
      ? Math.min(currentSectionIndex + 1, sections.length - 1)
      : Math.max(currentSectionIndex - 1, 0);

    const target = sections[targetIdx];
    if (target) {
      const headerOffset = 80;
      window.scrollTo({
        top: target.offsetTop - headerOffset,
        behavior: 'smooth'
      });
    }
  };

  const translatePage = (langCode: string) => {
    setShowLanguageDropdown(false);
    const setCookie = (name: string, value: string, days: number) => {
      const expires = new Date();
      expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
      document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
    };
    setCookie('googtrans', `/en/${langCode}`, 1);
    document.cookie = `googtrans=/en/${langCode};path=/;domain=${window.location.hostname}`;
    
    if (!(window as any).google?.translate?.TranslateElement) {
      if (!document.getElementById('google_translate_element')) {
        const translateDiv = document.createElement('div');
        translateDiv.id = 'google_translate_element';
        translateDiv.style.cssText = 'position:absolute;left:-9999px;top:-9999px;';
        document.body.appendChild(translateDiv);
      }
      const script = document.createElement('script');
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
      (window as any).googleTranslateElementInit = () => {
        new (window as any).google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
        setTimeout(() => triggerTranslation(langCode), 800);
      };
    } else {
      triggerTranslation(langCode);
    }
  };

  const triggerTranslation = (langCode: string) => {
    const selectElement = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (selectElement) {
      selectElement.value = langCode;
      selectElement.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      window.location.reload();
    }
  };

  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown(!showLanguageDropdown);
    setSelectedIndex(0);
  };

  const isAtTop = sections.length > 0 ? currentSectionIndex === 0 : window.scrollY < 100;
  const isAtBottom = sections.length > 0 
    ? currentSectionIndex === sections.length - 1 
    : window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 100;

  return (
    <>
      {/* Google Translate Button */}
      <div className="fixed bottom-72 right-4 z-40" ref={dropdownRef}>
        <button
          onClick={toggleLanguageDropdown}
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white/20 transition-all"
          style={{
            border: '2px solid transparent',
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1), rgba(255,255,255,0.1)), linear-gradient(135deg, #4285F4, #EA4335)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'padding-box, border-box'
          }}
          aria-label="Translate page"
          aria-expanded={showLanguageDropdown}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04z" fill="#4285F4"/>
            <path d="M18.5 10h-2l-4.5 12h2l1.12-3h4.75l1.13 3h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z" fill="#EA4335"/>
          </svg>
        </button>

        {showLanguageDropdown && (
          <div className="absolute bottom-14 right-0 w-36 bg-background/95 backdrop-blur-md rounded-lg shadow-xl border border-border/50 py-1 max-h-64 overflow-y-auto animate-in fade-in slide-in-from-bottom-2">
            <div className="px-2 py-1 text-[10px] font-semibold text-muted-foreground border-b sticky top-0 bg-background">Top Languages</div>
            {PRIORITY_LANGUAGES.map((lang, index) => (
              <button
                key={lang.code}
                onClick={() => translatePage(lang.code)}
                onMouseEnter={() => setSelectedIndex(index)}
                className={`w-full px-2 py-1.5 text-left text-xs hover:bg-primary/10 flex items-center justify-between transition-colors ${selectedIndex === index ? 'bg-primary/10' : ''}`}
              >
                <span className="font-medium text-foreground">{lang.name}</span>
                <span className="text-[10px] text-muted-foreground">{lang.native}</span>
              </button>
            ))}
            <div className="px-2 py-1 text-[10px] font-semibold text-muted-foreground border-y sticky bg-background">More</div>
            {MORE_LANGUAGES.map((lang, index) => (
              <button
                key={lang.code}
                onClick={() => translatePage(lang.code)}
                onMouseEnter={() => setSelectedIndex(index + PRIORITY_LANGUAGES.length)}
                className={`w-full px-2 py-1.5 text-left text-xs hover:bg-primary/10 flex items-center justify-between transition-colors ${selectedIndex === index + PRIORITY_LANGUAGES.length ? 'bg-primary/10' : ''}`}
              >
                <span className="font-medium text-foreground">{lang.name}</span>
                <span className="text-[10px] text-muted-foreground">{lang.native}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* WhatsApp Button */}
      <button
        onClick={() => window.open('https://wa.me/918428297982?text=Hi%2C%20I%20need%20a%20cab%20booking', '_blank', 'noopener,noreferrer')}
        className="fixed bottom-24 right-4 z-40 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white/20 transition-all"
        style={{
          border: '2px solid transparent',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1), rgba(255,255,255,0.1)), linear-gradient(135deg, #4285F4, #EA4335)',
          backgroundOrigin: 'border-box',
          backgroundClip: 'padding-box, border-box'
        }}
        aria-label="Contact us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-green-500 fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </button>

      {/* Call Button */}
      <a
        href="tel:+918428297982"
        className="fixed bottom-40 right-4 z-40 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white/20 transition-all"
        style={{
          border: '2px solid transparent',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1), rgba(255,255,255,0.1)), linear-gradient(135deg, #4285F4, #EA4335)',
          backgroundOrigin: 'border-box',
          backgroundClip: 'padding-box, border-box'
        }}
        aria-label="Call us now"
      >
        <Phone className="h-5 w-5 text-primary" />
      </a>

      {/* Section-wise Scroll Button - Transparent with Chevrons */}
      {showScrollButton && (
        <div 
          className="fixed bottom-6 right-4 z-40 w-12 rounded-full bg-white/10 backdrop-blur-sm flex flex-col items-center py-1 shadow-lg transition-all"
          style={{
            border: '2px solid transparent',
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1), rgba(255,255,255,0.1)), linear-gradient(135deg, #4285F4, #EA4335)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'padding-box, border-box'
          }}
        >
          <button
            onClick={() => scrollToSection('up')}
            disabled={isAtTop}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              isAtTop ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white/20 active:scale-95'
            }`}
            aria-label="Previous section"
          >
            <ChevronUp className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>
          <div className="w-6 h-px bg-white/30" />
          <button
            onClick={() => scrollToSection('down')}
            disabled={isAtBottom}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              isAtBottom ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white/20 active:scale-95'
            }`}
            aria-label="Next section"
          >
            <ChevronDown className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>
        </div>
      )}
    </>
  );
};

export default FloatingButtons;