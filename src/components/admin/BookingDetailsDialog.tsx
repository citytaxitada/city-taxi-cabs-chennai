import { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Loader2, Mail, MessageSquare, FileText, Plus, X, ArrowUp, ArrowDown, MapPin, Phone as PhoneIcon } from 'lucide-react';
import { Database } from '@/integrations/supabase/types';
import { LocationAutocomplete } from '@/components/LocationAutocomplete';
import { InterstateNoticeBanner } from '@/components/InterstateNoticeBanner';
import { isInterstateTrip } from '@/lib/pricing';

type BookingStatus = Database['public']['Enums']['booking_status'];
type ServiceType = Database['public']['Enums']['service_type'];

interface Vehicle { id: string; name: string; vehicle_type: string; }
interface FleetDriver { id: string; name: string; phone: string; vehicle_number: string | null; }

interface Stop {
  id: number;
  value: string;
  placeId?: string;
  coordinates?: { lat: number; lng: number };
}

interface Props {
  booking: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: () => void;
  mode: 'view' | 'edit';
  serialNumber: number;
}

const STATUS_OPTIONS: { value: BookingStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'assigned' as BookingStatus, label: 'Assigned' },
  { value: 'driver_accepted' as BookingStatus, label: 'Driver Accepted' },
  { value: 'driver_reached' as BookingStatus, label: 'Driver Reached' },
  { value: 'passenger_onboard' as BookingStatus, label: 'Passenger Onboard' },
  { value: 'trip_started' as BookingStatus, label: 'Trip Started' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'refunded' as BookingStatus, label: 'Refunded' },
  { value: 'no_show' as BookingStatus, label: 'No Show' },
];

const parseStops = (raw: any): Stop[] => {
  if (!raw) return [{ id: Date.now(), value: '' }];
  if (Array.isArray(raw)) {
    return raw.map((r, i) => ({
      id: r?.id ?? Date.now() + i,
      value: r?.value ?? r?.address ?? r?.name ?? '',
      placeId: r?.placeId,
      coordinates: r?.coordinates,
    }));
  }
  if (typeof raw === 'object') {
    return [{ id: Date.now(), value: raw.value ?? raw.address ?? raw.name ?? '' }];
  }
  if (typeof raw === 'string') return [{ id: Date.now(), value: raw }];
  return [{ id: Date.now(), value: '' }];
};

export function BookingDetailsDialog({ booking, open, onOpenChange, onUpdate, mode, serialNumber }: Props) {
  const [isEditing, setIsEditing] = useState(mode === 'edit');
  const [loading, setLoading] = useState(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [fleet, setFleet] = useState<FleetDriver[]>([]);
  const [pickups, setPickups] = useState<Stop[]>([{ id: Date.now(), value: '' }]);
  const [drops, setDrops] = useState<Stop[]>([{ id: Date.now() + 1, value: '' }]);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [notify, setNotify] = useState({ email: false, sms: false, whatsapp: false, invoice: false });

  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    customer_address: '',
    status: 'pending' as BookingStatus,
    vehicle_id: 'unassigned',
    special_notes: '',
    internal_notes: '',
    customer_notes: '',
    driver_notes: '',
    payment_method: 'cash',
    payment_status: 'pending',
    payment_transaction_id: '',
    payment_notes: '',
    driver_name: '',
    driver_phone: '',
    driver_vehicle_number: '',
    driver_eta: '',
    cab_number: '',
    pickup_date: '',
    pickup_time: '',
    service_type: 'airport_transfer' as ServiceType,
    adults: 1,
    kids: 0,
    bags_23kg: 0,
    bags_15kg: 0,
    distance_km: 0,
    base_fare: 0,
    night_surcharge: 0,
    extra_baggage_charge: 0,
    child_seat_charge: 0,
    waiting_charges: 0,
    driver_allowance: 0,
    parking_charges: 0,
    toll_charges: 0,
    discount_amount: 0,
    coupon_code: '',
    manual_adjustment: 0,
    tax_amount: 0,
    paid_amount: 0,
    refund_amount: 0,
    total_fare: 0,
  });

  useEffect(() => {
    if (!booking) return;
    const b: any = booking;
    setPickups(parseStops(b.pickup_locations));
    setDrops(parseStops(b.dropoff_locations));
    setForm({
      customer_name: b.customer_name || '',
      customer_email: b.customer_email || '',
      customer_phone: b.customer_phone || '',
      customer_address: b.customer_address || '',
      status: b.status || 'pending',
      vehicle_id: b.vehicle_id || 'unassigned',
      special_notes: b.special_notes || '',
      internal_notes: b.internal_notes || '',
      customer_notes: b.customer_notes || '',
      driver_notes: b.driver_notes || '',
      payment_method: b.payment_method || 'cash',
      payment_status: b.payment_status || 'pending',
      payment_transaction_id: b.payment_transaction_id || '',
      payment_notes: b.payment_notes || '',
      driver_name: b.driver_name || '',
      driver_phone: b.driver_phone || '',
      driver_vehicle_number: b.driver_vehicle_number || '',
      driver_eta: b.driver_eta || '',
      cab_number: b.cab_number || '',
      pickup_date: b.pickup_date || '',
      pickup_time: b.pickup_time || '',
      service_type: b.service_type || 'airport_transfer',
      adults: b.adults || 1,
      kids: b.kids || 0,
      bags_23kg: b.bags_23kg || 0,
      bags_15kg: b.bags_15kg || 0,
      distance_km: Number(b.distance_km) || 0,
      base_fare: Number(b.base_fare) || 0,
      night_surcharge: Number(b.night_surcharge) || 0,
      extra_baggage_charge: Number(b.extra_baggage_charge) || 0,
      child_seat_charge: Number(b.child_seat_charge) || 0,
      waiting_charges: Number(b.waiting_charges) || 0,
      driver_allowance: Number(b.driver_allowance) || 0,
      parking_charges: Number(b.parking_charges) || 0,
      toll_charges: Number(b.toll_charges) || 0,
      discount_amount: Number(b.discount_amount) || 0,
      coupon_code: b.coupon_code || '',
      manual_adjustment: Number(b.manual_adjustment) || 0,
      tax_amount: Number(b.tax_amount) || 0,
      paid_amount: Number(b.paid_amount) || 0,
      refund_amount: Number(b.refund_amount) || 0,
      total_fare: Number(b.total_fare) || 0,
    });
  }, [booking]);

  useEffect(() => {
    (async () => {
      const [{ data: v }, { data: f }] = await Promise.all([
        supabase.from('vehicles').select('id, name, vehicle_type').order('name'),
        supabase.from('driver_fleet' as any).select('id, name, phone, vehicle_number').eq('active', true).order('last_used_at', { ascending: false }),
      ]);
      setVehicles((v as Vehicle[]) || []);
      setFleet((f as unknown as FleetDriver[]) || []);
    })();
  }, [open]);

  const balance = form.total_fare - form.paid_amount;

  const updateStop = (list: Stop[], setList: (s: Stop[]) => void, id: number, patch: Partial<Stop>) => {
    setList(list.map(s => s.id === id ? { ...s, ...patch } : s));
  };
  const addStop = (list: Stop[], setList: (s: Stop[]) => void) => setList([...list, { id: Date.now() + Math.random(), value: '' }]);
  const removeStop = (list: Stop[], setList: (s: Stop[]) => void, id: number) => setList(list.length > 1 ? list.filter(s => s.id !== id) : list);
  const moveStop = (list: Stop[], setList: (s: Stop[]) => void, idx: number, dir: -1 | 1) => {
    const j = idx + dir;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[idx], next[j]] = [next[j], next[idx]];
    setList(next);
  };

  const applyFleetDriver = (driverId: string) => {
    if (driverId === 'new') return;
    const d = fleet.find(x => x.id === driverId);
    if (d) setForm(f => ({ ...f, driver_name: d.name, driver_phone: d.phone, driver_vehicle_number: d.vehicle_number || f.driver_vehicle_number }));
  };

  const persistDriverToFleet = async () => {
    if (!form.driver_name.trim() || !form.driver_phone.trim()) return;
    await supabase.from('driver_fleet' as any).upsert({
      name: form.driver_name.trim(),
      phone: form.driver_phone.trim(),
      vehicle_number: form.driver_vehicle_number || null,
      last_used_at: new Date().toISOString(),
      active: true,
    }, { onConflict: 'phone' });
  };

  const commitSave = useCallback(async () => {
    setLoading(true);
    try {
      const cleanPickups = pickups.filter(s => s.value.trim()).map(s => ({ id: s.id, value: s.value, placeId: s.placeId, coordinates: s.coordinates }));
      const cleanDrops = drops.filter(s => s.value.trim()).map(s => ({ id: s.id, value: s.value, placeId: s.placeId, coordinates: s.coordinates }));

      const update: any = {
        ...form,
        vehicle_id: form.vehicle_id === 'unassigned' ? null : form.vehicle_id,
        pickup_locations: cleanPickups.length ? cleanPickups : [{ id: 1, value: '' }],
        dropoff_locations: cleanDrops.length ? cleanDrops : [{ id: 1, value: '' }],
      };

      const { error } = await supabase.from('bookings').update(update).eq('id', booking.id);
      if (error) throw error;

      await persistDriverToFleet();

      // Fire selected notifications
      const promises: Promise<any>[] = [];
      if (notify.email || notify.sms) {
        promises.push(supabase.functions.invoke('send-booking-notification', {
          body: { booking: { ...booking, ...update, id: booking.id }, notificationType: 'update', sendEmail: notify.email, sendSMS: notify.sms },
        }));
      }
      if (notify.whatsapp) {
        promises.push(supabase.functions.invoke('send-whatsapp-message', {
          body: { bookingId: booking.id, type: 'booking_updated' },
        }).catch(() => null));
      }
      if (notify.invoice) {
        promises.push(supabase.functions.invoke('send-invoice', { body: { bookingId: booking.id } }));
      }
      const results = await Promise.allSettled(promises);
      const failed = results.filter(r => r.status === 'rejected').length;

      toast.success('Booking updated', {
        description: promises.length ? `${promises.length - failed} of ${promises.length} notifications sent` : undefined,
      });
      setNotifyOpen(false);
      onUpdate();
      onOpenChange(false);
    } catch (e: any) {
      console.error(e);
      toast.error('Failed to update booking', { description: e?.message });
    } finally {
      setLoading(false);
    }
  }, [booking, form, pickups, drops, notify, onOpenChange, onUpdate]);

  const openNotifyDialog = () => {
    // Defaults off: admin must opt-in to notifications each save to avoid accidental customer emails
    setNotify({
      email: false,
      sms: false,
      whatsapp: false,
      invoice: false,
    });
    setNotifyOpen(true);
  };

  const readOnly = !isEditing;

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[92vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Booking' : 'Booking Details'}</DialogTitle>
            <DialogDescription className="space-y-1">
              <div>Serial No: <span className="font-semibold">#{String(serialNumber).padStart(2, '0')}</span></div>
              <div>Booking Reference: <span className="font-semibold">{booking?.booking_reference}</span></div>
              <div>Booked on: <span className="font-semibold">{booking?.created_at && new Date(booking.created_at).toLocaleString()}</span></div>
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-3">
            {/* Customer */}
            <section className="space-y-3">
              <h3 className="font-semibold text-sm">Customer</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><Label>Name</Label><Input value={form.customer_name} disabled={readOnly} onChange={e => setForm({ ...form, customer_name: e.target.value })} /></div>
                <div><Label>Email</Label><Input type="email" value={form.customer_email} disabled={readOnly} onChange={e => setForm({ ...form, customer_email: e.target.value })} /></div>
                <div><Label>Phone</Label><Input value={form.customer_phone} disabled={readOnly} onChange={e => setForm({ ...form, customer_phone: e.target.value })} /></div>
                <div><Label>Status</Label>
                  <Select value={form.status} onValueChange={(v: BookingStatus) => setForm({ ...form, status: v })} disabled={readOnly}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{STATUS_OPTIONS.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2"><Label>Address</Label><Input value={form.customer_address} disabled={readOnly} onChange={e => setForm({ ...form, customer_address: e.target.value })} /></div>
              </div>
            </section>

            {/* Service & schedule */}
            <section className="space-y-3">
              <h3 className="font-semibold text-sm">Service & Schedule</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div><Label>Service Type</Label>
                  <Select value={form.service_type} onValueChange={(v: ServiceType) => setForm({ ...form, service_type: v })} disabled={readOnly}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="airport_transfer">Airport Transfer</SelectItem>
                      <SelectItem value="outstation_oneway">One Way</SelectItem>
                      <SelectItem value="outstation_roundtrip">Round Trip</SelectItem>
                      <SelectItem value="fullday">Local Full Day</SelectItem>
                      <SelectItem value="halfday">Local Half Day</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Pickup Date</Label><Input type="date" value={form.pickup_date} disabled={readOnly} onChange={e => setForm({ ...form, pickup_date: e.target.value })} min={new Date().toISOString().slice(0, 10)} /></div>
                <div><Label>Pickup Time</Label><Input type="time" value={form.pickup_time} disabled={readOnly} onChange={e => setForm({ ...form, pickup_time: e.target.value })} /></div>
              </div>
            </section>

            {/* Dynamic pickup/drop */}
            <section className="space-y-3">
              <h3 className="font-semibold text-sm flex items-center gap-2"><MapPin className="h-4 w-4" />Pickup Locations</h3>
              <div className="space-y-2">
                {pickups.map((s, i) => (
                  <div key={s.id} className="flex gap-1 items-start">
                    <div className="flex-1">
                      {isEditing ? (
                        <LocationAutocomplete
                          value={s.value}
                          onChange={(value, placeId, coordinates) => updateStop(pickups, setPickups, s.id, { value, placeId, coordinates })}
                          placeholder={`Pickup ${i + 1}`}
                        />
                      ) : (
                        <div className="text-sm py-2 px-3 rounded-md bg-muted">{s.value || '—'}</div>
                      )}
                    </div>
                    {isEditing && (
                      <>
                        <Button size="icon" variant="ghost" onClick={() => moveStop(pickups, setPickups, i, -1)} disabled={i === 0}><ArrowUp className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => moveStop(pickups, setPickups, i, 1)} disabled={i === pickups.length - 1}><ArrowDown className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => removeStop(pickups, setPickups, s.id)} disabled={pickups.length === 1}><X className="h-4 w-4" /></Button>
                      </>
                    )}
                  </div>
                ))}
                {isEditing && <Button size="sm" variant="outline" onClick={() => addStop(pickups, setPickups)}><Plus className="h-4 w-4 mr-1" />Add pickup</Button>}
              </div>

              <h3 className="font-semibold text-sm flex items-center gap-2 pt-2"><MapPin className="h-4 w-4" />Drop Locations</h3>
              <div className="space-y-2">
                {drops.map((s, i) => (
                  <div key={s.id} className="flex gap-1 items-start">
                    <div className="flex-1">
                      {isEditing ? (
                        <LocationAutocomplete
                          value={s.value}
                          onChange={(value, placeId, coordinates) => updateStop(drops, setDrops, s.id, { value, placeId, coordinates })}
                          placeholder={`Drop ${i + 1}`}
                        />
                      ) : (
                        <div className="text-sm py-2 px-3 rounded-md bg-muted">{s.value || '—'}</div>
                      )}
                    </div>
                    {isEditing && (
                      <>
                        <Button size="icon" variant="ghost" onClick={() => moveStop(drops, setDrops, i, -1)} disabled={i === 0}><ArrowUp className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => moveStop(drops, setDrops, i, 1)} disabled={i === drops.length - 1}><ArrowDown className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => removeStop(drops, setDrops, s.id)} disabled={drops.length === 1}><X className="h-4 w-4" /></Button>
                      </>
                    )}
                  </div>
                ))}
                {isEditing && <Button size="sm" variant="outline" onClick={() => addStop(drops, setDrops)}><Plus className="h-4 w-4 mr-1" />Add stop</Button>}
              </div>
              {isInterstateTrip(pickups[0]?.value, drops[drops.length - 1]?.value) && (
                <InterstateNoticeBanner className="mt-3" />
              )}
            </section>

            {/* Passengers */}
            <section className="space-y-3">
              <h3 className="font-semibold text-sm">Passengers & Baggage</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div><Label>Adults</Label><Input type="number" min={1} value={form.adults} disabled={readOnly} onChange={e => setForm({ ...form, adults: parseInt(e.target.value) || 1 })} /></div>
                <div><Label>Kids</Label><Input type="number" min={0} value={form.kids} disabled={readOnly} onChange={e => setForm({ ...form, kids: parseInt(e.target.value) || 0 })} /></div>
                <div><Label>Bags 23kg</Label><Input type="number" min={0} value={form.bags_23kg} disabled={readOnly} onChange={e => setForm({ ...form, bags_23kg: parseInt(e.target.value) || 0 })} /></div>
                <div><Label>Bags 15kg</Label><Input type="number" min={0} value={form.bags_15kg} disabled={readOnly} onChange={e => setForm({ ...form, bags_15kg: parseInt(e.target.value) || 0 })} /></div>
                <div><Label>Distance (km)</Label><Input type="number" step="0.1" value={form.distance_km} disabled={readOnly} onChange={e => setForm({ ...form, distance_km: parseFloat(e.target.value) || 0 })} /></div>
              </div>
            </section>

            {/* Vehicle & Driver */}
            <section className="space-y-3">
              <h3 className="font-semibold text-sm">Vehicle & Driver</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><Label>Vehicle</Label>
                  <Select value={form.vehicle_id} onValueChange={v => setForm({ ...form, vehicle_id: v })} disabled={readOnly}>
                    <SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unassigned">Not assigned</SelectItem>
                      {vehicles.map(v => <SelectItem key={v.id} value={v.id}>{v.name} ({v.vehicle_type})</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Cab Number</Label><Input value={form.cab_number} disabled={readOnly} placeholder="TN 01 AB 1234" onChange={e => setForm({ ...form, cab_number: e.target.value })} /></div>
                <div className="md:col-span-2">
                  <Label>Assign from Fleet</Label>
                  <Select value="" onValueChange={applyFleetDriver} disabled={readOnly || fleet.length === 0}>
                    <SelectTrigger><SelectValue placeholder={fleet.length ? 'Pick a saved driver' : 'No saved drivers yet — add below'} /></SelectTrigger>
                    <SelectContent>
                      {fleet.map(d => (
                        <SelectItem key={d.id} value={d.id}>
                          {d.name} · {d.phone}{d.vehicle_number ? ` · ${d.vehicle_number}` : ''}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Driver Name</Label><Input value={form.driver_name} disabled={readOnly} onChange={e => setForm({ ...form, driver_name: e.target.value })} /></div>
                <div><Label>Driver Phone</Label><Input value={form.driver_phone} disabled={readOnly} onChange={e => setForm({ ...form, driver_phone: e.target.value })} /></div>
                <div><Label>Driver Vehicle No.</Label><Input value={form.driver_vehicle_number} disabled={readOnly} onChange={e => setForm({ ...form, driver_vehicle_number: e.target.value })} /></div>
                <div><Label>ETA</Label><Input value={form.driver_eta} disabled={readOnly} placeholder="e.g. 15 min" onChange={e => setForm({ ...form, driver_eta: e.target.value })} /></div>
              </div>
              {form.driver_phone && (
                <p className="text-xs text-muted-foreground flex items-center gap-1"><PhoneIcon className="h-3 w-3" />Driver will be saved to fleet on save.</p>
              )}
            </section>

            {/* Fare */}
            <section className="space-y-3">
              <h3 className="font-semibold text-sm">Fare Breakdown</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  ['base_fare', 'Base Fare'],
                  ['night_surcharge', 'Night Charges'],
                  ['extra_baggage_charge', 'Extra Baggage'],
                  ['child_seat_charge', 'Child Seat'],
                  ['waiting_charges', 'Waiting'],
                  ['driver_allowance', 'Driver Allowance'],
                  ['parking_charges', 'Parking'],
                  ['toll_charges', 'Toll'],
                  ['discount_amount', 'Discount'],
                  ['manual_adjustment', 'Manual Adj.'],
                  ['tax_amount', 'Tax'],
                  ['paid_amount', 'Paid'],
                  ['refund_amount', 'Refund'],
                ].map(([key, label]) => (
                  <div key={key}>
                    <Label className="text-xs">{label}</Label>
                    <Input type="number" step="0.01" disabled={readOnly} value={(form as any)[key]} onChange={e => setForm({ ...form, [key]: parseFloat(e.target.value) || 0 } as any)} />
                  </div>
                ))}
                <div>
                  <Label className="text-xs">Coupon</Label>
                  <Input disabled={readOnly} value={form.coupon_code} onChange={e => setForm({ ...form, coupon_code: e.target.value })} />
                </div>
                <div>
                  <Label className="text-xs font-semibold">Total Fare</Label>
                  <Input type="number" disabled={readOnly} value={form.total_fare} className="font-bold" onChange={e => setForm({ ...form, total_fare: parseFloat(e.target.value) || 0 })} />
                </div>
                <div>
                  <Label className="text-xs">Outstanding</Label>
                  <Input readOnly value={balance.toFixed(2)} className={balance > 0 ? 'text-orange-600 font-semibold' : ''} />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="space-y-3">
              <h3 className="font-semibold text-sm">Payment</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div><Label>Method</Label>
                  <Select value={form.payment_method} onValueChange={v => setForm({ ...form, payment_method: v })} disabled={readOnly}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="upi">UPI</SelectItem>
                      <SelectItem value="card">Card</SelectItem>
                      <SelectItem value="online">Online</SelectItem>
                      <SelectItem value="corporate">Corporate</SelectItem>
                      <SelectItem value="credit">Credit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Status</Label>
                  <Select value={form.payment_status} onValueChange={v => setForm({ ...form, payment_status: v })} disabled={readOnly}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="partial">Partial</SelectItem>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="refunded">Refunded</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Transaction ID</Label><Input value={form.payment_transaction_id} disabled={readOnly} onChange={e => setForm({ ...form, payment_transaction_id: e.target.value })} /></div>
                <div className="md:col-span-3"><Label>Payment Notes</Label><Textarea rows={2} value={form.payment_notes} disabled={readOnly} onChange={e => setForm({ ...form, payment_notes: e.target.value })} /></div>
              </div>
            </section>

            {/* Notes tabs */}
            <section className="space-y-3">
              <h3 className="font-semibold text-sm">Notes</h3>
              <Tabs defaultValue="customer">
                <TabsList>
                  <TabsTrigger value="customer">Customer</TabsTrigger>
                  <TabsTrigger value="internal">Internal</TabsTrigger>
                  <TabsTrigger value="driver">Driver</TabsTrigger>
                  <TabsTrigger value="special">Special</TabsTrigger>
                </TabsList>
                <TabsContent value="customer"><Textarea rows={3} disabled={readOnly} value={form.customer_notes} onChange={e => setForm({ ...form, customer_notes: e.target.value })} placeholder="Notes visible to customer" /></TabsContent>
                <TabsContent value="internal"><Textarea rows={3} disabled={readOnly} value={form.internal_notes} onChange={e => setForm({ ...form, internal_notes: e.target.value })} placeholder="Internal admin notes" /></TabsContent>
                <TabsContent value="driver"><Textarea rows={3} disabled={readOnly} value={form.driver_notes} onChange={e => setForm({ ...form, driver_notes: e.target.value })} placeholder="Instructions for the driver" /></TabsContent>
                <TabsContent value="special"><Textarea rows={3} disabled={readOnly} value={form.special_notes} onChange={e => setForm({ ...form, special_notes: e.target.value })} placeholder="Special requests" /></TabsContent>
              </Tabs>
            </section>

            {/* Communication history when viewing */}
            {readOnly && (booking?.email_sent_at || booking?.sms_sent_at || booking?.invoice_sent_at) && (
              <section className="space-y-2 border-t pt-3">
                <h3 className="font-semibold text-sm">Communication History</h3>
                <div className="text-xs text-muted-foreground space-y-1">
                  {booking?.email_sent_at && <div className="flex items-center gap-2"><Mail className="h-3 w-3" />Email: {new Date(booking.email_sent_at).toLocaleString()}</div>}
                  {booking?.sms_sent_at && <div className="flex items-center gap-2"><MessageSquare className="h-3 w-3" />SMS: {new Date(booking.sms_sent_at).toLocaleString()}</div>}
                  {booking?.invoice_sent_at && <div className="flex items-center gap-2"><FileText className="h-3 w-3" />Invoice: {new Date(booking.invoice_sent_at).toLocaleString()}</div>}
                </div>
              </section>
            )}
          </div>

          <DialogFooter>
            {readOnly ? (
              <>
                <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
                <Button onClick={() => setIsEditing(true)}>Edit Booking</Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button onClick={openNotifyDialog} disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save Changes
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Save → Notification dialog */}
      <Dialog open={notifyOpen} onOpenChange={setNotifyOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Save & Notify</DialogTitle>
            <DialogDescription>Choose which channels to send the updated booking to the customer.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            {[
              { k: 'email', label: 'Send Updated Booking Email', icon: Mail },
              { k: 'invoice', label: 'Send Updated Invoice', icon: FileText, disabled: booking?.invoice_sent && !notify.invoice },
              { k: 'sms', label: 'Send SMS', icon: MessageSquare },
              { k: 'whatsapp', label: 'Send WhatsApp', icon: MessageSquare },
            ].map(({ k, label, icon: Icon, disabled }) => (
              <label key={k} className="flex items-center gap-3 cursor-pointer">
                <Checkbox checked={(notify as any)[k]} onCheckedChange={(v) => setNotify(n => ({ ...n, [k]: !!v }))} disabled={disabled as boolean | undefined} />
                <Icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{label}</span>
              </label>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNotifyOpen(false)} disabled={loading}>Back</Button>
            <Button onClick={commitSave} disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save & Send
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
