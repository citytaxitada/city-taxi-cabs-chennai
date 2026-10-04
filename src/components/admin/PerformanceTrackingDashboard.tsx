import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TrendingUp, TrendingDown, Minus, Plus, Loader2, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { allRoutes } from "@/data/allRoutes";
import { routeContentMap } from "@/data/routeContent";

interface KeywordRow {
  id: string;
  keyword: string;
  target_url: string;
  current_position: number | null;
  previous_position: number | null;
  search_volume: number | null;
  difficulty: string | null;
  notes: string | null;
  checked_at: string;
}

const PerformanceTrackingDashboard = () => {
  const [keywords, setKeywords] = useState<KeywordRow[]>([]);
  const [funnel, setFunnel] = useState<Array<{ status: string; count: number }>>([]);
  const [loading, setLoading] = useState(true);

  // Add-keyword form
  const [newKeyword, setNewKeyword] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newPosition, setNewPosition] = useState("");
  const [adding, setAdding] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    const [{ data: kws }, { data: bookings }] = await Promise.all([
      supabase
        .from("seo_keyword_tracker")
        .select("*")
        .order("current_position", { ascending: true, nullsFirst: false }),
      supabase
        .from("bookings")
        .select("status")
        .gte("created_at", new Date(Date.now() - 30 * 86400000).toISOString()),
    ]);

    setKeywords((kws ?? []) as KeywordRow[]);

    const counts: Record<string, number> = {};
    (bookings ?? []).forEach((b: { status: string | null }) => {
      const k = b.status ?? "pending";
      counts[k] = (counts[k] ?? 0) + 1;
    });
    setFunnel(
      ["pending", "confirmed", "completed", "cancelled"].map((s) => ({
        status: s,
        count: counts[s] ?? 0,
      })),
    );
    setLoading(false);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyword.trim() || !newUrl.trim()) {
      toast.error("Keyword and URL are required");
      return;
    }
    setAdding(true);
    const { error } = await supabase.from("seo_keyword_tracker").insert([{
      keyword: newKeyword.trim(),
      target_url: newUrl.trim(),
      current_position: newPosition ? parseInt(newPosition, 10) : null,
    }]);
    setAdding(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setNewKeyword("");
    setNewUrl("");
    setNewPosition("");
    toast.success("Keyword tracked");
    loadAll();
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("seo_keyword_tracker").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Removed");
    loadAll();
  };

  // Build route coverage rows
  const routeRows = useMemo(
    () =>
      allRoutes.map((r) => {
        const dest = r.id.replace(/^chennai-/, "");
        const slug = `chennai-to-${dest}-taxi`;
        const hasContent = !!routeContentMap[r.id] || ["pondicherry", "tirupati", "bangalore"].includes(r.id);
        return {
          id: r.id,
          name: `Chennai → ${r.to}`,
          slug,
          distance: r.distanceDisplay,
          hasContent,
          fareFrom: r.sedanFare.min,
        };
      }),
    [],
  );

  return (
    <div className="space-y-6">
      <Tabs defaultValue="rankings" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="rankings">Keyword Rankings</TabsTrigger>
          <TabsTrigger value="routes">Route Coverage ({routeRows.length})</TabsTrigger>
          <TabsTrigger value="funnel">Conversion Funnel (30d)</TabsTrigger>
        </TabsList>

        {/* Rankings */}
        <TabsContent value="rankings" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Add Keyword to Track</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAdd} className="grid sm:grid-cols-4 gap-2">
                <Input
                  placeholder="e.g. chennai to tirupati taxi"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  required
                />
                <Input
                  placeholder="/chennai-to-tirupati-taxi"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  required
                />
                <Input
                  type="number"
                  placeholder="Current SERP position"
                  value={newPosition}
                  onChange={(e) => setNewPosition(e.target.value)}
                  min={1}
                  max={100}
                />
                <Button type="submit" disabled={adding} className="gap-2">
                  {adding ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                  Add
                </Button>
              </form>
              <p className="text-xs text-muted-foreground mt-2">
                Manually update positions weekly using Google Search Console or a SERP checker.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tracked Keywords ({keywords.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : keywords.length === 0 ? (
                <p className="text-sm text-muted-foreground">No keywords tracked yet.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Keyword</TableHead>
                      <TableHead>Target URL</TableHead>
                      <TableHead className="text-center">Position</TableHead>
                      <TableHead className="text-center">Trend</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {keywords.map((k) => {
                      const delta =
                        k.current_position && k.previous_position
                          ? k.previous_position - k.current_position
                          : 0;
                      return (
                        <TableRow key={k.id}>
                          <TableCell className="font-medium">{k.keyword}</TableCell>
                          <TableCell className="text-xs text-muted-foreground truncate max-w-[200px]">
                            {k.target_url}
                          </TableCell>
                          <TableCell className="text-center">
                            {k.current_position ? (
                              <Badge variant={k.current_position <= 10 ? "default" : "secondary"}>
                                #{k.current_position}
                              </Badge>
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )}
                          </TableCell>
                          <TableCell className="text-center">
                            {delta > 0 ? (
                              <span className="inline-flex items-center gap-1 text-green-600 text-sm">
                                <TrendingUp className="h-3 w-3" /> +{delta}
                              </span>
                            ) : delta < 0 ? (
                              <span className="inline-flex items-center gap-1 text-destructive text-sm">
                                <TrendingDown className="h-3 w-3" /> {delta}
                              </span>
                            ) : (
                              <Minus className="h-3 w-3 inline text-muted-foreground" />
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(k.id)}
                              aria-label="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Route coverage */}
        <TabsContent value="routes" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Route Page Coverage — {routeRows.filter((r) => r.hasContent).length}/{routeRows.length} with unique content
              </CardTitle>
            </CardHeader>
            <CardContent className="max-h-[600px] overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Route</TableHead>
                    <TableHead>Slug</TableHead>
                    <TableHead>Distance</TableHead>
                    <TableHead>Fare from</TableHead>
                    <TableHead>Content</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {routeRows.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium">{r.name}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">/{r.slug}</TableCell>
                      <TableCell>{r.distance}</TableCell>
                      <TableCell>₹{r.fareFrom}</TableCell>
                      <TableCell>
                        {r.hasContent ? (
                          <Badge variant="default">Indexed</Badge>
                        ) : (
                          <Badge variant="destructive">Missing</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Conversion funnel */}
        <TabsContent value="funnel" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Booking Funnel — Last 30 Days</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {funnel.map((f) => (
                    <Card key={f.status}>
                      <CardContent className="pt-6 text-center">
                        <div className="text-3xl font-bold text-primary">{f.count}</div>
                        <div className="text-sm text-muted-foreground capitalize mt-1">
                          {f.status}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
              <p className="text-xs text-muted-foreground mt-4">
                Counts include both quick enquiries and full bookings from the drop taxi service pages.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PerformanceTrackingDashboard;
