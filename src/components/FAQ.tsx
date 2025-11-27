import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I book an outstation cab from Chennai?",
    answer: "Booking a cab with City Cabs Chennai is easy! You can book instantly by calling +91 84282 97982, messaging us on WhatsApp at +91 84282 97982, or filling out our online booking form on the website. Our team will confirm your booking within minutes and send you the driver details before your trip. We operate 24/7, so you can book anytime."
  },
  {
    question: "What is the one-way cab fare from Chennai to Bangalore?",
    answer: "One-way cab fare from Chennai to Bangalore starts from ₹4,200 for a sedan and ₹6,000 for an SUV. The fare includes distance charges of approximately 350km. Additional charges apply for tolls (₹500-600), parking, and night surcharges if applicable. For accurate quotes based on your specific pickup and drop location, contact us with your travel details."
  },
  {
    question: "Do you provide airport pickup services in Chennai?",
    answer: "Yes, we specialize in Chennai Airport (MAA) transfers with reliable pickup and drop services. Our drivers track your flight arrivals in real-time and provide meet & greet services at the terminal. Airport transfer fares range from ₹600-₹2,500 depending on your destination within Chennai and vehicle type chosen. We're available 24/7 for all domestic and international flights."
  },
  {
    question: "Are your drivers experienced and verified for outstation trips?",
    answer: "Absolutely! All our drivers undergo thorough background verification, possess valid licenses, and have extensive experience driving on highways and long-distance routes. They are professionally trained, well-versed with popular routes across Tamil Nadu, Karnataka, Andhra Pradesh, and Kerala, and are committed to passenger safety and comfort throughout the journey."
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
    answer: "Outstation one-way fares are calculated at ₹14-15/km for sedans and ₹20-21/km for SUVs, with minimum kilometer charges based on the route. Round trip fares are ₹13/km for sedans and ₹17/km for SUVs with a minimum of 250km per day. Additional charges include driver bata (₹400-600/day), toll charges (actual), parking fees, night surcharges (10-20% for trips between 10 PM-6 AM), and applicable GST. We provide transparent pricing with no hidden charges."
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
    answer: "Yes, for one-way drop trips, minimum kilometer charges of 140km apply for certain routes to cover the return fuel costs for the driver. This ensures sustainable pricing while offering you the convenience of one-way service. The minimum charge varies based on your specific destination and route. Contact our team with your travel details for an accurate quote and transparent pricing."
  },
  {
    question: "Can I book a cab for multiple days or outstation tour packages?",
    answer: "Absolutely! We offer flexible multi-day tour packages for family vacations, honeymoon trips, corporate travel, and group tours. Our customizable packages cover popular destinations like Ooty-Coonoor-Mysore circuit, Kodaikanal tour, Rameshwaram-Madurai temple circuit, Pondicherry-Mahabalipuram coastal tour, and Kerala backwaters exploration. Packages include vehicle, driver, fuel, and driver accommodation. Contact us with your itinerary and we'll create a personalized package for you."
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
