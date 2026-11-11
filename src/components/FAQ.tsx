import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { serializeGraph } from "@/lib/schemaSerializer";
import { HOMEPAGE_FAQ_GROUPS, HOMEPAGE_FAQS } from "@/data/homepageFaqFacts";

/**
 * Homepage FAQ — 14–16 focused direct answers. Content lives ONLY in
 * src/data/homepageFaqFacts.ts, which the prerender plugin also reads for the
 * static no-JavaScript FAQ, so raw HTML and the hydrated page match.
 */
export const HOMEPAGE_PRE_BOOKING_FAQS = HOMEPAGE_FAQ_GROUPS;
const HOMEPAGE_FAQ_FLAT = HOMEPAGE_FAQS;

const FAQ = () => {
  return (
    <section id="faq" className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our Chennai cab booking services
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-10">
          {/* Grouped pre-booking FAQs (reviewer refinement — visible categorisation). */}
          {HOMEPAGE_PRE_BOOKING_FAQS.map((group) => (
            <div key={group.category}>
              <h3 className="text-lg font-bold text-primary uppercase tracking-wide mb-3">
                {group.category}
              </h3>
              <Accordion type="single" collapsible className="space-y-3">
                {group.items.map((faq, idx) => (
                  <AccordionItem
                    key={`${group.category}-${idx}`}
                    value={`pre-${group.category}-${idx}`}
                    className="border rounded-lg px-6 bg-background"
                  >
                    <AccordionTrigger headingLevel="h4" className="text-left hover:no-underline min-h-12 py-4">

                      <span className="font-semibold">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground faq-answer">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

        </div>

      </div>

      {/* JSON-LD Schema for FAQPage - Single source of truth for homepage FAQ schema.
          dateModified is a STATIC content-update date. Previously we set it via
          new Date() on every render — that made Googlebot see a fresh timestamp
          on every crawl, training the schema as low-stability and reducing AI/
          rich-result eligibility. Update FAQ_CONTENT_UPDATED when answers change. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeGraph({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": "https://cabschennai.in/#faqpage",
            "dateModified": "2026-11-11",
            "mainEntity": HOMEPAGE_FAQ_FLAT.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })
        }}
      />
    </section>
  );
};

export default FAQ;
