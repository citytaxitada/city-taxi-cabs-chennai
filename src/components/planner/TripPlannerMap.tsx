/// <reference types="@types/google.maps" />
import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";

interface TripPlannerMapProps {
  directions: google.maps.DirectionsResult;
  pickupLabel: string;
  dropLabel: string;
  stopNames: string[];
}

/** Renders the planner's existing optimized DirectionsResult. Makes no routing request. */
export const TripPlannerMap = ({ directions, pickupLabel, dropLabel, stopNames }: TripPlannerMapProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const rendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);

  useEffect(() => {
    if (!ref.current || typeof google === "undefined") return;
    if (!mapRef.current) {
      mapRef.current = new google.maps.Map(ref.current, {
        center: { lat: 13.0827, lng: 80.2707 },
        zoom: 11,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
      });
      rendererRef.current = new google.maps.DirectionsRenderer({ map: mapRef.current, suppressMarkers: true });
    }
    const map = mapRef.current;
    rendererRef.current!.setDirections(directions);

    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];
    const route = directions.routes[0];
    if (!route) return;
    const legs = route.legs;
    const add = (pos: google.maps.LatLng, label: string, title: string) =>
      markersRef.current.push(new google.maps.Marker({ map, position: pos, label, title }));
    if (legs[0]) add(legs[0].start_location, "P", `Pickup: ${pickupLabel}`);
    legs.forEach((l, i) => {
      if (i < legs.length - 1) add(l.end_location, String(i + 1), stopNames[i] ?? `Stop ${i + 1}`);
    });
    const last = legs[legs.length - 1];
    if (last) add(last.end_location, "D", `Drop: ${dropLabel}`);

    if (route.bounds) map.fitBounds(route.bounds);
  }, [directions, pickupLabel, dropLabel, stopNames]);

  useEffect(() => () => {
    markersRef.current.forEach((m) => m.setMap(null));
    rendererRef.current?.setMap(null);
  }, []);

  return (
    <Card className="w-full h-[280px] md:h-[350px] overflow-hidden relative">
      <div ref={ref} className="absolute inset-0" aria-label="Trip route map" role="region" />
    </Card>
  );
};
