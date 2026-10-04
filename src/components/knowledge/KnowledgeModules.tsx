// Reusable knowledge modules — Knowledge Asset Engineering v3.1
//
// Every module here is generic and data-driven: it takes a typed payload and
// renders it identically for any route, locality or landing page. Routes never
// carry module-specific JSX. Adding a destination = supplying data.
//
// Consumers today: ReverseRoutePage. Designed for reuse by forward routes,
// locality hubs and airport pages without modification.

import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle, AlertTriangle, BookOpen, GitBranch, CalendarClock, Users, ShieldCheck, BedDouble, Route as RouteIcon } from "lucide-react";
import type {
  KnowledgeAccommodation,
  KnowledgeDecisionTree,
  KnowledgeEntityDefinition,
  KnowledgeIntentRow,
  KnowledgeMisconception,
  KnowledgeTimelineEntry,
  KnowledgeTravelPurpose,
  KnowledgeTravellerChain,
} from "@/data/knowledgeModules";
import { resolveEvidence } from "@/data/knowledgeEvidence";
import type { KnowledgePacks } from "@/data/knowledgePacks";

/* ---------------------------------------------------------------- shell -- */

interface ShellProps {
  id: string;
  heading: string;
  icon?: ReactNode;
  intro?: string;
  children: ReactNode;
}

/** Shared section shell so every module renders with identical structure. */
export const KnowledgeModuleShell = ({ id, heading, icon, intro, children }: ShellProps) => (
  <Card id={id}>
    <CardContent className="pt-6 space-y-4">
      <div className="flex items-center gap-2">
        {icon}
        <h2 className="text-2xl font-semibold">{heading}</h2>
      </div>
      {intro ? <p className="text-sm text-muted-foreground">{intro}</p> : null}
      {children}
    </CardContent>
  </Card>
);

/* ------------------------------------------------ canonical definitions -- */

export const EntityDefinitionsModule = ({ items }: { items?: KnowledgeEntityDefinition[] }) => {
  if (!items?.length) return null;
  return (
    <KnowledgeModuleShell
      id="entity-definitions"
      heading="Canonical entity definitions"
      icon={<BookOpen className="w-5 h-5 text-primary" />}
      intro="Each entity is defined once, in one canonical form, and referred to the same way everywhere on this page."
    >
      <dl className="space-y-3 text-sm">
        {items.map((d) => (
          <div key={d.term} className="rounded-lg border p-4">
            <dt className="font-semibold">
              {d.sameAs ? (
                <a href={d.sameAs} target="_blank" rel="noopener noreferrer" className="hover:underline">{d.term}</a>
              ) : d.term}
              {d.alsoKnownAs?.length ? (
                <span className="ml-2 text-xs font-normal text-muted-foreground">also written as {d.alsoKnownAs.join(", ")}</span>
              ) : null}
            </dt>
            <dd className="speakable-answer mt-1 leading-relaxed">{d.definition}</dd>
          </div>
        ))}
      </dl>
    </KnowledgeModuleShell>
  );
};

/* ----------------------------------------------------- decision trees ---- */

export const DecisionTreeModule = ({ items }: { items?: KnowledgeDecisionTree[] }) => {
  if (!items?.length) return null;
  return (
    <KnowledgeModuleShell
      id="decision-trees"
      heading="Which option should you choose?"
      icon={<GitBranch className="w-5 h-5 text-primary" />}
      intro="Direct if/then guidance by traveller type, instead of general advice."
    >
      <div className="grid md:grid-cols-2 gap-4">
        {items.map((t) => (
          <div key={t.id} id={t.id} className="rounded-lg border p-4 space-y-2 text-sm">
            <h3 className="font-semibold">{t.persona}</h3>
            <ul className="space-y-1">
              {t.branches.map((b) => (
                <li key={b.condition} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                  <span><strong>If {b.condition}</strong> — {b.recommendation}</span>
                </li>
              ))}
            </ul>
            {t.fallback ? <p className="text-muted-foreground">{t.fallback}</p> : null}
          </div>
        ))}
      </div>
    </KnowledgeModuleShell>
  );
};

/* ------------------------------------------------------ misconceptions --- */

export const MisconceptionsModule = ({ items }: { items?: KnowledgeMisconception[] }) => {
  if (!items?.length) return null;
  return (
    <KnowledgeModuleShell
      id="common-misconceptions"
      heading="Common misconceptions, corrected"
      icon={<AlertTriangle className="w-5 h-5 text-primary" />}
    >
      <div className="space-y-3 text-sm">
        {items.map((m) => (
          <div key={m.misconception} className="rounded-lg border p-4">
            <p className="font-semibold">Myth: {m.misconception}</p>
            <p className="speakable-answer mt-1 leading-relaxed">Fact: {m.correction}</p>
          </div>
        ))}
      </div>
    </KnowledgeModuleShell>
  );
};

/* ------------------------------------------------------------ timeline --- */

export const TravelTimelineModule = ({ items }: { items?: KnowledgeTimelineEntry[] }) => {
  if (!items?.length) return null;
  const hours = items.filter((i) => i.scale === "hour");
  const seasons = items.filter((i) => i.scale === "season");
  const group = (label: string, rows: KnowledgeTimelineEntry[]) =>
    rows.length ? (
      <div className="space-y-2">
        <h3 className="font-semibold text-sm">{label}</h3>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Period</TableHead>
                <TableHead>What happens</TableHead>
                <TableHead>What to do</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.period}>
                  <TableCell className="whitespace-nowrap"><strong>{r.period}</strong></TableCell>
                  <TableCell>{r.pattern}</TableCell>
                  <TableCell>{r.advice}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    ) : null;

  return (
    <KnowledgeModuleShell
      id="travel-timeline"
      heading="Transportation timeline"
      icon={<CalendarClock className="w-5 h-5 text-primary" />}
      intro="How demand and travel time change across the day and across the year on this corridor."
    >
      {group("Through the day", hours)}
      {group("Through the year", seasons)}
    </KnowledgeModuleShell>
  );
};

/* ------------------------------------------------------ travel purpose --- */

export const TravelPurposeModule = ({ items }: { items?: KnowledgeTravelPurpose[] }) => {
  if (!items?.length) return null;
  return (
    <KnowledgeModuleShell
      id="why-people-travel"
      heading="Why people travel this corridor"
      icon={<Users className="w-5 h-5 text-primary" />}
    >
      <div className="grid md:grid-cols-2 gap-4 text-sm">
        {items.map((p) => (
          <div key={p.purpose} className="rounded-lg border p-4 space-y-1">
            <h3 className="font-semibold">{p.purpose}</h3>
            <p><span className="text-muted-foreground">Who: </span>{p.who}</p>
            <p><span className="text-muted-foreground">Typical trip: </span>{p.typicalTrip}</p>
          </div>
        ))}
      </div>
    </KnowledgeModuleShell>
  );
};

/* --------------------------------------------------- traveller chain ----- */

export const TravellerChainModule = ({ chain }: { chain?: KnowledgeTravellerChain }) => {
  if (!chain) return null;
  const steps: Array<[string, string]> = [
    ["Visitor", chain.visitor],
    ["Purpose", chain.purpose],
    ["Destination", chain.destination],
    ["Vehicle", chain.vehicle],
    ["Travel time", chain.travelTime],
    ["Route", chain.route],
  ];
  return (
    <KnowledgeModuleShell
      id="traveller-chain"
      heading="Traveller relationship chain"
      icon={<RouteIcon className="w-5 h-5 text-primary" />}
    >
      <ol className="space-y-1 text-sm">
        {steps.map(([k, v]) => (
          <li key={k}><strong>{k}</strong> <span className="text-muted-foreground">— {v}</span></li>
        ))}
      </ol>
      {chain.nearbyEntities.length ? (
        <div className="flex flex-wrap gap-2">
          {chain.nearbyEntities.map((n) => <Badge key={n} variant="outline">{n}</Badge>)}
        </div>
      ) : null}
      {chain.relatedPages.length ? (
        <div className="flex flex-wrap gap-3 text-sm">
          {chain.relatedPages.map((p) => (
            <a key={p.href} href={p.href} className="text-primary hover:underline">{p.label}</a>
          ))}
        </div>
      ) : null}
    </KnowledgeModuleShell>
  );
};

/* ------------------------------------------------------ intent matrix ---- */

export const IntentMatrixModule = ({ rows }: { rows?: KnowledgeIntentRow[] }) => {
  if (!rows?.length) return null;
  return (
    <KnowledgeModuleShell id="search-intent-matrix" heading="Questions this page answers">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Intent</TableHead>
              <TableHead>Typical question</TableHead>
              <TableHead>Answered in</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.filter((r) => r.covered).map((r) => (
              <TableRow key={r.intent}>
                <TableCell><strong>{r.intent}</strong></TableCell>
                <TableCell>{r.sampleQuery}</TableCell>
                <TableCell>{r.coveredBy}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </KnowledgeModuleShell>
  );
};

/* ---------------------------------------------------- evidence register -- */

export const EvidenceRegisterModule = ({ refs, reviewDate }: { refs?: string[]; reviewDate?: string }) => {
  const facts = resolveEvidence(refs);
  if (!facts.length) return null;
  return (
    <KnowledgeModuleShell
      id="evidence-register"
      heading="Sources and verification"
      icon={<ShieldCheck className="w-5 h-5 text-primary" />}
      intro={`Every factual claim on this page is registered with its source and review date.${reviewDate ? ` Page last reviewed ${reviewDate}.` : ""}`}
    >
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fact</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Reviewed</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {facts.map((f) => (
              <TableRow key={f.id}>
                <TableCell>{f.fact}</TableCell>
                <TableCell className="whitespace-nowrap">
                  {f.sourceUrl ? (
                    <a href={f.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{f.source}</a>
                  ) : f.source === "first-party" ? "City Cabs Chennai (first-party)" : "Operator guidance"}
                </TableCell>
                <TableCell className="whitespace-nowrap">{f.reviewDate}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </KnowledgeModuleShell>
  );
};

/* ------------------------------------- accommodation & visitor intel ----- */

export const AccommodationModule = ({ data }: { data?: KnowledgeAccommodation }) => {
  if (!data?.properties?.length) return null;
  return (
    <KnowledgeModuleShell
      id="visitor-accommodation"
      heading={data.heading}
      icon={<BedDouble className="w-5 h-5 text-primary" />}
    >
      <p className="speakable-answer leading-relaxed">{data.answer}</p>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Property</TableHead>
              <TableHead>Locality</TableHead>
              <TableHead>Nearby industrial area</TableHead>
              <TableHead>Nearest railway station</TableHead>
              <TableHead>Verified</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.properties.map((p) => (
              <TableRow key={p.name}>
                <TableCell>
                  <strong>{p.name}</strong>
                  {p.alsoKnownAs?.length ? (
                    <span className="block text-xs text-muted-foreground">also listed as {p.alsoKnownAs.join(", ")}</span>
                  ) : null}
                  {p.address ? <span className="block text-xs text-muted-foreground">{p.address}</span> : null}
                </TableCell>
                <TableCell>{p.locality}</TableCell>
                <TableCell>{p.nearbyIndustrialAreas?.join(", ") || "—"}</TableCell>
                <TableCell>{p.nearestRailwayStation || "—"}</TableCell>
                <TableCell className="whitespace-nowrap">
                  {p.verifiedOn}
                  <span className="block text-xs">
                    {p.sources.map((s, i) => (
                      <span key={s.url}>
                        {i ? " · " : ""}
                        <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">{s.label}</a>
                      </span>
                    ))}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="grid md:grid-cols-2 gap-4 text-sm">
        {data.properties.map((p) => (
          <div key={`${p.name}-detail`} className="rounded-lg border p-4 space-y-1">
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-muted-foreground">{p.relationToTown}</p>
            <p>{p.connectivity}</p>
            {p.suitableFor ? <p className="text-muted-foreground">Visitor type: {p.suitableFor}</p> : null}
          </div>
        ))}
      </div>

      {data.journey?.length ? (
        <div className="space-y-2 text-sm">
          <h3 className="font-semibold">How accommodation and transport connect for an industrial visit</h3>
          <ol className="space-y-1">
            {data.journey.map((j) => (
              <li key={j.stage} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <span><strong>{j.stage}</strong> — {j.note}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {data.firstParty?.length ? (
        <div className="rounded-lg border p-4 space-y-2 text-sm">
          <h3 className="font-semibold">City Cabs Chennai — local transportation experience</h3>
          <ul className="space-y-1 text-muted-foreground">
            {data.firstParty.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
      ) : null}

      {data.unverified?.length ? (
        <p className="text-xs text-muted-foreground">
          Not published as fact because their current name, location or operating status could not be
          confirmed against two independent current sources: {data.unverified.join(", ")}.
        </p>
      ) : null}

      {data.relatedPages?.length ? (
        <div className="flex flex-wrap gap-3 text-sm">
          {data.relatedPages.map((p) => (
            <a key={p.href} href={p.href} className="text-primary hover:underline">{p.label}</a>
          ))}
        </div>
      ) : null}
    </KnowledgeModuleShell>
  );
};

/* --------------------------------------------------- knowledge version --- */

export const KnowledgeVersionBadge = ({ packs }: { packs?: KnowledgePacks }) => {
  if (!packs) return null;
  const entries = Object.entries(packs.packs);
  return (
    <p className="text-xs text-muted-foreground">
      Knowledge asset v{packs.assetVersion} · pack {packs.knowledgePack}
      {entries.length ? ` · ${entries.map(([k, v]) => `${k} ${v}`).join(" · ")}` : ""}
    </p>
  );
};
