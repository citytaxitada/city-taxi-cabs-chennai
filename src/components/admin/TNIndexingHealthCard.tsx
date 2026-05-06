import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertTriangle, RefreshCw, MapPin, Send } from "lucide-react";
import { TN_INDEXABLE_DISTRICTS } from "@/data/tnIndexableDistricts";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface HubStatus {
  slug: string;
  inbound: number;
  status: "ok" | "weak";
}

const MIN_INBOUND = 5;

/**
 * TN Indexing Health Card.
 * Runs a lightweight client-side audit by fetching the rendered HTML of
 * key high-authority pages (homepage, footer, popular routes, route hubs)
 * and counting `/tamil-nadu/<slug>` occurrences. Flags weak hubs so the
 * admin can react before GSC drops them as "Discovered – not indexed".
 */
const PAGES_TO_SCAN = [
  "/",
  "/routes",
  "/tamil-nadu",
  "/chennai-to-bangalore-taxi",
  "/chennai-to-tirupati-taxi",
  "/chennai-to-pondicherry-taxi",
];

const TNIndexingHealthCard = () => {
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [scannedAt, setScannedAt] = useState<Date | null>(null);
  const [results, setResults] = useState<HubStatus[]>([]);

  const indexable = useMemo(() => Array.from(TN_INDEXABLE_DISTRICTS), []);

  const runScan = async () => {
    setLoading(true);
    const counts: Record<string, number> = Object.fromEntries(
      indexable.map((s) => [s, 0])
    );

    await Promise.all(
      PAGES_TO_SCAN.map(async (path) => {
        try {
          const res = await fetch(path, { credentials: "same-origin" });
          if (!res.ok) return;
          const html = await res.text();
          for (const slug of indexable) {
            const re = new RegExp(`/tamil-nadu/${slug}\\b`, "g");
            const matches = html.match(re);
            if (matches) counts[slug] += matches.length;
          }
        } catch {
          /* ignore */
        }
      })
    );

    const next: HubStatus[] = indexable.map((slug) => ({
      slug,
      inbound: counts[slug],
      status: counts[slug] >= MIN_INBOUND ? "ok" : "weak",
    }));
    setResults(next.sort((a, b) => a.inbound - b.inbound));
    setScannedAt(new Date());
    setLoading(false);
  };

  useEffect(() => {
    runScan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const weakCount = results.filter((r) => r.status === "weak").length;
  const okCount = results.filter((r) => r.status === "ok").length;

  const submitWeakHubs = async () => {
    const weak = results.filter((r) => r.status === "weak").map((r) => `/tamil-nadu/${r.slug}`);
    if (!weak.length) return;
    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke("submit-google-indexing", {
        body: { urls: weak, type: "URL_UPDATED" },
      });
      if (error) throw error;
      toast.success(
        `Submitted ${data?.successCount ?? weak.length}/${weak.length} weak hubs to Google Indexing API`,
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <MapPin className="h-5 w-5 text-primary" />
          Tamil Nadu Hub Indexing Health
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Badge variant="outline" className="gap-1">
              <CheckCircle2 className="h-3 w-3 text-green-600" />
              {okCount} healthy
            </Badge>
            {weakCount > 0 && (
              <Badge variant="outline" className="gap-1">
                <AlertTriangle className="h-3 w-3 text-amber-600" />
                {weakCount} weak
              </Badge>
            )}
            <span className="text-xs text-muted-foreground self-center">
              threshold: {MIN_INBOUND}+ inbound
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="default"
              onClick={submitWeakHubs}
              disabled={submitting || weakCount === 0}
              title="Submit weak hubs to Google Indexing API"
            >
              <Send className={`h-3.5 w-3.5 mr-1 ${submitting ? "animate-pulse" : ""}`} />
              Submit weak ({weakCount})
            </Button>
            <Button size="sm" variant="outline" onClick={runScan} disabled={loading}>
              <RefreshCw className={`h-3.5 w-3.5 mr-1 ${loading ? "animate-spin" : ""}`} />
              Re-scan
            </Button>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          Scans homepage, /routes, /tamil-nadu, and the 3 priority route pages
          for inbound links to each indexable TN district hub. Hubs below the
          threshold need more internal links to improve crawl priority.
        </p>

        <div className="space-y-1.5 max-h-72 overflow-y-auto">
          {results.map((r) => (
            <div
              key={r.slug}
              className="flex items-center justify-between p-2 rounded border text-sm"
            >
              <Link
                to={`/tamil-nadu/${r.slug}`}
                className="flex items-center gap-2 hover:text-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                {r.status === "ok" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                )}
                <span className="font-medium">/tamil-nadu/{r.slug}</span>
              </Link>
              <Badge variant={r.status === "ok" ? "secondary" : "outline"}>
                {r.inbound} inbound
              </Badge>
            </div>
          ))}
        </div>

        {scannedAt && (
          <p className="text-[11px] text-muted-foreground text-right">
            Last scan: {scannedAt.toLocaleString()}
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default TNIndexingHealthCard;
