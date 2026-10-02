import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, Phone } from "lucide-react";
import { toast } from "sonner";

export const LEAD_STATUSES = ["new", "contacted", "quoted", "converted", "lost"] as const;
type Lead = Record<string, any> & { id: string; lead_status: string };

/** Lead / enquiry CRM — kept separate from operational bookings. */
export function LeadsTable() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("all");
  const [method, setMethod] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Lead | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const { data, error } = await supabase.from("leads" as any).select("*").order("created_at", { ascending: false }).limit(500);
    if (error) toast.error("Could not load leads");
    setLeads(((data as unknown) as Lead[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
    const ch = supabase.channel("leads-changes").on("postgres_changes", { event: "*", schema: "public", table: "leads" }, load).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);

  const filtered = useMemo(() => leads.filter((l) =>
    (status === "all" || l.lead_status === status) &&
    (method === "all" || l.contact_method === method) &&
    (!q || [l.name, l.phone, l.lead_reference, l.pickup, l.drop_location].join(" ").toLowerCase().includes(q.toLowerCase()))
  ), [leads, status, method, q]);

  const counts = useMemo(() => Object.fromEntries(LEAD_STATUSES.map((s) => [s, leads.filter((l) => l.lead_status === s).length])), [leads]);

  const save = async () => {
    if (!open) return;
    if (open.lead_status === "lost" && !open.lost_reason?.trim()) return toast.error("Add a lost reason");
    setSaving(true);
    const { error } = await supabase.from("leads" as any).update({
      lead_status: open.lead_status,
      lost_reason: open.lead_status === "lost" ? open.lost_reason : null,
      follow_up_notes: open.follow_up_notes ?? null,
      assigned_to: open.assigned_to ?? null,
      last_contacted_at: open.last_contacted_at ?? null,
    }).eq("id", open.id);
    setSaving(false);
    if (error) return toast.error("Save failed");
    toast.success("Lead updated");
    setOpen(null);
    load();
  };

  const set = (k: string, v: unknown) => setOpen((o) => (o ? { ...o, [k]: v } : o));

  return (
    <Card>
      <CardContent className="pt-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          {LEAD_STATUSES.map((s) => (
            <Badge key={s} variant={status === s ? "default" : "outline"} className="cursor-pointer capitalize" onClick={() => setStatus(status === s ? "all" : s)}>
              {s} · {counts[s] ?? 0}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Input placeholder="Search name, phone, ref, route" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />
          <Select value={method} onValueChange={setMethod}>
            <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              {["all", "quick_callback", "quote_request", "web_enquiry", "contact_form", "whatsapp_click", "phone_click"].map((m) => (
                <SelectItem key={m} value={m}>{m === "all" ? "All contact methods" : m}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {loading ? <Loader2 className="h-6 w-6 animate-spin mx-auto" /> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ref / time</TableHead><TableHead>Customer</TableHead><TableHead>Route</TableHead>
                <TableHead>Quote</TableHead><TableHead>Method</TableHead><TableHead>Status</TableHead><TableHead>Alerts</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((l) => (
                <TableRow key={l.id} className="cursor-pointer" onClick={() => setOpen({ ...l })}>
                  <TableCell className="text-xs"><div className="font-mono">{l.lead_reference}</div>{new Date(l.created_at).toLocaleString("en-IN")}</TableCell>
                  <TableCell className="text-sm">{l.name}<div className="text-xs text-muted-foreground">{l.phone}</div></TableCell>
                  <TableCell className="text-xs">{[l.pickup, l.drop_location].filter(Boolean).join(" → ") || "—"}</TableCell>
                  <TableCell className="text-sm">{l.quoted_amount ? `₹${Number(l.quoted_amount).toLocaleString("en-IN")}` : "—"}{l.vehicle && <div className="text-xs text-muted-foreground">{l.vehicle}</div>}</TableCell>
                  <TableCell className="text-xs">{l.contact_method}</TableCell>
                  <TableCell><Badge variant="outline" className="capitalize">{l.lead_status}</Badge></TableCell>
                  <TableCell className="text-xs">Email {l.email_status} · WA {l.whatsapp_status}</TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No leads</TableCell></TableRow>}
            </TableBody>
          </Table>
        )}
      </CardContent>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {open && (<>
            <DialogHeader><DialogTitle>Lead {open.lead_reference}</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[["Customer", open.name], ["Phone", open.phone], ["Email", open.email], ["Pickup", open.pickup], ["Drop", open.drop_location],
                ["Date / time", [open.travel_date, open.travel_time].filter(Boolean).join(" ")], ["Service", open.service_type], ["Vehicle", open.vehicle],
                ["Quoted", open.quoted_amount ? `₹${Number(open.quoted_amount).toLocaleString("en-IN")}` : ""], ["Method", open.contact_method],
                ["Landing page", open.landing_page], ["Submitted on", open.page_path], ["Referrer", open.referrer_url],
                ["UTM", [open.utm_source, open.utm_medium, open.utm_campaign].filter(Boolean).join(" / ")], ["GCLID / FBCLID", [open.gclid, open.fbclid].filter(Boolean).join(" / ")],
                ["Route ID", open.route_id], ["Message", open.message],
                ["Email alert", `${open.email_status}${open.email_error ? ` — ${open.email_error}` : ""}`],
                ["WhatsApp alert", `${open.whatsapp_status}${open.whatsapp_error ? ` — ${open.whatsapp_error}` : ""}`],
              ].filter(([, v]) => v).map(([k, v]) => (
                <div key={k as string}><div className="text-xs text-muted-foreground">{k}</div><div className="break-words">{v}</div></div>
              ))}
            </div>
            {open.quote_snapshot && (
              <pre className="text-xs bg-muted p-2 rounded overflow-x-auto">{JSON.stringify(open.quote_snapshot, null, 2)}</pre>
            )}
            <div className="grid grid-cols-2 gap-2">
              <Select value={open.lead_status} onValueChange={(v) => set("lead_status", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{LEAD_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}</SelectContent>
              </Select>
              <Input placeholder="Assigned to" value={open.assigned_to ?? ""} onChange={(e) => set("assigned_to", e.target.value)} />
            </div>
            {open.lead_status === "lost" && (
              <Input placeholder="Lost reason *" value={open.lost_reason ?? ""} onChange={(e) => set("lost_reason", e.target.value)} />
            )}
            <Textarea placeholder="Follow-up notes" value={open.follow_up_notes ?? ""} onChange={(e) => set("follow_up_notes", e.target.value)} />
            <div className="flex flex-wrap gap-2 justify-between items-center">
              <span className="text-xs text-muted-foreground">Last contacted: {open.last_contacted_at ? new Date(open.last_contacted_at).toLocaleString("en-IN") : "never"}</span>
              <div className="flex gap-2">
                <Button variant="outline" asChild><a href={`tel:${open.phone}`}><Phone className="h-4 w-4 mr-1" />Call</a></Button>
                <Button variant="outline" onClick={() => setOpen((o) => o && { ...o, last_contacted_at: new Date().toISOString(), lead_status: o.lead_status === "new" ? "contacted" : o.lead_status })}>Mark contacted</Button>
                <Button onClick={save} disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin mr-1" />}Save</Button>
              </div>
            </div>
          </>)}
        </DialogContent>
      </Dialog>
    </Card>
  );
}
