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
  serialNumber: number;
}

export function BookingDetailsDialog({ booking, open, onOpenChange, onUpdate, mode, serialNumber }: BookingDetailsDialogProps) {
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
    cab_number: '',
    pickup_date: '',
    pickup_time: '',
    service_type: 'airport_transfer' as Database['public']['Enums']['service_type'],
    total_fare: 0,
    adults: 1,
    kids: 0,
    bags_23kg: 0,
    bags_15kg: 0,
  });
  const [sendEmail, setSendEmail] = useState(false);
  const [sendSMS, setSendSMS] = useState(false);
  const [sendInvoice, setSendInvoice] = useState(false);
  const [showGatewayFee, setShowGatewayFee] = useState(false);
  const [autoInvoiceTriggered, setAutoInvoiceTriggered] = useState(false);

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
        cab_number: (booking as any).cab_number || '',
        pickup_date: booking.pickup_date || '',
        pickup_time: booking.pickup_time || '',
        service_type: booking.service_type || 'airport_transfer',
        total_fare: booking.total_fare || 0,
        adults: booking.adults || 1,
        kids: booking.kids || 0,
        bags_23kg: booking.bags_23kg || 0,
        bags_15kg: booking.bags_15kg || 0,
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
      // Check if we should auto-send invoice (completed + paid + not already sent)
      const shouldAutoSendInvoice = 
        formData.status === 'completed' && 
        formData.payment_status === 'paid' && 
        !booking.invoice_sent &&
        !autoInvoiceTriggered;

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
          cab_number: formData.cab_number || null,
          pickup_date: formData.pickup_date,
          pickup_time: formData.pickup_time,
          service_type: formData.service_type,
          total_fare: formData.total_fare,
          adults: formData.adults,
          kids: formData.kids,
          bags_23kg: formData.bags_23kg,
          bags_15kg: formData.bags_15kg,
        } as any)
        .eq('id', booking.id);

      if (error) throw error;

      // Send notifications if requested
      if (sendEmail || sendSMS) {
        const { data: notifData, error: notifError } = await supabase.functions.invoke('send-booking-notification', {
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
        
        if (!notifError && notifData) {
          // Update notification timestamps
          await supabase
            .from('bookings')
            .update({
              email_sent_at: sendEmail ? new Date().toISOString() : booking.email_sent_at,
              sms_sent_at: sendSMS ? new Date().toISOString() : booking.sms_sent_at,
            })
            .eq('id', booking.id);
        }
      }

      // Send invoice if manually requested OR auto-send when completed + paid
      const shouldSendInvoice = sendInvoice || shouldAutoSendInvoice;
      
      if (shouldSendInvoice) {
        try {
          const { error: invoiceError } = await supabase.functions.invoke('send-invoice', {
            body: { bookingId: booking.id },
          });
          
          if (!invoiceError) {
            setAutoInvoiceTriggered(true);
            toast.success(shouldAutoSendInvoice 
              ? '🧾 Invoice auto-sent to customer (ride completed & paid)' 
              : 'Invoice sent successfully'
            );
          } else {
            console.error('Invoice error:', invoiceError);
            toast.error('Failed to send invoice');
          }
        } catch (invoiceErr) {
          console.error('Invoice send error:', invoiceErr);
          // Don't block the update if invoice fails
        }
      }

      toast.success('Booking updated successfully!', {
        description: sendEmail || sendSMS ? 'Customer has been notified of the changes.' : undefined,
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
    return location.name || location.address || 'N/A';
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Edit Booking' : 'Booking Details'}
          </DialogTitle>
          <DialogDescription className="space-y-1">
            <div>Serial No: <span className="font-semibold">#{String(serialNumber).padStart(2, '0')}</span></div>
            <div>Booking Reference: <span className="font-semibold">{booking?.booking_reference}</span></div>
            <div>Booked on: <span className="font-semibold">{new Date(booking?.created_at).toLocaleString()}</span></div>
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
                <Label htmlFor="pickup_date">Pickup Date</Label>
                {isEditing ? (
                  <Input
                    id="pickup_date"
                    type="date"
                    value={formData.pickup_date}
                    onChange={(e) => setFormData({ ...formData, pickup_date: e.target.value })}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.pickup_date}</p>
                )}
              </div>
              <div>
                <Label htmlFor="pickup_time">Pickup Time</Label>
                {isEditing ? (
                  <Input
                    id="pickup_time"
                    type="time"
                    value={formData.pickup_time}
                    onChange={(e) => setFormData({ ...formData, pickup_time: e.target.value })}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.pickup_time}</p>
                )}
              </div>
              <div>
                <Label htmlFor="service_type">Service Type</Label>
                {isEditing ? (
                  <Select
                    value={formData.service_type}
                    onValueChange={(value: Database['public']['Enums']['service_type']) => setFormData({ ...formData, service_type: value })}
                  >
                    <SelectTrigger id="service_type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="airport_transfer">Airport Transfer</SelectItem>
                      <SelectItem value="outstation_oneway">Outstation One Way</SelectItem>
                      <SelectItem value="outstation_roundtrip">Outstation Round Trip</SelectItem>
                      <SelectItem value="fullday">Full Day</SelectItem>
                      <SelectItem value="halfday">Half Day</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-sm text-muted-foreground mt-1 capitalize">
                    {formData.service_type?.replace(/_/g, ' ')}
                  </p>
                )}
              </div>
              <div>
                <Label>Distance</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {booking?.distance_km ? `${booking.distance_km} km` : 'N/A'}
                </p>
              </div>
              <div>
                <Label htmlFor="total_fare">Total Fare</Label>
                {isEditing ? (
                  <Input
                    id="total_fare"
                    type="number"
                    value={formData.total_fare}
                    onChange={(e) => setFormData({ ...formData, total_fare: parseFloat(e.target.value) })}
                  />
                ) : (
                  <p className="text-sm font-semibold text-muted-foreground mt-1">
                    ₹{formData.total_fare?.toLocaleString()}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Passenger & Baggage Details */}
          <div className="space-y-3 pt-2">
            <h3 className="font-semibold text-sm">Passenger & Baggage</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="adults">Adults</Label>
                {isEditing ? (
                  <Input
                    id="adults"
                    type="number"
                    min="1"
                    value={formData.adults}
                    onChange={(e) => setFormData({ ...formData, adults: parseInt(e.target.value) })}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.adults}</p>
                )}
              </div>
              <div>
                <Label htmlFor="kids">Kids</Label>
                {isEditing ? (
                  <Input
                    id="kids"
                    type="number"
                    min="0"
                    value={formData.kids}
                    onChange={(e) => setFormData({ ...formData, kids: parseInt(e.target.value) })}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.kids}</p>
                )}
              </div>
              <div>
                <Label htmlFor="bags_23kg">Bags 23kg</Label>
                {isEditing ? (
                  <Input
                    id="bags_23kg"
                    type="number"
                    min="0"
                    value={formData.bags_23kg}
                    onChange={(e) => setFormData({ ...formData, bags_23kg: parseInt(e.target.value) })}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.bags_23kg}</p>
                )}
              </div>
              <div>
                <Label htmlFor="bags_15kg">Bags 15kg</Label>
                {isEditing ? (
                  <Input
                    id="bags_15kg"
                    type="number"
                    min="0"
                    value={formData.bags_15kg}
                    onChange={(e) => setFormData({ ...formData, bags_15kg: parseInt(e.target.value) })}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.bags_15kg}</p>
                )}
              </div>
            </div>
          </div>

          {/* Vehicle & Driver Details */}
          <div className="space-y-3 pt-2">
            <h3 className="font-semibold text-sm">Vehicle & Driver Assignment</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="vehicle_id">Assigned Vehicle</Label>
                {isEditing ? (
                  <Select
                    value={formData.vehicle_id}
                    onValueChange={(value) => setFormData({ ...formData, vehicle_id: value })}
                  >
                    <SelectTrigger id="vehicle_id">
                      <SelectValue placeholder="Select vehicle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unassigned">No vehicle assigned</SelectItem>
                      {vehicles.map((vehicle) => (
                        <SelectItem key={vehicle.id} value={vehicle.id}>
                          {vehicle.name} ({vehicle.vehicle_type})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">
                    {formData.vehicle_id === 'unassigned' || !formData.vehicle_id 
                      ? 'Not assigned' 
                      : vehicles.find(v => v.id === formData.vehicle_id)?.name || 'N/A'}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="cab_number">Cab Number</Label>
                {isEditing ? (
                  <Input
                    id="cab_number"
                    value={formData.cab_number}
                    onChange={(e) => setFormData({ ...formData, cab_number: e.target.value })}
                    placeholder="e.g., TN 01 AB 1234"
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.cab_number || 'N/A'}</p>
                )}
              </div>
              <div>
                <Label htmlFor="driver_name">Driver Name</Label>
                {isEditing ? (
                  <Input
                    id="driver_name"
                    value={formData.driver_name}
                    onChange={(e) => setFormData({ ...formData, driver_name: e.target.value })}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.driver_name || 'Not assigned'}</p>
                )}
              </div>
              <div>
                <Label htmlFor="driver_phone">Driver Mobile</Label>
                {isEditing ? (
                  <Input
                    id="driver_phone"
                    value={formData.driver_phone}
                    onChange={(e) => setFormData({ ...formData, driver_phone: e.target.value })}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">{formData.driver_phone || 'N/A'}</p>
                )}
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

          {/* Special Notes */}
          <div className="space-y-3 pt-2">
            <h3 className="font-semibold text-sm">Special Notes</h3>
            {isEditing ? (
              <Textarea
                value={formData.special_notes}
                onChange={(e) => setFormData({ ...formData, special_notes: e.target.value })}
                placeholder="Any special instructions..."
                rows={3}
              />
            ) : (
              <p className="text-sm text-muted-foreground">{formData.special_notes || 'None'}</p>
            )}
          </div>

          {/* Communication History */}
          {!isEditing && (
            <div className="space-y-3 pt-2 border-t">
              <h3 className="font-semibold text-sm">Communication History</h3>
              <div className="grid grid-cols-1 gap-2 text-xs text-muted-foreground">
                {booking?.email_sent_at && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-3 w-3" />
                    <span>Email sent: {new Date(booking.email_sent_at).toLocaleString()}</span>
                  </div>
                )}
                {booking?.sms_sent_at && (
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-3 w-3" />
                    <span>SMS sent: {new Date(booking.sms_sent_at).toLocaleString()}</span>
                  </div>
                )}
                {booking?.invoice_sent_at && (
                  <div className="flex items-center gap-2">
                    <FileText className="h-3 w-3" />
                    <span>Invoice sent: {new Date(booking.invoice_sent_at).toLocaleString()}</span>
                  </div>
                )}
                {!booking?.email_sent_at && !booking?.sms_sent_at && !booking?.invoice_sent_at && (
                  <p className="text-muted-foreground">No communications sent yet</p>
                )}
              </div>
            </div>
          )}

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
                    disabled={booking?.invoice_sent}
                  />
                  <Label htmlFor="send_invoice" className="flex items-center gap-2 cursor-pointer">
                    <FileText className="h-4 w-4" />
                    Send Tax Invoice
                    {booking?.invoice_sent && <span className="text-xs text-muted-foreground">(Already sent)</span>}
                  </Label>
                </div>
                
                {/* Auto-invoice indicator */}
                {formData.status === 'completed' && formData.payment_status === 'paid' && !booking?.invoice_sent && !sendInvoice && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800 flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      <span>✨ Invoice will be <strong>auto-sent</strong> when you save (ride completed & payment received)</span>
                    </p>
                  </div>
                )}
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
