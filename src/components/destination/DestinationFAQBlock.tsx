import { Helmet } from "react-helmet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buildLinkedGraph } from "@/lib/entityGraph";
import { serializeGraph } from "@/lib/schemaSerializer";

interface Props {
  destinationName: string;
  path: string;
  faqs: Array<{ question: string; answer: string }>;
}

/**
 * Renders destination-specific FAQs with inline FAQPage JSON-LD that
 * references the page's WebPage @id via buildLinkedGraph. Google's
 * guidance: only add FAQPage schema when the FAQ content is actually
 * visible on the page — that's exactly what this component does.
 */
const DestinationFAQBlock = ({ destinationName, path, faqs }: Props) => {
  if (!faqs?.length) return null;

  const graph = buildLinkedGraph({
    path,
    name: `Chennai to ${destinationName} — Travel FAQs`,
    faqs,
    speakableSelectors: [`#destination-faqs-${slug(destinationName)} h2`],
  });

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{serializeGraph(graph)}</script>
      </Helmet>
      <section
        id={`destination-faqs-${slug(destinationName)}`}
        className="py-12 bg-muted/30"
        aria-labelledby={`dfaq-heading-${slug(destinationName)}`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2
              id={`dfaq-heading-${slug(destinationName)}`}
              className="text-2xl md:text-3xl font-bold mb-6"
            >
              {destinationName} travel FAQs — practical answers
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`dest-faq-${index}`}
                  className="border rounded-lg px-6 bg-card"
                >
                  <AccordionTrigger className="text-left hover:no-underline">
                    <span className="font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
};

function slug(s: string) {
  return s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export default DestinationFAQBlock;
