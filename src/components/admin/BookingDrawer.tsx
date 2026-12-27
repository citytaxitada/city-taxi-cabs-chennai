// Phase 2 · Booking detail slide-over.
// Heavy panes (Timeline, Audit, Map) are lazy so opening the drawer stays cheap.
import { lazy, Suspense } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Mail, Phone, Calendar, MapPin, User, IndianRupee, StickyNote, Clock, Shield, Map as MapIcon } from 'lucide-react';
import { format } from 'date-fns';

const BookingTimeline = lazy(() => import('./drawer/BookingTimeline'));
const BookingAudit = lazy(() => import('./drawer/BookingAudit'));
const BookingMiniMap = lazy(() => import('./drawer/BookingMiniMap'));

interface BookingDrawerProps {
  booking: any | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const getLocationName = (location: any): string => {
  if (!location) return 'N/A';
  if (typeof location === 'string') return location;
  if (Array.isArray(location) && location.length > 0) {
    return location.map((l: any) => l?.value || l?.address || l?.name).filter(Boolean).join(' → ') || 'N/A';
  }
  return location.value || location.name || location.address || 'N/A';
};

const money = (n: number | null | undefined) => `₹${Number(n ?? 0).toLocaleString('en-IN')}`;

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex justify-between gap-4 py-2 border-b border-border/40 last:border-0">
    <span className="text-xs text-muted-foreground">{label}</span>
    <span className="text-sm font-medium text-right">{value ?? '—'}</span>
  </div>
);

const LazyFallback = () => (
  <div className="flex justify-center py-8"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>
);

export function BookingDrawer({ booking, open, onOpenChange }: BookingDrawerProps) {
  if (!booking) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader className="mb-4">
          <SheetTitle className="flex items-center gap-2 flex-wrap">
            {booking.booking_reference}
            <Badge variant="outline" className="capitalize">{booking.status}</Badge>
            {booking.deleted_at && <Badge variant="destructive">Deleted</Badge>}
          </SheetTitle>
          <SheetDescription>
            Created {format(new Date(booking.created_at), 'dd MMM yyyy, HH:mm')}
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="customer" className="w-full">
          <TabsList className="grid grid-cols-4 sm:grid-cols-7 mb-4">
            <TabsTrigger value="customer" className="text-xs"><User className="h-3 w-3 sm:mr-1" /><span className="hidden sm:inline">Customer</span></TabsTrigger>
            <TabsTrigger value="trip" className="text-xs"><Calendar className="h-3 w-3 sm:mr-1" /><span className="hidden sm:inline">Trip</span></TabsTrigger>
            <TabsTrigger value="fare" className="text-xs"><IndianRupee className="h-3 w-3 sm:mr-1" /><span className="hidden sm:inline">Fare</span></TabsTrigger>
            <TabsTrigger value="notes" className="text-xs"><StickyNote className="h-3 w-3 sm:mr-1" /><span className="hidden sm:inline">Notes</span></TabsTrigger>
            <TabsTrigger value="map" className="text-xs"><MapIcon className="h-3 w-3 sm:mr-1" /><span className="hidden sm:inline">Map</span></TabsTrigger>
            <TabsTrigger value="timeline" className="text-xs"><Clock className="h-3 w-3 sm:mr-1" /><span className="hidden sm:inline">Timeline</span></TabsTrigger>
            <TabsTrigger value="audit" className="text-xs"><Shield className="h-3 w-3 sm:mr-1" /><span className="hidden sm:inline">Audit</span></TabsTrigger>
          </TabsList>

          <TabsContent value="customer">
            <Card><CardContent className="p-4">
              <Row label="Name" value={booking.customer_name} />
              <Row label="Phone" value={<a href={`tel:${booking.customer_phone}`} className="text-primary"><Phone className="inline h-3 w-3 mr-1" />{booking.customer_phone}</a>} />
              <Row label="Email" value={<a href={`mailto:${booking.customer_email}`} className="text-primary break-all"><Mail className="inline h-3 w-3 mr-1" />{booking.customer_email}</a>} />
              <Row label="Address" value={booking.customer_address} />
              <Row label="Passengers" value={`${booking.adults ?? 1} adult(s), ${booking.kids ?? 0} kid(s)`} />
              <Row label="Baggage" value={`${booking.bags_23kg ?? 0} × 23kg, ${booking.bags_15kg ?? 0} × 15kg`} />
            </CardContent></Card>
          </TabsContent>

          <TabsContent value="trip">
            <Card><CardContent className="p-4">
              <Row label="Service" value={<span className="capitalize">{String(booking.service_type).replace(/_/g, ' ')}</span>} />
              <Row label="Date" value={format(new Date(booking.pickup_date), 'EEE, dd MMM yyyy')} />
              <Row label="Time" value={String(booking.pickup_time).substring(0, 5)} />
              <Row label="Distance" value={booking.distance_km ? `${booking.distance_km} km` : '—'} />
              <div className="mt-3 space-y-2">
                <div className="text-xs font-semibold text-muted-foreground">Pickup</div>
                <div className="text-sm flex gap-2"><MapPin className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />{getLocationName(booking.pickup_locations)}</div>
                <div className="text-xs font-semibold text-muted-foreground mt-2">Drop</div>
                <div className="text-sm flex gap-2"><MapPin className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />{getLocationName(booking.dropoff_locations)}</div>
              </div>
            </CardContent></Card>
          </TabsContent>

          <TabsContent value="fare">
            <Card><CardContent className="p-4">
              <Row label="Base fare" value={money(booking.base_fare)} />
              <Row label="Night surcharge" value={money(booking.night_surcharge)} />
              <Row label="Extra baggage" value={money(booking.extra_baggage_charge)} />
              {Number(booking.child_seat_charge) > 0 && <Row label="Legacy charge" value={money(booking.child_seat_charge)} />}
              <Row label={<strong>Total</strong> as any} value={<strong>{money(booking.total_fare)}</strong>} />
              <div className="mt-3 pt-3 border-t">
                <Row label="Payment method" value={booking.payment_method} />
                <Row label="Payment status" value={<Badge variant="outline" className="capitalize">{booking.payment_status ?? 'pending'}</Badge>} />
              </div>
            </CardContent></Card>
          </TabsContent>

          <TabsContent value="notes">
            <Card><CardContent className="p-4 space-y-3 text-sm">
              <div>
                <div className="text-xs font-semibold text-muted-foreground mb-1">Customer notes</div>
                <div className="whitespace-pre-wrap">{booking.special_notes || '—'}</div>
              </div>
              {booking.cancellation_remarks && (
                <div>
                  <div className="text-xs font-semibold text-destructive mb-1">Cancellation reason</div>
                  <div className="whitespace-pre-wrap">{booking.cancellation_remarks}</div>
                </div>
              )}
              {booking.edit_remarks && (
                <div>
                  <div className="text-xs font-semibold text-muted-foreground mb-1">Last edit remarks</div>
                  <div className="whitespace-pre-wrap">{booking.edit_remarks}</div>
                </div>
              )}
            </CardContent></Card>
          </TabsContent>

          <TabsContent value="map">
            <Suspense fallback={<LazyFallback />}>
              <BookingMiniMap booking={booking} />
            </Suspense>
          </TabsContent>

          <TabsContent value="timeline">
            <Suspense fallback={<LazyFallback />}>
              <BookingTimeline booking={booking} />
            </Suspense>
          </TabsContent>

          <TabsContent value="audit">
            <Suspense fallback={<LazyFallback />}>
              <BookingAudit bookingId={booking.id} bookingRef={booking.booking_reference} />
            </Suspense>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}

export default BookingDrawer;
