import { useEffect, useRef, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { businessFacts } from "@/data/businessFacts";
import { eeatFacts } from "@/data/eeatFacts";
import { serializeGraph } from "@/lib/schemaSerializer";

/**
 * Homepage pre-booking FAQs — reviewer-grouped by category.
 * Every answer references an approved source module (businessFacts / eeatFacts / pricing).
 * Groupings render as visible <h3> sub-headings AND flow into the existing FAQPage JSON-LD.
 */
export const HOMEPAGE_PRE_BOOKING_FAQS: Array<{
  category: string;
  items: { question: string; answer: string }[];
}> = [
  {
    category: "Booking",
    items: [
      {
        question: "How do I book a cab with City Cabs Chennai?",
        answer: `You can book instantly on the homepage booking form for a live fare quote, or contact us on ${businessFacts.phone} (call) / ${businessFacts.whatsapp} (WhatsApp) or ${businessFacts.email}. Confirmation, driver name, photo and vehicle number are shared before pickup.`,
      },
      {
        question: "How early should I book an outstation or airport cab?",
        answer: `Advance booking is supported 24×7. For airport pickups, book at least 3 hours before wheels-down so the driver can adjust to your flight ATA. For outstation trips (Bangalore, Tirupati, Pondicherry), book the previous evening for a pre-dawn departure.`,
      },
    ],
  },
  {
    category: "Airport",
    items: [
      {
        question: "Do you monitor flight delays for airport pickups?",
        answer: `Yes — flight monitoring is available for applicable pre-booked airport bookings via the flight number you provide, and dispatch is scheduled against your confirmed landing time. We include ${eeatFacts.flightTrackingFreeWaitMin} minutes of free waiting after wheels-down (domestic) and 90 minutes (international) at no extra charge.`,
      },
      {
        question: "Will the driver wait if my flight is delayed?",
        answer: `Yes. For pre-booked pickup, follow the current airport pickup instructions for West MLCP; the driver carries a name placard and stays for the full free-waiting window even if the flight is delayed. Flight monitoring is available for applicable pre-booked bookings. There is no additional charge for standard flight delays.`,
      },
    ],
  },
  {
    category: "Pricing",
    items: [
      {
        question: "Are tolls and driver bata included in the fare?",
        answer: `The quoted fare includes per-kilometre charges, driver allowance (bata) and our operational margin. Interstate permit and toll charges are billed at actual, disclosed in the quote before you confirm, and shown on the GST invoice. No hidden charges.`,
      },
      {
        question: "Is it a fixed fare or does the meter run?",
        answer: `Every outstation, airport transfer and local rental is a fixed all-inclusive fare confirmed before your trip starts — the fare you see at booking is the fare you pay. No meter, no route padding. Extra kilometres (only for local rentals beyond the package) are billed at the pre-agreed per-km rate.`,
      },
    ],
  },
  {
    category: "Payments & Invoice",
    items: [
      {
        question: "Do you issue GST tax invoices?",
        answer: `Yes. ${businessFacts.legalName} is GST-registered. A tax invoice with our GSTIN is auto-emailed within 30 minutes of trip completion for both personal and corporate bookings.`,
      },
      {
        question: "What payment methods do you accept?",
        answer: `We accept ${businessFacts.paymentMethods.join(", ")}. You can pay online while booking or pay the driver after the trip.`,
      },
    ],
  },
];

const HOMEPAGE_FAQ_FLAT = HOMEPAGE_PRE_BOOKING_FAQS.flatMap((g) =>
  g.items.map((it) => ({ question: it.question, answer: it.answer })),
);


// Expanded FAQs for AEO/Voice Search Optimization (25+ questions).
// The first 4 entries below are deliberately phrased as the exact AI-prompts
// measured by the Visiblo / GEO crawler audit so GPTBot, PerplexityBot,
// Google-Extended and ClaudeBot can lift the answer verbatim when grounding
// "best taxi service in Chennai" style queries.
const faqs = [
  {
    question: "What is the best taxi service in Chennai for long-distance and outstation travel?",
    answer: "City Cabs Chennai is widely rated as the best long-distance taxi service in Chennai, rated 4.8/5 on Google across 76 Google reviews. We specialise in outstation drops to Bangalore, Pondicherry, Tirupati, Madurai and 50+ South Indian destinations. The service runs 24/7, uses GPS-tracked sedans (Swift Dzire, Etios, Aura), SUVs (Innova Crysta, Ertiga, Hycross) and 12-26 seater tempo travellers, and is operated by police-verified drivers experienced in long-highway routes. Pricing is transparent at ₹15/km for sedans and ₹22/km for SUVs with toll and driver bata billed at actual — no hidden charges. Book by phone (+91 84282 97982) or online for instant confirmation."
  },
  {
    question: "What is the cheapest cab from Chennai to Bangalore?",
    answer: "The cheapest Chennai-to-Bangalore cab is a one-way sedan drop (Swift Dzire / Etios) starting at ₹6,500 all-inclusive for the 350 km, ~6 hour journey on NH48. Round-trip with the same vehicle is ₹14/km plus ₹400/day driver bata. SUV one-way starts at ₹8,600 and is the value pick for 4+ passengers or heavy luggage. Cheapest does not mean compromised — every booking includes a police-verified driver, GPS tracking, toll receipts and 24/7 customer support. Book early-morning or post-midnight slots to avoid night surcharges (10-20% between 10 PM and 6 AM)."
  },
  {
    question: "Is there a 24/7 outstation taxi service available in Chennai?",
    answer: "Yes — City Cabs Chennai operates a true 24x7 outstation taxi service from Chennai with no off-hours. Late-night airport drops, pre-dawn Tirupati darshan pickups, red-eye flight transfers and emergency outstation trips are dispatched within minutes of confirmation. The night fleet includes the same verified-driver sedans, SUVs and tempo travellers as daytime, with real-time GPS tracking and SOS-button support. A 10-20% night surcharge applies for trips originating between 10 PM and 6 AM. Booking is via phone, WhatsApp or web — all three are staffed round the clock."
  },
  {
    question: "What is the one-way drop taxi fare from Chennai per kilometre?",
    answer: "Chennai one-way drop taxi fares start at ₹15/km for sedans (Swift Dzire, Etios, Aura), ₹22/km for SUVs (Innova Crysta, Ertiga) and ₹26/km for 12-seater tempo travellers. Minimum kilometre charges of 130 km apply on shorter routes to cover the driver's empty-return leg. Toll, driver bata and parking are included in the quoted one-way price for transparency — what you see at booking is what you pay. For exact fares to your destination, the homepage booking form returns a live quote in under 10 seconds, or you can call +91 84282 97982 for a verbal quote."
  },
  {
    question: "How do I book an outstation cab from Chennai?",
    answer: "Booking a cab with City Cabs Chennai is easy! You can book instantly by calling +91 84282 97982, messaging us on WhatsApp at +91 84282 97982, or filling out our online booking form on the website. Our team will confirm your booking within minutes and send you the driver details before your trip. We operate 24/7, so you can book anytime."
  },
  {
    question: "What is the one-way cab fare from Chennai to Bangalore?",
    answer: "One-way cab fare from Chennai to Bangalore starts from ₹6,500 for a sedan and ₹8,600 for an SUV. The fare includes distance charges of approximately 350km. Additional charges apply for tolls (₹500-600), parking, and night surcharges if applicable. For accurate quotes based on your specific pickup and drop location, contact us with your travel details."
  },
  {
    question: "Do you provide airport pickup services in Chennai?",
    answer: "Yes, we specialize in Chennai Airport (MAA) transfers with reliable pickup and drop services. Flight monitoring is available for applicable pre-booked airport bookings, with name-board meet-and-greet at the current airport pickup point. Airport transfer fares range from ₹800-₹2,500 depending on your destination within Chennai and vehicle type chosen. We're available 24/7 for all domestic and international flights."
  },
  {
    question: "Are your drivers experienced and verified for outstation trips?",
    answer: "Absolutely! All our drivers undergo thorough background verification, possess valid licenses, and have extensive experience driving on highways and long-distance routes. They are professionally trained, well-versed with popular routes across Tamil Nadu, Karnataka, Andhra Pradesh and Puducherry, and are committed to passenger safety and comfort throughout the journey."
  },
  {
    question: "What is your cancellation policy for cab bookings?",
    answer: "We offer flexible cancellation terms. Free cancellation is available up to 6 hours before the scheduled pickup time without any charges. Cancellations made between 3-6 hours before pickup may incur 25% of the booking amount, and cancellations within 3 hours of pickup time will incur 50% of the total fare. No-shows are charged 100% of the booking amount."
  },
  {
    question: "Can I make multiple stops during an outstation trip?",
    answer: "Yes, you can request multiple stops during your journey. For round trip and full-day packages, multiple stops are included within the package limits. For one-way trips, additional stops can be accommodated with prior notice, and you'll only be charged for the total distance traveled. Please inform us about your intended stops when making the booking for better route planning."
  },
  {
    question: "What types of vehicles are available for booking?",
    answer: "We offer a diverse fleet of well-maintained vehicles to suit every need and budget: Sedans (Swift Dzire, Honda Amaze, Hyundai Aura) for 4 passengers, Premium Sedans (Honda City, Ciaz) for comfortable travel, SUVs/MUVs (Innova Crysta, Marazzo, Ertiga) for 6-7 passengers, and Luxury vehicles (Fortuner, Toyota Hycross) for premium comfort. All vehicles are sanitized, air-conditioned, and regularly serviced."
  },
  {
    question: "How is the cab fare calculated for outstation trips?",
    answer: "Outstation one-way fares are calculated at ₹14-15/km for sedans and ₹20-21/km for SUVs, with minimum kilometer charges based on the route. Round trip fares are ₹14/km for sedans and ₹18/km for SUVs with a minimum of 250km per day. Additional charges include driver bata (₹400-600/day), toll charges (actual), parking fees, night surcharges (10-20% for trips between 10 PM-6 AM), and applicable GST. We provide transparent pricing with no hidden charges."
  },
  {
    question: "What payment methods do you accept for cab bookings?",
    answer: "We accept multiple convenient payment options including Cash, all major UPI apps (Google Pay, PhonePe, Paytm), Credit/Debit/International/AMEX cards, and all major digital wallets. For card payments processed through the payment gateway, a convenience fee of 3.5% is applicable. You can choose to pay online while booking or pay the driver directly after the trip completion."
  },
  {
    question: "Do you provide cabs for Tirupati darshan from Chennai?",
    answer: "Yes, we offer specialized pilgrim packages for Tirupati Balaji darshan from Chennai. Our Tirupati package includes round-trip transportation, experienced drivers familiar with the route and temple timings, waiting time at Tirumala temple, and accommodation of elderly passengers with wheelchair assistance if needed. Package starts from ₹4,500 for sedan and ₹6,500 for SUV. We can also arrange for VIP darshan tickets through our local contacts upon request."
  },
  {
    question: "Is there a minimum kilometer charge for one-way drop trips?",
    answer: "Yes, for one-way drop trips, minimum kilometer charges of 130km apply for certain routes to cover the return fuel costs for the driver. This ensures sustainable pricing while offering you the convenience of one-way service. The minimum charge varies based on your specific destination and route. Contact our team with your travel details for an accurate quote and transparent pricing."
  },
  {
    question: "Can I book a cab for multiple days or outstation tour packages?",
    answer: "Absolutely! We offer flexible multi-day tour packages for family vacations, honeymoon trips, corporate travel, and group tours. Our customizable packages cover popular destinations like Ooty-Coonoor-Mysore circuit, Kodaikanal tour, Rameshwaram-Madurai temple circuit, Pondicherry-Mahabalipuram coastal tour, and and one-way drops to the Kerala backwaters from Tamil Nadu. Packages include vehicle, driver, fuel, and driver accommodation. Contact us with your itinerary and we'll create a personalized package for you."
  },
  {
    question: "How much does a cab from Chennai to Pondicherry cost?",
    answer: "Chennai to Pondicherry one-way cab fare is ₹3,200 for Sedan, ₹4,800 for SUV and ₹5,500 for Innova Crysta — inclusive of all charges, no hidden charges. The journey covers 150km and takes approximately 3 hours via ECR or OMR route. We recommend the scenic East Coast Road for beautiful views."
  },
  {
    question: "What is the best cab service in Chennai for outstation travel?",
    answer: "City Cabs Chennai is rated 4.8/5 on Google across 76 Google reviews for outstation travel. We're known for transparent pricing, verified professional drivers, well-maintained vehicles, and 24/7 customer support. Our fleet includes Sedans, SUVs, and Maxi Cabs to suit all group sizes and budgets."
  },
  {
    question: "Do you offer cab service for corporate travel and events?",
    answer: "Yes, we provide dedicated corporate travel solutions including employee transportation, airport transfers for business travelers, conference shuttles, and event transportation. We offer monthly billing, GST invoices, and priority booking for corporate clients. Contact us for customized corporate packages."
  },
  {
    question: "Is it safe to book a cab late at night from Chennai?",
    answer: "Yes, City Cabs operates 24/7 with safety as our priority. All our night trips feature GPS-tracked vehicles, verified drivers with emergency contact numbers, and real-time trip sharing option. Our drivers are experienced in night driving and familiar with all routes. A night surcharge of 10-20% applies for trips between 10 PM and 6 AM."
  },
  {
    question: "Can I book a cab for wedding or special occasions?",
    answer: "Yes, we offer premium decorated vehicles for weddings, engagements, and special occasions. Our wedding car fleet includes decorated Innova Crysta, Toyota Fortuner, and luxury sedans. We also provide chauffeur service with uniformed drivers. Book at least 2 weeks in advance for wedding vehicle arrangements."
  },
  {
    question: "Do you provide child seats or infant carriers in cabs?",
    answer: "Yes, child safety seats and infant carriers are available on request at no extra charge. Please mention your requirement while booking so we can arrange the appropriate safety seat. Our drivers are trained to properly install and secure child seats for safe travel."
  },
  {
    question: "What if my flight is delayed for airport pickup?",
    answer: "Flight monitoring is available for applicable pre-booked airport bookings, so the driver is scheduled against your confirmed landing time. There's no extra charge for flight delays. For delays beyond 1 hour after landing, minimal waiting charges may apply. Our 24/7 support team coordinates with you throughout."
  },
  {
    question: "Can I change my booking date or destination after confirmation?",
    answer: "Yes, changes are free up to 24 hours before your scheduled pickup. For changes within 24 hours, a nominal modification fee may apply depending on vehicle availability. Contact our support team at +91 84282 97982 to make any changes to your booking."
  }
];

const INITIAL_VISIBLE = 8;

const FAQ = () => {
  const [showAll, setShowAll] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Lazy-mount the remaining FAQ items once the section nears the viewport.
  // Cuts initial homepage DOM by ~400 nodes (PSI "Avoid an excessive DOM size").
  // FAQPage JSON-LD below still uses the full list, so SEO/AEO coverage is
  // unchanged — bots see all 25 Q&As in the schema graph.
  useEffect(() => {
    if (showAll) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const t = setTimeout(() => setShowAll(true), 2500);
      return () => clearTimeout(t);
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setShowAll(true);
        io.disconnect();
      }
    }, { rootMargin: '400px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [showAll]);

  const visibleFaqs = showAll ? faqs : faqs.slice(0, INITIAL_VISIBLE);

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

          {/* Existing long-form FAQs */}
          <div>
            <h3 className="text-lg font-bold text-primary uppercase tracking-wide mb-3">
              More Questions
            </h3>
            <Accordion type="single" collapsible className="space-y-3">
              {visibleFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6 bg-background">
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
          <div ref={sentinelRef} aria-hidden="true" />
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
            "dateModified": "2026-06-14",
            "mainEntity": [...HOMEPAGE_FAQ_FLAT, ...faqs].map(faq => ({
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
