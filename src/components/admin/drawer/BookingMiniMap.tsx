// Lazy mini map for the drawer. Reuses the existing RouteMap component.
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RouteMap } from '@/components/RouteMap';
import { ExternalLink } from 'lucide-react';

const firstCoords = (loc: any): { lat: number; lng: number } | undefined => {
  if (!loc) return undefined;
  if (Array.isArray(loc) && loc.length > 0) {
    const c = loc[0]?.coordinates;
    if (c?.lat && c?.lng) return { lat: Number(c.lat), lng: Number(c.lng) };
  } else if (loc.coordinates?.lat && loc.coordinates?.lng) {
    return { lat: Number(loc.coordinates.lat), lng: Number(loc.coordinates.lng) };
  }
  return undefined;
};

const firstAddress = (loc: any): string => {
  if (!loc) return '';
  if (Array.isArray(loc) && loc.length > 0) return loc[0]?.value || loc[0]?.address || loc[0]?.name || '';
  return loc.value || loc.address || loc.name || '';
};

const BookingMiniMap = ({ booking }: { booking: any }) => {
  const origin = firstCoords(booking.pickup_locations);
  const destination = firstCoords(booking.dropoff_locations);
  const pickup = firstAddress(booking.pickup_locations);
  const drop = firstAddress(booking.dropoff_locations);
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(pickup)}&destination=${encodeURIComponent(drop)}`;

  return (
    <Card><CardContent className="p-4 space-y-3">
      {origin && destination ? (
        <RouteMap origin={origin} destination={destination} />
      ) : (
        <div className="text-sm text-muted-foreground py-6 text-center">
          Coordinates not stored for this booking. Open in Google Maps below.
        </div>
      )}
      <div className="flex gap-2">
        <Button asChild size="sm" variant="outline" className="flex-1">
          <a href={mapsUrl} target="_blank" rel="noreferrer">
            <ExternalLink className="h-3 w-3 mr-1" /> Open in Google Maps
          </a>
        </Button>
      </div>
    </CardContent></Card>
  );
};

export default BookingMiniMap;
