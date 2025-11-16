import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I book a cab with City Cabs Outstation?",
    answer: "You can book a cab by calling +91 84282 97982, through WhatsApp, or by filling out our online booking form. Our team will confirm your booking within minutes."
  },
  {
    question: "What are your operating hours?",
    answer: "We operate 24/7 throughout the year. You can book a cab at any time, day or night, including holidays and weekends."
  },
  {
    question: "Do you provide one-way cab services?",
    answer: "Yes, we offer one-way cab services at competitive rates. You only pay for the distance traveled without any return charges."
  },
  {
    question: "Are your drivers experienced and verified?",
    answer: "All our drivers are professionally trained, experienced, and undergo thorough background verification. They are well-versed with routes and committed to passenger safety."
  },
  {
    question: "What is your cancellation policy?",
    answer: "Free cancellation is available up to 6 hours before the scheduled pickup time. Cancellations made within 6 hours may incur a nominal charge."
  },
  {
    question: "Do you provide airport pickup and drop services?",
    answer: "Yes, we specialize in Chennai Airport (MAA) transfers with flight tracking, meet & greet services, and on-time guarantee."
  },
  {
    question: "What types of vehicles do you offer?",
    answer: "We offer a range of well-maintained vehicles including sedans, SUVs, and luxury cars to suit your comfort and budget requirements."
  },
  {
    question: "How is the fare calculated?",
    answer: "Fares are calculated based on distance, vehicle type, and trip duration. We provide transparent pricing with no hidden charges. You'll receive a quote before booking."
  },
  {
    question: "Can I make multiple stops during my journey?",
    answer: "Yes, you can request multiple stops. For full-day and hourly rental packages, multiple stops are included within the package limits."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash, UPI, credit/debit cards, and all major digital payment methods for your convenience."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our cab booking services
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left hover:no-underline">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      {/* JSON-LD Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        })}
      </script>
    </section>
  );
};

export default FAQ;
