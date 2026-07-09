// Phase 3 · Magnifier modal for full pickup/drop addresses with copy + maps deep-link.
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Copy, MapPin, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

interface Props {
  booking: any | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const toList = (loc: any): string[] => {
  if (!loc) return [];
  if (typeof loc === 'string') return [loc];
  if (Array.isArray(loc)) {
    return loc
      .map((l: any) => (typeof l === 'string' ? l : l?.value || l?.address || l?.name))
      .filter(Boolean);
  }
  const v = loc.value || loc.address || loc.name;
  return v ? [v] : [];
};

const copy = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success('Copied');
  } catch {
    toast.error('Copy failed');
  }
};

const mapsUrl = (from: string[], to: string[]) => {
  const origin = encodeURIComponent(from[0] || '');
  const destination = encodeURIComponent(to[to.length - 1] || '');
  const waypoints = [...from.slice(1), ...to.slice(0, -1)]
    .map((w) => encodeURIComponent(w))
    .join('|');
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${
    waypoints ? `&waypoints=${waypoints}` : ''
  }`;
};

export function LocationMagnifier({ booking, open, onOpenChange }: Props) {
  if (!booking) return null;
  const pickups = toList(booking.pickup_locations);
  const drops = toList(booking.dropoff_locations);

  const Row = ({ label, value, color }: { label: string; value: string; color: string }) => (
    <div className="flex items-start gap-2 p-3 rounded-lg border bg-muted/30">
      <MapPin className={`h-4 w-4 mt-0.5 flex-shrink-0 ${color}`} />
      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium text-muted-foreground mb-1">{label}</div>
        <div className="text-sm break-words">{value}</div>
      </div>
      <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => copy(value)} title="Copy">
        <Copy className="h-3.5 w-3.5" />
      </Button>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Trip Locations · {booking.booking_reference}</DialogTitle>
          <DialogDescription>
            Full addresses with copy and Google Maps preview.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
          {pickups.map((p, i) => (
            <Row
              key={`p${i}`}
              label={pickups.length > 1 ? `Pickup ${i + 1}` : 'Pickup'}
              value={p}
              color="text-green-600"
            />
          ))}
          {drops.map((d, i) => (
            <Row
              key={`d${i}`}
              label={drops.length > 1 ? `Drop ${i + 1}` : 'Drop'}
              value={d}
              color="text-red-600"
            />
          ))}
          {pickups.length === 0 && drops.length === 0 && (
            <div className="text-sm text-muted-foreground text-center py-6">No locations recorded.</div>
          )}
        </div>

        {pickups.length > 0 && drops.length > 0 && (
          <div className="flex justify-end gap-2 pt-2 border-t">
            <Button
              variant="outline"
              size="sm"
              onClick={() => copy([...pickups, ...drops].join(' → '))}
            >
              <Copy className="h-4 w-4 mr-1" />
              Copy route
            </Button>
            <Button asChild size="sm">
              <a href={mapsUrl(pickups, drops)} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-1" />
                Open in Google Maps
              </a>
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default LocationMagnifier;
