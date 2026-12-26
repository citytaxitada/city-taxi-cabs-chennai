import EkamHubBlock from "@/components/seo/EkamHubBlock";
import { Card, CardContent } from "@/components/ui/card";
import { TADA_HUB_INTRO, TADA_HUB_GROUPS, TADA_HUB_FAQS } from "@/data/tadaHubContent";

const TadaHubBlock = () => (
  <section className="py-10" aria-labelledby="tada-hub-heading">
    <div className="container mx-auto px-4 max-w-5xl">
      <h2 id="tada-hub-heading" className="text-2xl md:text-3xl font-bold mb-3">
        Tada Taxi Hub: Ekam, Sri City, Stations and Temple Trips
      </h2>
      <p className="speakable-direct-answer text-muted-foreground mb-6">{TADA_HUB_INTRO}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {TADA_HUB_GROUPS.map((g) => (
          <Card key={g.id}>
            <CardContent className="p-5">
              <h3 className="font-semibold text-lg mb-2">{g.heading}</h3>
              <p className="text-sm text-muted-foreground mb-3">{g.answer}</p>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {g.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
      <h3 className="font-semibold text-xl mt-8 mb-3">Tada hub questions</h3>
      <dl className="space-y-3">
        {TADA_HUB_FAQS.map((f) => (
          <div key={f.question}>
            <dt className="font-medium">{f.question}</dt>
            <dd className="text-sm text-muted-foreground">{f.answer}</dd>
          </div>
        ))}
      </dl>
    </div>
    <EkamHubBlock />
  </section>
);

export default TadaHubBlock;
