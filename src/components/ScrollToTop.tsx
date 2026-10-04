import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { checkCanonical } from "@/lib/canonicalGuard";

// Store scroll positions for each route
const scrollPositions = new Map<string, number>();

const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const prevPathRef = useRef<string>("");

  // Save scroll position when leaving a route
  useEffect(() => {
    const handleScroll = () => {
      if (prevPathRef.current) {
        scrollPositions.set(prevPathRef.current, window.scrollY);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle navigation
  useEffect(() => {
    // Save current scroll position before navigating
    if (prevPathRef.current && prevPathRef.current !== pathname) {
      scrollPositions.set(prevPathRef.current, window.scrollY);
    }
    prevPathRef.current = pathname;

    // SEO guard: verify Helmet canonical agrees with prerendered HTML.
    checkCanonical();

    // If there's a hash, scroll to that element
    if (hash) {
      const targetId = hash.slice(1);
      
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
      const delays = [100, 300, 600, 1000];
      const timeouts: ReturnType<typeof setTimeout>[] = [];

      delays.forEach((delay) => {
        const timeout = setTimeout(() => {
          scrollToElement();
        }, delay);
        timeouts.push(timeout);
      });

      return () => {
        timeouts.forEach(clearTimeout);
      };
    }

    // Handle POP navigation (browser back/forward)
    if (navigationType === "POP") {
      const savedPosition = scrollPositions.get(pathname);
      if (savedPosition !== undefined) {
        // Use requestAnimationFrame to ensure DOM is ready
        requestAnimationFrame(() => {
          window.scrollTo(0, savedPosition);
        });
        return;
      }
    }

    // For PUSH navigation (clicking links), scroll to top
    if (navigationType === "PUSH") {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, navigationType, key]);

  return null;
};

export default ScrollToTop;
