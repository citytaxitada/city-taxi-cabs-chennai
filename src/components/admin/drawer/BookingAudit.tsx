// Append-only audit view with CSV export. Reads activity_logs for the booking.
import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';
import { Download, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface Row {
  id: string;
  activity_type: string;
  description: string;
  old_data: any;
  new_data: any;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

const BookingAudit = ({ bookingId, bookingRef }: { bookingId: string; bookingRef: string }) => {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { data, error } = await supabase
        .from('activity_logs')
        .select('id, activity_type, description, old_data, new_data, ip_address, user_agent, created_at')
        .eq('entity_type', 'booking')
        .eq('entity_id', bookingId)
        .order('created_at', { ascending: false });
      if (error) toast.error('Failed to load audit log');
      if (alive) { setRows((data as any) ?? []); setLoading(false); }
    })();
    return () => { alive = false; };
  }, [bookingId]);

  const exportCsv = () => {
    const header = ['Timestamp', 'Activity', 'Description', 'Changed fields', 'IP', 'User agent'];
    const body = rows.map(r => [
      format(new Date(r.created_at), 'yyyy-MM-dd HH:mm:ss'),
      r.activity_type,
      r.description,
      r.new_data ? Object.keys(r.new_data).join('; ') : '',
      r.ip_address ?? '',
      r.user_agent ?? '',
    ]);
    const csv = [header, ...body].map(r => r.map(c => {
      // Neutralise spreadsheet formulas (=, +, -, @, tab, CR) before CSV quoting.
      const v = String(c);
      const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
      return `"${safe.replace(/"/g, '""')}"`;
    }).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `audit_${bookingRef}_${format(new Date(), 'yyyyMMdd')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Audit log exported');
  };

  if (loading) return <div className="flex justify-center py-6"><Loader2 className="h-5 w-5 animate-spin" /></div>;

  return (
    <Card><CardContent className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-xs text-muted-foreground">{rows.length} entry(ies) · append-only</div>
        <Button size="sm" variant="outline" onClick={exportCsv} disabled={rows.length === 0}>
          <Download className="h-3 w-3 mr-1" /> CSV
        </Button>
      </div>
      {rows.length === 0 && <div className="text-sm text-muted-foreground py-4 text-center">No audit entries yet.</div>}
      <div className="space-y-2">
        {rows.map(r => (
          <details key={r.id} className="border rounded-md p-2 text-sm">
            <summary className="cursor-pointer flex justify-between gap-2">
              <span className="font-medium">{r.description}</span>
              <span className="text-xs text-muted-foreground">{format(new Date(r.created_at), 'dd MMM HH:mm:ss')}</span>
            </summary>
            {r.new_data && Object.keys(r.new_data).length > 0 && (
              <div className="mt-2 text-xs">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="text-muted-foreground border-b">
                      <th className="text-left py-1 pr-2">Field</th>
                      <th className="text-left py-1 pr-2">Before</th>
                      <th className="text-left py-1">After</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.keys(r.new_data).map(k => (
                      <tr key={k} className="border-b border-border/40">
                        <td className="py-1 pr-2 font-mono text-[11px]">{k}</td>
                        <td className="py-1 pr-2 text-muted-foreground break-all">{JSON.stringify(r.old_data?.[k] ?? null)}</td>
                        <td className="py-1 break-all">{JSON.stringify(r.new_data[k])}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </details>
        ))}
      </div>
    </CardContent></Card>
  );
};

export default BookingAudit;
