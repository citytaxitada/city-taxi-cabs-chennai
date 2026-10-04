// Additive forward-route knowledge layer.
//
// Renders the v3.1 knowledge modules for a forward route that has data in
// src/data/forwardRouteKnowledge.ts. Nothing here is route-specific and no
// new schema, markup or URL is emitted — it is presentation over verified data.

import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Factory } from "lucide-react";
import {
  AccommodationModule,
  EntityDefinitionsModule,
  EvidenceRegisterModule,
  TravellerChainModule,
} from "@/components/knowledge/KnowledgeModules";
import { getForwardRouteKnowledge } from "@/data/forwardRouteKnowledge";

const ForwardRouteKnowledgeLayer = ({ slug }: { slug: string }) => {
  const data = getForwardRouteKnowledge(slug);
  if (!data) return null;

  return (
    <section className="py-10 bg-background" aria-labelledby="forward-knowledge-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <Card id="industrial-visitor-intelligence">
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center gap-2">
                <Factory className="w-5 h-5 text-primary" aria-hidden />
                <h2 id="forward-knowledge-heading" className="text-2xl font-semibold">
                  {data.heading}
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">{data.intro}</p>
              {data.hubLink ? (
                <p className="text-sm text-muted-foreground">
                  {data.hubLink.before}
                  <Link to={data.hubLink.href} className="text-primary hover:underline">{data.hubLink.label}</Link>
                  {data.hubLink.after}
                </p>
              ) : null}

              {data.sections.map((s) => (
                <section key={s.id} id={s.id} className="space-y-2">
                  <h3 className="text-lg font-semibold">{s.heading}</h3>
                  <p className="speakable-answer text-sm md:text-base leading-relaxed">{s.answer}</p>
                  {s.facts?.length ? (
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                      {s.facts.map((f) => (
                        <div key={f.label}>
                          <span className="text-xs uppercase text-muted-foreground block">{f.label}</span>
                          <strong>{f.value}</strong>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {s.details?.length ? (
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {s.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 mt-0.5 text-primary shrink-0" aria-hidden />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </CardContent>
          </Card>

          <EntityDefinitionsModule items={data.entityDefinitions} />
          <TravellerChainModule chain={data.travellerChain} />
          <AccommodationModule data={data.accommodation} />
          <EvidenceRegisterModule refs={data.evidenceRefs} reviewDate={data.reviewDate} />
        </div>
      </div>
    </section>
  );
};

export default ForwardRouteKnowledgeLayer;
