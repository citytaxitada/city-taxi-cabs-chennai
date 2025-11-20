import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Loader2, Mail, MessageSquare, FileText } from 'lucide-react';
import { Database } from '@/integrations/supabase/types';
import { LocationAutocomplete } from '@/components/LocationAutocomplete';

type BookingStatus = Database['public']['Enums']['booking_status'];

interface Vehicle {
  id: string;
  name: string;
  vehicle_type: string;
}

interface BookingDetailsDialogProps {
  booking: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: () => void;
  mode: 'view' | 'edit';
}

export function BookingDetailsDialog({ booking, open, onOpenChange, onUpdate, mode }: BookingDetailsDialogProps) {
  const [isEditing, setIsEditing] = useState(mode === 'edit');
  const [loading, setLoading] = useState(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    status: 'pending' as BookingStatus,
    vehicle_id: '',
    special_notes: '',
    pickup_location: '',
    dropoff_location: '',
    payment_method: 'cash',
    payment_status: 'pending',
    driver_name: '',
    driver_phone: '',
  });
  const [sendEmail, setSendEmail] = useState(false);
  const [sendSMS, setSendSMS] = useState(false);
  const [sendInvoice, setSendInvoice] = useState(false);
  const [showGatewayFee, setShowGatewayFee] = useState(false);

  useEffect(() => {
    if (booking) {
      const pickupLoc = getLocationName(booking.pickup_locations);
      const dropoffLoc = getLocationName(booking.dropoff_locations);
      const paymentMethod = booking.payment_method || 'cash';
      
      setFormData({
        customer_name: booking.customer_name || '',
        customer_email: booking.customer_email || '',
        customer_phone: booking.customer_phone || '',
        status: booking.status || 'pending',
        vehicle_id: booking.vehicle_id || 'unassigned',
        special_notes: booking.special_notes || '',
        pickup_location: pickupLoc,
        dropoff_location: dropoffLoc,
        payment_method: paymentMethod,
        payment_status: booking.payment_status || 'pending',
        driver_name: booking.driver_name || '',
        driver_phone: booking.driver_phone || '',
      });
      setShowGatewayFee(paymentMethod === 'card');
    }
    fetchVehicles();
  }, [booking]);

  const fetchVehicles = async () => {
    try {
      const { data, error } = await supabase
        .from('vehicles')
        .select('id, name, vehicle_type')
        .order('name');

      if (error) throw error;
      setVehicles(data || []);
    } catch (error) {
      console.error('Error fetching vehicles:', error);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('bookings')
        .update({
          customer_name: formData.customer_name,
          customer_email: formData.customer_email,
          customer_phone: formData.customer_phone,
          status: formData.status,
          vehicle_id: formData.vehicle_id === 'unassigned' ? null : formData.vehicle_id,
          special_notes: formData.special_notes,
          pickup_locations: { name: formData.pickup_location },
          dropoff_locations: { name: formData.dropoff_location },
          payment_method: formData.payment_method,
          payment_status: formData.payment_status,
          driver_name: formData.driver_name,
          driver_phone: formData.driver_phone,
        })
        .eq('id', booking.id);

      if (error) throw error;

      // Send notifications if requested
      if (sendEmail || sendSMS) {
        await supabase.functions.invoke('send-booking-notification', {
          body: {
            booking: {
              ...booking,
              ...formData,
              id: booking.id,
            },
            notificationType: 'update',
            sendEmail,
            sendSMS,
          },
        });
      }

      // Send invoice if requested
      if (sendInvoice) {
        await supabase.functions.invoke('send-invoice', {
          body: { bookingId: booking.id },
        });
        toast.success('Invoice sent successfully');
      }

      toast.success('Booking updated successfully!', {
        description: 'Customer has been notified of the changes.',
      });
      onUpdate();
      onOpenChange(false);
    } catch (error) {
      console.error('Error updating booking:', error);
      toast.error('Failed to update booking');
    } finally {
      setLoading(false);
    }
  };

  const getLocationName = (location: any) => {
    if (!location) return 'N/A';
    if (typeof location === 'string') return location;
    return location.name || location.address || 'Unknown location';
  };

  const pickupLocation = getLocationName(booking?.pickup_locations);
  const dropoffLocation = getLocationName(booking?.dropoff_locations);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Edit Booking' : 'Booking Details'}
          </DialogTitle>
          <DialogDescription>
            Booking Reference: <span className="font-semibold">{booking?.booking_reference}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Customer Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="customer_name">Customer Name</Label>
              <Input
                id="customer_name"
                value={formData.customer_name}
                onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                disabled={!isEditing}
              />
            </div>
            <div>
              <Label htmlFor="customer_email">Email</Label>
              <Input
                id="customer_email"
                type="email"
                value={formData.customer_email}
                onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
                disabled={!isEditing}
              />
            </div>
            <div>
              <Label htmlFor="customer_phone">Phone</Label>
              <Input
                id="customer_phone"
                value={formData.customer_phone}
                onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
                disabled={!isEditing}
              />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: BookingStatus) => setFormData({ ...formData, status: value })}
                disabled={!isEditing}
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Trip Details */}
          <div className="space-y-3 pt-2">
            <h3 className="font-semibold text-sm">Trip Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Pickup Location</Label>
                {isEditing ? (
                  <LocationAutocomplete
                    value={formData.pickup_location}
                    onChange={(value) => setFormData({ ...formData, pickup_location: value })}
                    placeholder="Enter pickup location"
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.pickup_location}</p>
                )}
              </div>
              <div>
                <Label>Drop-off Location</Label>
                {isEditing ? (
                  <LocationAutocomplete
                    value={formData.dropoff_location}
                    onChange={(value) => setFormData({ ...formData, dropoff_location: value })}
                    placeholder="Enter drop-off location"
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.dropoff_location}</p>
                )}
              </div>
              <div>
                <Label>Pickup Date & Time</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {booking?.pickup_date} at {booking?.pickup_time}
                </p>
              </div>
              <div>
                <Label>Service Type</Label>
                <p className="text-sm text-muted-foreground mt-1 capitalize">
                  {booking?.service_type?.replace(/_/g, ' ')}
                </p>
              </div>
              <div>
                <Label>Distance</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {booking?.distance_km ? `${booking.distance_km} km` : 'N/A'}
                </p>
              </div>
              <div>
                <Label>Total Fare</Label>
                <p className="text-sm font-semibold text-muted-foreground mt-1">
                  ₹{booking?.total_fare?.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Payment Details */}
          <div className="space-y-3 pt-2">
            <h3 className="font-semibold text-sm">Payment Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="payment_method">Payment Method</Label>
                <Select
                  value={formData.payment_method}
                  onValueChange={(value) => {
                    setFormData({ ...formData, payment_method: value });
                    setShowGatewayFee(value === 'card');
                  }}
                  disabled={!isEditing}
                >
                  <SelectTrigger id="payment_method">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="card">Card</SelectItem>
                    <SelectItem value="upi">UPI</SelectItem>
                  </SelectContent>
                </Select>
                {showGatewayFee && (
                  <p className="text-xs text-orange-600 mt-1">
                    ⚠️ 3.5% additional charges for payment gateway
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="payment_status">Payment Status</Label>
                <Select
                  value={formData.payment_status}
                  onValueChange={(value) => setFormData({ ...formData, payment_status: value })}
                  disabled={!isEditing}
                >
                  <SelectTrigger id="payment_status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Trip Details (continued) */}
          <div className="space-y-3 pt-2">
            <h3 className="font-semibold text-sm">Trip Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Pickup Location</Label>
                <p className="text-sm text-muted-foreground mt-1">{pickupLocation}</p>
              </div>
              <div>
                <Label>Drop-off Location</Label>
                <p className="text-sm text-muted-foreground mt-1">{dropoffLocation}</p>
              </div>
              <div>
                <Label>Pickup Date & Time</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {booking?.pickup_date} at {booking?.pickup_time}
                </p>
              </div>
              <div>
                <Label>Service Type</Label>
                <p className="text-sm text-muted-foreground mt-1 capitalize">
                  {booking?.service_type?.replace(/_/g, ' ')}
                </p>
              </div>
              <div>
                <Label>Distance</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {booking?.distance_km ? `${booking.distance_km} km` : 'N/A'}
                </p>
              </div>
              <div>
                <Label>Total Fare</Label>
                <p className="text-sm font-semibold text-muted-foreground mt-1">
                  ₹{booking?.total_fare?.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Notification Options */}
          {isEditing && (
            <div className="space-y-3 pt-2 border-t">
              <h3 className="font-semibold text-sm">Notify Customer</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="send_email"
                    checked={sendEmail}
                    onCheckedChange={(checked) => setSendEmail(checked as boolean)}
                  />
                  <Label htmlFor="send_email" className="flex items-center gap-2 cursor-pointer">
                    <Mail className="h-4 w-4" />
                    Send Email Notification
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="send_sms"
                    checked={sendSMS}
                    onCheckedChange={(checked) => setSendSMS(checked as boolean)}
                  />
                  <Label htmlFor="send_sms" className="flex items-center gap-2 cursor-pointer">
                    <MessageSquare className="h-4 w-4" />
                    Send SMS Notification
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="send_invoice"
                    checked={sendInvoice}
                    onCheckedChange={(checked) => setSendInvoice(checked as boolean)}
                  />
                  <Label htmlFor="send_invoice" className="flex items-center gap-2 cursor-pointer">
                    <FileText className="h-4 w-4" />
                    Send Tax Invoice
                  </Label>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          {!isEditing ? (
            <>
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Close
              </Button>
              <Button onClick={() => setIsEditing(true)}>
                Edit Booking
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => {
                setIsEditing(false);
                onOpenChange(false);
              }}>
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
