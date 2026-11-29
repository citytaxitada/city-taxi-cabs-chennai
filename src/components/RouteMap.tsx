/// <reference types="@types/google.maps" />
import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { useGoogleMaps } from '@/hooks/useGoogleMaps';
import { Skeleton } from '@/components/ui/skeleton';

interface RouteMapProps {
  origin?: { lat: number; lng: number };
  destination?: { lat: number; lng: number };
  waypoints?: { lat: number; lng: number }[];
  onDistanceCalculated?: (distance: number, duration: number) => void;
}

export const RouteMap = ({ origin, destination, waypoints = [], onDistanceCalculated }: RouteMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const directionsServiceRef = useRef<google.maps.DirectionsService | null>(null);
  const directionsRendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
  // Load maps eagerly only when route map is needed (origin/destination exist)
  const shouldLoad = !!(origin && destination);
  const { loaded, loadMaps } = useGoogleMaps();
  const [isCalculating, setIsCalculating] = useState(false);

  // Trigger map loading when coordinates are available
  useEffect(() => {
    if (shouldLoad && !loaded) {
      loadMaps();
    }
  }, [shouldLoad, loaded, loadMaps]);

  useEffect(() => {
    if (!loaded || !mapRef.current || mapInstanceRef.current) return;

    mapInstanceRef.current = new google.maps.Map(mapRef.current, {
      center: { lat: 13.0827, lng: 80.2707 }, // Chennai coordinates
      zoom: 10,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }],
        },
      ],
    });

    directionsServiceRef.current = new google.maps.DirectionsService();
    directionsRendererRef.current = new google.maps.DirectionsRenderer({
      map: mapInstanceRef.current,
      suppressMarkers: false,
      polylineOptions: {
        strokeColor: '#3b82f6',
        strokeWeight: 5,
      },
    });
  }, [loaded]);

  useEffect(() => {
    if (!loaded || !origin || !destination || !directionsServiceRef.current || !directionsRendererRef.current) {
      return;
    }

    setIsCalculating(true);
    let active = true;

    const waypointsFormatted = waypoints.map(wp => ({
      location: new google.maps.LatLng(wp.lat, wp.lng),
      stopover: true,
    }));

    directionsServiceRef.current.route(
      {
        origin: new google.maps.LatLng(origin.lat, origin.lng),
        destination: new google.maps.LatLng(destination.lat, destination.lng),
        waypoints: waypointsFormatted,
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (!active) return;
        setIsCalculating(false);
        if (status === google.maps.DirectionsStatus.OK && result) {
          directionsRendererRef.current?.setDirections(result);

          const route = result.routes[0];
          let totalDistance = 0;
          let totalDuration = 0;

          route.legs.forEach((leg) => {
            totalDistance += leg.distance?.value || 0;
            totalDuration += leg.duration?.value || 0;
          });

          const distanceInKm = totalDistance / 1000;
          const durationInMinutes = totalDuration / 60;

          onDistanceCalculated?.(distanceInKm, durationInMinutes);
        }
      }
    );
    return () => { active = false; };
  }, [loaded, origin, destination, waypoints, onDistanceCalculated]);

  if (!loaded) {
    return (
      <Card className="w-full h-[200px] md:h-[250px] p-4 bg-muted/30">
        <div className="w-full h-full flex flex-col items-center justify-center gap-4">
          <Skeleton className="w-full h-full rounded-lg" />
          <div className="absolute flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="text-sm text-muted-foreground">Loading map...</span>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full h-[200px] md:h-[250px] overflow-hidden relative">
      {isCalculating && (
        <div className="absolute inset-0 bg-background/50 z-10 flex items-center justify-center">
          <div className="text-sm font-medium">Calculating route...</div>
        </div>
      )}
      <div ref={mapRef} className="w-full h-full" />
    </Card>
  );
};
