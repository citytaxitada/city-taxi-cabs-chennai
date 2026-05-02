import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, RefreshCw, AlertTriangle, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface InspectedUrl {
  url: string;
  coverageState?: string | null;
  userCanonical?: string | null;
  googleCanonical?: string | null;
  verdict?: string | null;
  error?: string;
}

interface LogRow {
  id: string;
  submitted_at: string;
  sitemap_url: string;
  google_ping_status: number | null;
  bing_ping_status: number | null;
  gsc_api_status: string | null;
  duplicate_canonical_count: number;
  inspected_urls: InspectedUrl[];
  notes: string | null;
}

export default function SitemapResubmissionCard() {
  const [latest, setLatest] = useState<LogRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("sitemap_resubmission_log")
      .select("*")
      .order("submitted_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    setLatest((data as unknown as LogRow | null) ?? null);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const trigger = async () => {
    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke("resubmit-sitemap");
      if (error) throw error;
      toast.success(
        `Sitemap resubmitted. Duplicate-canonical URLs: ${data?.duplicateCanonicalCount ?? 0}`,
      );
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Resubmission failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg">Sitemap Resubmission & Indexing Status</CardTitle>
            <CardDescription>
              Pings Google + Bing, submits sitemap-index.xml via Search Console API,
              and captures the duplicate-canonical verdict for 11 representative URLs.
            </CardDescription>
          </div>
          <Button onClick={trigger} disabled={submitting} size="sm">
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />Running…
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" />Resubmit Now
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading ? (
          <div className="text-sm text-muted-foreground">Loading latest run…</div>
        ) : !latest ? (
          <div className="text-sm text-muted-foreground">
            No runs yet. Click <strong>Resubmit Now</strong> to ping Google/Bing
            and capture indexing status.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div>
                <div className="text-muted-foreground text-xs">Last run</div>
                <div className="font-medium">{new Date(latest.submitted_at).toLocaleString()}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs">Google ping</div>
                <div className="font-medium">{latest.google_ping_status ?? "—"}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs">Bing ping</div>
                <div className="font-medium">{latest.bing_ping_status ?? "—"}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs">GSC API</div>
                <div className="font-medium truncate" title={latest.gsc_api_status ?? ""}>
                  {latest.gsc_api_status ?? "—"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {latest.duplicate_canonical_count === 0 ? (
                <Badge variant="default" className="bg-green-600">
                  <CheckCircle2 className="mr-1 h-3 w-3" />0 duplicate-canonical URLs
                </Badge>
              ) : (
                <Badge variant="destructive">
                  <AlertTriangle className="mr-1 h-3 w-3" />
                  {latest.duplicate_canonical_count} duplicate-canonical URL(s)
                </Badge>
              )}
            </div>

            {latest.notes && (
              <div className="text-xs text-muted-foreground border rounded p-2 bg-muted/30">
                {latest.notes}
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="text-left text-muted-foreground">
                  <tr>
                    <th className="py-1 pr-2">URL</th>
                    <th className="py-1 pr-2">Coverage</th>
                    <th className="py-1 pr-2">User canonical</th>
                    <th className="py-1 pr-2">Google canonical</th>
                  </tr>
                </thead>
                <tbody>
                  {(latest.inspected_urls || []).map((r, i) => {
                    const dup =
                      r.userCanonical && r.googleCanonical &&
                      r.userCanonical !== r.googleCanonical;
                    return (
                      <tr key={i} className={dup ? "bg-destructive/5" : ""}>
                        <td className="py-1 pr-2 font-mono break-all">{r.url}</td>
                        <td className="py-1 pr-2">{r.coverageState ?? r.error ?? "—"}</td>
                        <td className="py-1 pr-2 break-all">{r.userCanonical ?? "—"}</td>
                        <td className="py-1 pr-2 break-all">{r.googleCanonical ?? "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
