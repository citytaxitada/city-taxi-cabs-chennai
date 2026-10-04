import { Helmet } from "react-helmet";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Sparkles, ListChecks } from "lucide-react";
import { serializeGraph } from "@/lib/schemaSerializer";

export interface AICitationStackProps {
  /** Page slug (used for stable @id on the Speakable JSON-LD). */
  pathId: string;
  /** Quick Facts: 4-8 label/value pairs, total prose < 120 words. */
  quickFacts: Array<{ label: string; value: string }>;
  /** Key Takeaways: 3-5 bullets, each 8-18 words. */
  keyTakeaways: string[];
  /** Summary paragraph, 60-80 words. */
  summary: string;
  /** Travel checklist: < 12 actionable items. */
  checklist: string[];
}

/**
 * AI Citation Reference Stack — Phase 1 SEO/AEO v3 (Section E).
 *
 * Renders the five sections answer engines prefer to cite:
 *   Quick Facts → Key Takeaways → Summary → Checklist
 *   (Comparison table rendered separately by RouteComparisonTable.)
 *
 * Snippet-length budgets are enforced by scripts/audit-snippet-length.mjs.
 * Speakable schema targets the Key Takeaways block for voice surfaces.
 */
export default function AICitationStack({
  pathId,
  quickFacts,
  keyTakeaways,
  summary,
  checklist,
}: AICitationStackProps) {
  const speakableId = `${pathId}#ai-key-takeaways`;
  const speakableJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    // Same @id as the host page's own WebPage node. `speakable` is a property
    // of the page, not of a separate document — minting `#aistack` created a
    // second WebPage for one URL. Sharing the @id lets consumers merge this
    // speakable declaration into the single canonical WebPage node.
    "@id": `https://cabschennai.in${pathId}#webpage`,

    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [`#${speakableId}`, `#${pathId}-summary`],
    },
  };

  return (
    <section
      aria-labelledby="ai-citation-heading"
      className="container px-4 py-8 md:py-12"
    >
      <Helmet>
        <script type="application/ld+json">{serializeGraph(speakableJsonLd)}</script>
      </Helmet>

      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-primary" aria-hidden />
        <h2 id="ai-citation-heading" className="text-2xl md:text-3xl font-bold">
          Quick Facts &amp; Key Takeaways
        </h2>
      </div>

      {/* Quick Facts strip */}
      {quickFacts.length > 0 && (
        <Card className="mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Quick Facts</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              {quickFacts.map((qf) => (
                <div key={qf.label} className="flex flex-col">
                  <dt className="text-muted-foreground text-xs uppercase tracking-wide">
                    {qf.label}
                  </dt>
                  <dd className="font-semibold">{qf.value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      )}

      {/* Key Takeaways */}
      {keyTakeaways.length > 0 && (
        <Card className="mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" aria-hidden />
              Key Takeaways
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul id={speakableId} className="space-y-2 text-sm">
              {keyTakeaways.map((kt, i) => (
                <li key={i} className="flex gap-2">
                  <Badge variant="secondary" className="shrink-0 mt-0.5">
                    {i + 1}
                  </Badge>
                  <span>{kt}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Summary */}
      {summary && (
        <Card className="mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p id={`${pathId}-summary`} className="text-sm leading-relaxed">
              {summary}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Travel Checklist */}
      {checklist.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <ListChecks className="w-4 h-4 text-primary" aria-hidden />
              Travel Checklist
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal pl-5 space-y-1 text-sm">
              {checklist.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
