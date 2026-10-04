/// <reference types="@types/google.maps" />
import { useEffect, useState, useCallback } from 'react';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

let isLoading = false;
let isLoaded = false;
let loadPromise: Promise<void> | null = null;

// Lazy load Google Maps only when needed
const loadGoogleMapsScript = (): Promise<void> => {
  if (isLoaded) return Promise.resolve();
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve, reject) => {
    if (window.google?.maps) {
      isLoaded = true;
      resolve();
      return;
    }

    isLoading = true;

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places,geometry&callback=initMap`;
    script.async = true;
    script.defer = true;

    (window as any).initMap = () => {
      isLoaded = true;
      isLoading = false;
      resolve();
    };

    script.onerror = () => {
      isLoading = false;
      loadPromise = null;
      reject(new Error('Failed to load Google Maps'));
    };

    document.head.appendChild(script);
  });

  return loadPromise;
};

export const useGoogleMaps = (eager = false) => {
  const [loaded, setLoaded] = useState(isLoaded);
  const [error, setError] = useState<Error | null>(null);

  // Manual trigger for lazy loading
  const loadMaps = useCallback(async () => {
    if (isLoaded) {
      setLoaded(true);
      return;
    }
    try {
      await loadGoogleMapsScript();
      setLoaded(true);
    } catch (err) {
      setError(err as Error);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      setLoaded(true);
      return;
    }

    // Only auto-load if eager mode is enabled
    if (!eager) return;

    if (isLoading) {
      const checkLoaded = setInterval(() => {
        if (isLoaded) {
          setLoaded(true);
          clearInterval(checkLoaded);
        }
      }, 100);
      return () => clearInterval(checkLoaded);
    }

    loadMaps();
  }, [eager, loadMaps]);

  return { loaded, error, loadMaps };
};
