import { csvCell } from '@/lib/csv';
// Phase 3 · Floating bulk actions bar for selected bookings.
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { Database } from '@/integrations/supabase/types';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { X, Download, Trash2, Ban, CheckCircle2, Mail, Loader2 } from 'lucide-react';
import { format } from 'date-fns';

type BookingStatus = Database['public']['Enums']['booking_status'];

interface Booking {
  id: string;
  booking_reference: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  pickup_date: string;
  pickup_time: string;
  service_type: string;
  status: BookingStatus;
  total_fare: number;
  distance_km: number | null;
}

interface Props {
  selected: Booking[];
  onClear: () => void;
  onDone: () => void;
}

export function BulkActionsBar({ selected, onClear, onDone }: Props) {
  const [busy, setBusy] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<'cancel' | 'archive' | null>(null);

  if (selected.length === 0) return null;
  const ids = selected.map((b) => b.id);

  const bulkStatus = async (status: BookingStatus, label: string) => {
    setBusy(label);
    const { error } = await supabase.from('bookings').update({ status }).in('id', ids);
    setBusy(null);
    if (error) return toast.error(`Failed: ${error.message}`);
    toast.success(`${selected.length} booking(s) marked ${status}`);
    onClear();
    onDone();
  };

  const bulkArchive = async () => {
    setBusy('archive');
    const { error } = await supabase
      .from('bookings')
      .update({ deleted_at: new Date().toISOString() })
      .in('id', ids);
    setBusy(null);
    setConfirm(null);
    if (error) return toast.error(`Failed: ${error.message}`);
    toast.success(`${selected.length} booking(s) archived`);
    onClear();
    onDone();
  };

  const bulkEmail = async () => {
    setBusy('email');
    let ok = 0;
    let fail = 0;
    for (const b of selected) {
      const { error } = await supabase.functions.invoke('send-booking-notification', {
        body: { bookingId: b.id, source: 'bulk_admin' },
      });
      if (error) fail++;
      else ok++;
    }
    setBusy(null);
    toast[fail ? 'warning' : 'success'](`Emails sent: ${ok} ok, ${fail} failed`);
  };

  const exportSelected = () => {
    const headers = ['Ref', 'Name', 'Email', 'Phone', 'Date', 'Time', 'Service', 'Km', 'Fare', 'Status'];
    const rows = selected.map((b) => [
      b.booking_reference,
      b.customer_name,
      b.customer_email,
      b.customer_phone,
      format(new Date(b.pickup_date), 'dd/MM/yyyy'),
      b.pickup_time.substring(0, 5),
      b.service_type,
      b.distance_km ?? '-',
      b.total_fare,
      b.status,
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => csvCell(c)).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bookings_selected_${format(new Date(), 'yyyy-MM-dd')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Exported selected');
  };

  const Btn = ({
    id,
    onClick,
    children,
    variant = 'ghost',
  }: {
    id: string;
    onClick: () => void;
    children: React.ReactNode;
    variant?: 'ghost' | 'destructive' | 'outline';
  }) => (
    <Button size="sm" variant={variant} onClick={onClick} disabled={!!busy}>
      {busy === id ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : null}
      {children}
    </Button>
  );

  return (
    <>
      <div className="sticky top-2 z-30 flex flex-wrap items-center gap-2 rounded-lg border bg-background/95 backdrop-blur px-3 py-2 shadow-md">
        <Button size="icon" variant="ghost" onClick={onClear} title="Clear selection">
          <X className="h-4 w-4" />
        </Button>
        <span className="text-sm font-medium">{selected.length} selected</span>
        <div className="flex-1" />
        <Btn id="confirm" onClick={() => bulkStatus('confirmed', 'confirm')}>
          <CheckCircle2 className="h-4 w-4 mr-1 text-green-600" />
          Confirm
        </Btn>
        <Btn id="email" onClick={bulkEmail}>
          <Mail className="h-4 w-4 mr-1" />
          Notify
        </Btn>
        <Btn id="export" onClick={exportSelected} variant="outline">
          <Download className="h-4 w-4 mr-1" />
          Export
        </Btn>
        <Btn id="cancel" onClick={() => setConfirm('cancel')}>
          <Ban className="h-4 w-4 mr-1 text-red-600" />
          Cancel
        </Btn>
        <Btn id="archive" onClick={() => setConfirm('archive')} variant="destructive">
          <Trash2 className="h-4 w-4 mr-1" />
          Archive
        </Btn>
      </div>

      <AlertDialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {confirm === 'archive' ? 'Archive' : 'Cancel'} {selected.length} booking(s)?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {confirm === 'archive'
                ? 'Archived bookings are hidden but not permanently deleted.'
                : 'Selected bookings will be marked cancelled.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Back</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                confirm === 'archive' ? bulkArchive() : bulkStatus('cancelled', 'cancel')
              }
              className={
                confirm === 'archive' ? 'bg-destructive text-destructive-foreground' : ''
              }
            >
              Yes, proceed
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default BulkActionsBar;
