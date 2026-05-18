import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, ShieldCheck, AlertTriangle, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface MismatchRow {
  id: string;
  url: string;
  expected_canonical: string | null;
  actual_canonical: string | null;
  initial_canonical: string | null;
  occurred_at: string;
  user_agent: string | null;
}

// Bump this whenever a deploy ships a canonical/prerender fix.
// Rows older than this are treated as historical noise, not live failures.
const LAST_FIX_DEPLOYED_AT = "2026-05-17T16:00:00Z";

export default function CanonicalMismatchCard() {
  const [rows, setRows] = useState<MismatchRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [purging, setPurging] = useState(false);

  const load = async () => {
    setLoading(true);
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const { data } = await supabase
      .from("seo_canonical_mismatches")
      .select("*")
      .gte("occurred_at", since)
      .order("occurred_at", { ascending: false })
      .limit(100);
    setRows((data as MismatchRow[] | null) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const { liveCount, historicalCount } = useMemo(() => {
    const cutoff = new Date(LAST_FIX_DEPLOYED_AT).getTime();
    let live = 0;
    let hist = 0;
    for (const r of rows) {
      if (new Date(r.occurred_at).getTime() >= cutoff) live++;
      else hist++;
    }
    return { liveCount: live, historicalCount: hist };
  }, [rows]);

  const purgeHistorical = async () => {
    if (!confirm(`Delete ${historicalCount} historical row(s) from before the last fix deploy?`)) return;
    setPurging(true);
    const { error } = await supabase
      .from("seo_canonical_mismatches")
      .delete()
      .lt("occurred_at", LAST_FIX_DEPLOYED_AT);
    setPurging(false);
    if (error) {
      toast.error(`Purge failed: ${error.message}`);
      return;
    }
    toast.success("Historical rows cleared");
    load();
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg">Canonical Mismatches (last 7 days)</CardTitle>
            <CardDescription>
              Visitors' browsers report when the active canonical disagrees with the
              prerendered HTML or current URL. Rows persist for 7 days — only entries
              <strong> after the last fix deploy</strong> indicate live issues.
            </CardDescription>
          </div>
          <Button onClick={load} variant="outline" size="sm" disabled={loading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {loading ? (
          <div className="text-sm text-muted-foreground">Loading…</div>
        ) : rows.length === 0 ? (
          <Badge variant="default" className="bg-green-600">
            <ShieldCheck className="mr-1 h-3 w-3" />No mismatches reported
          </Badge>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2">
              {liveCount > 0 ? (
                <Badge variant="destructive">
                  <AlertTriangle className="mr-1 h-3 w-3" />
                  {liveCount} live report{liveCount === 1 ? "" : "s"} (after last fix)
                </Badge>
              ) : (
                <Badge variant="default" className="bg-green-600">
                  <ShieldCheck className="mr-1 h-3 w-3" />0 live reports since last fix
                </Badge>
              )}
              {historicalCount > 0 && (
                <>
                  <Badge variant="secondary">
                    {historicalCount} historical (pre-fix)
                  </Badge>
                  <Button
                    onClick={purgeHistorical}
                    variant="outline"
                    size="sm"
                    disabled={purging}
                  >
                    <Trash2 className="mr-2 h-3 w-3" />
                    {purging ? "Clearing…" : "Clear historical"}
                  </Button>
                </>
              )}
              <span className="text-xs text-muted-foreground">
                Fix deploy marker: {new Date(LAST_FIX_DEPLOYED_AT).toLocaleString()}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="text-left text-muted-foreground">
                  <tr>
                    <th className="py-1 pr-2">When</th>
                    <th className="py-1 pr-2">Status</th>
                    <th className="py-1 pr-2">URL</th>
                    <th className="py-1 pr-2">Expected</th>
                    <th className="py-1 pr-2">Actual</th>
                    <th className="py-1 pr-2">Initial (prerender)</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const isLive = new Date(r.occurred_at).getTime() >= new Date(LAST_FIX_DEPLOYED_AT).getTime();
                    return (
                      <tr key={r.id} className={isLive ? "" : "opacity-60"}>
                        <td className="py-1 pr-2 whitespace-nowrap">
                          {new Date(r.occurred_at).toLocaleString()}
                        </td>
                        <td className="py-1 pr-2">
                          {isLive ? (
                            <Badge variant="destructive" className="text-[10px]">live</Badge>
                          ) : (
                            <Badge variant="secondary" className="text-[10px]">historical</Badge>
                          )}
                        </td>
                        <td className="py-1 pr-2 font-mono break-all">{r.url}</td>
                        <td className="py-1 pr-2 break-all">{r.expected_canonical ?? "—"}</td>
                        <td className="py-1 pr-2 break-all">{r.actual_canonical ?? "—"}</td>
                        <td className="py-1 pr-2 break-all">{r.initial_canonical ?? "—"}</td>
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
