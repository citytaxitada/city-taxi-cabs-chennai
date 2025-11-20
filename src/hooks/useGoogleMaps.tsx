/// <reference types="@types/google.maps" />
import { useEffect, useState } from 'react';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

let isLoading = false;
let isLoaded = false;

export const useGoogleMaps = () => {
  const [loaded, setLoaded] = useState(isLoaded);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (isLoaded) {
      setLoaded(true);
      return;
    }

    if (isLoading) {
      const checkLoaded = setInterval(() => {
        if (isLoaded) {
          setLoaded(true);
          clearInterval(checkLoaded);
        }
      }, 100);
      return () => clearInterval(checkLoaded);
    }

    isLoading = true;

    const loadGoogleMaps = () => {
      if (window.google?.maps) {
        isLoaded = true;
        isLoading = false;
        setLoaded(true);
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places,geometry&callback=initMap`;
      script.async = true;
      script.defer = true;

      (window as any).initMap = () => {
        isLoaded = true;
        isLoading = false;
        setLoaded(true);
      };

      script.onerror = () => {
        isLoading = false;
        setError(new Error('Failed to load Google Maps'));
      };

      document.head.appendChild(script);
    };

    loadGoogleMaps();
  }, []);

  return { loaded, error };
};
