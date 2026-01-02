import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  // Scroll to top on pathname change (no hash)
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  // Handle hash navigation with retry for lazy-loaded sections
  useEffect(() => {
    if (!hash) return;

    const targetId = hash.slice(1); // Remove '#'
    
    const scrollToElement = () => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return true;
      }
      return false;
    };

    // Try immediately
    if (scrollToElement()) return;

    // Retry with increasing delays for lazy-loaded sections
    const delays = [100, 300, 600, 1000, 1500];
    const timeouts: NodeJS.Timeout[] = [];

    delays.forEach((delay) => {
      const timeout = setTimeout(() => {
        scrollToElement();
      }, delay);
      timeouts.push(timeout);
    });

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [hash, pathname]);

  return null;
};

export default ScrollToTop;
