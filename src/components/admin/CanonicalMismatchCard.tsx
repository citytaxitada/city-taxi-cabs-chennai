import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, ShieldCheck, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface MismatchRow {
  id: string;
  url: string;
  expected_canonical: string | null;
  actual_canonical: string | null;
  initial_canonical: string | null;
  occurred_at: string;
  user_agent: string | null;
}

export default function CanonicalMismatchCard() {
  const [rows, setRows] = useState<MismatchRow[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg">Canonical Mismatches (last 7 days)</CardTitle>
            <CardDescription>
              Live visitors' browsers report when the active canonical disagrees with
              the prerendered HTML or the current URL. Empty list = healthy.
            </CardDescription>
          </div>
          <Button onClick={load} variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />Refresh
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
            <Badge variant="destructive">
              <AlertTriangle className="mr-1 h-3 w-3" />
              {rows.length} report{rows.length === 1 ? "" : "s"}
            </Badge>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="text-left text-muted-foreground">
                  <tr>
                    <th className="py-1 pr-2">When</th>
                    <th className="py-1 pr-2">URL</th>
                    <th className="py-1 pr-2">Expected</th>
                    <th className="py-1 pr-2">Actual</th>
                    <th className="py-1 pr-2">Initial (prerender)</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id}>
                      <td className="py-1 pr-2 whitespace-nowrap">
                        {new Date(r.occurred_at).toLocaleString()}
                      </td>
                      <td className="py-1 pr-2 font-mono break-all">{r.url}</td>
                      <td className="py-1 pr-2 break-all">{r.expected_canonical ?? "—"}</td>
                      <td className="py-1 pr-2 break-all">{r.actual_canonical ?? "—"}</td>
                      <td className="py-1 pr-2 break-all">{r.initial_canonical ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
