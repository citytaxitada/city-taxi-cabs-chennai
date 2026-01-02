import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const FloatingBackButton = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Hide on home page and auth pages
    const hideOnPaths = ['/', '/auth'];
    const shouldHide = hideOnPaths.includes(location.pathname);
    
    // Check if we can go back (history has previous entries)
    const canGoBack = window.history.length > 1;
    
    setIsVisible(!shouldHide && canGoBack);
  }, [location.pathname]);

  const handleBack = () => {
    navigate(-1);
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={handleBack}
      className="fixed bottom-24 left-4 md:left-6 z-50 group"
      aria-label="Go back to previous page"
    >
      <div 
        className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
        style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))', padding: '2px' }}
      >
        <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </div>
      </div>
    </button>
  );
};

export default FloatingBackButton;
