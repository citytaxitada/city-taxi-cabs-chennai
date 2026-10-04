// Derived timeline: booking lifecycle events merged with server audit rows.
import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';
import { CircleDot, Loader2 } from 'lucide-react';

interface Event { ts: string; label: string; detail?: string; }

const BookingTimeline = ({ booking }: { booking: any }) => {
  const [audit, setAudit] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { data } = await supabase
        .from('activity_logs')
        .select('id, activity_type, description, created_at')
        .eq('entity_type', 'booking')
        .eq('entity_id', booking.id)
        .order('created_at', { ascending: true });
      if (alive) { setAudit(data ?? []); setLoading(false); }
    })();
    return () => { alive = false; };
  }, [booking.id]);

  const events: Event[] = [];
  events.push({ ts: booking.created_at, label: 'Booking created' });
  if (booking.email_sent_at) events.push({ ts: booking.email_sent_at, label: 'Confirmation email sent' });
  if (booking.sms_sent_at) events.push({ ts: booking.sms_sent_at, label: 'SMS sent' });
  if (booking.invoice_sent_at) events.push({ ts: booking.invoice_sent_at, label: 'Invoice sent' });
  if (booking.edited_at) events.push({ ts: booking.edited_at, label: 'Booking edited', detail: booking.edit_remarks });
  if (booking.deleted_at) events.push({ ts: booking.deleted_at, label: 'Booking deleted' });
  audit.forEach(a => events.push({ ts: a.created_at, label: a.description }));
  events.sort((a, b) => a.ts.localeCompare(b.ts));

  if (loading) return <div className="flex justify-center py-6"><Loader2 className="h-5 w-5 animate-spin" /></div>;

  return (
    <Card><CardContent className="p-4">
      <ol className="relative border-l border-border ml-2 space-y-4">
        {events.map((e, i) => (
          <li key={i} className="ml-4">
            <CircleDot className="absolute -left-[7px] h-3.5 w-3.5 text-primary bg-background" />
            <div className="text-sm font-medium">{e.label}</div>
            <div className="text-xs text-muted-foreground">{format(new Date(e.ts), 'dd MMM yyyy, HH:mm:ss')}</div>
            {e.detail && <div className="text-xs mt-1">{e.detail}</div>}
          </li>
        ))}
        {events.length === 0 && <div className="text-sm text-muted-foreground">No events yet.</div>}
      </ol>
    </CardContent></Card>
  );
};

export default BookingTimeline;
