import { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';

export function RateCardDownloads() {
  const [client] = useState(() => new QueryClient());
  return <QueryClientProvider client={client}><RateCardDownloadList /></QueryClientProvider>;
}

function RateCardDownloadList() {
  const [page, setPage] = useState(0);
  const [testing, setTesting] = useState(false);
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['rate-card-downloads', page],
    queryFn: async () => {
      const rows: Array<{ id: string; download_number: number; created_at: string; button: string; metadata: unknown; email_status: string; email_error: string | null }> = [];
      let total = 0;
      let offset = page * 20;
      while (rows.length < 20) {
        const result = await supabase.from('rate_card_downloads').select('*', { count: 'exact' })
          .order('download_number', { ascending: false }).range(offset, offset + 19 - rows.length);
        if (result.error) throw result.error;
        total = result.count ?? total;
        if (!result.data.length) break;
        rows.push(...result.data);
        offset += result.data.length;
        if (offset >= total) break;
      }
      return { rows, total };
    },
  });
  const testEmail = async () => {
    setTesting(true);
    try {
      const { error } = await supabase.functions.invoke('track-rate-card-download', { body: { action: 'test_email' } });
      if (error) throw error;
      toast.success('Test email accepted for the business inbox');
    } catch { toast.error('Test email could not be sent. Check email settings.'); }
    finally { setTesting(false); }
  };
  return <Card>
    <CardHeader><CardTitle>Rate card download requests</CardTitle></CardHeader>
    <CardContent className="space-y-4">
      <p>Tracked requests: <strong>{data?.total ?? '—'}</strong></p>
      <p className="text-sm text-muted-foreground">Email alerts for requests 1–20 only. Counts are requests, not confirmed saves or unique people. Direct PDF links, declined consent, blockers and preview downloads are not counted. Locations are optional, approximate network hints.</p>
      <div className="flex flex-wrap gap-2"><Button variant="outline" onClick={() => refetch()}>Refresh downloads</Button><Button variant="outline" onClick={testEmail} disabled={testing}>{testing ? 'Sending test…' : 'Send test email'}</Button></div>
      {isLoading ? <p>Loading downloads…</p> : error ? <p role="alert">Could not load downloads. Try refreshing.</p> : <Table>
        <TableHeader><TableRow><TableHead># / date and time (IST)</TableHead><TableHead>Location</TableHead><TableHead>Source / button</TableHead><TableHead>Device / browser / OS</TableHead><TableHead>Technical details</TableHead><TableHead>Email</TableHead></TableRow></TableHeader>
        <TableBody>{data?.rows.map(row => {
          const m = row.metadata as Record<string, string | null>;
          return <TableRow key={row.id}>
            <TableCell>#{row.download_number}<div className="text-xs">{new Date(row.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</div></TableCell>
            <TableCell>{[m.city, m.region, m.country].filter(Boolean).join(', ') || 'Unknown'}<div className="text-xs text-muted-foreground">Unverified network hint</div></TableCell>
            <TableCell>{m.source}<div className="text-xs">{row.button}</div></TableCell>
            <TableCell>{[m.device, m.browser, m.os].filter(Boolean).join(' / ')}</TableCell>
            <TableCell className="text-xs">{m.language} · {m.timezone}<div>Screen {m.screen} · Viewport {m.viewport}</div></TableCell>
            <TableCell>{row.email_status}{row.email_error && <div className="text-xs text-destructive">{row.email_error}</div>}</TableCell>
          </TableRow>;
        })}{!data?.rows.length && <TableRow><TableCell colSpan={6}>No tracked download requests yet</TableCell></TableRow>}</TableBody>
      </Table>}
      <div className="flex items-center gap-3"><Button variant="outline" disabled={page === 0} onClick={() => setPage(p => p - 1)}>Previous downloads</Button><span>Page {page + 1}</span><Button variant="outline" disabled={(page + 1) * 20 >= (data?.total ?? 0)} onClick={() => setPage(p => p + 1)}>Next downloads</Button></div>
    </CardContent>
  </Card>;
}