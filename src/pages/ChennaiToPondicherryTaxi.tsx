import RoutePageTemplate from "./routes/RoutePageTemplate";

const ChennaiToPondicherryTaxi = () => {
  return (
    <RoutePageTemplate
      from="Chennai"
      to="Pondicherry"
      distance="150 km"
      duration="3-3.5 hours"
      sedanFare="3,000"
      suvFare="4,500"
      maxiCabFare="11,600"
      tollCharges="₹100-150"
      highlights={[
        "Scenic East Coast Road (ECR) route with ocean views",
        "Well-maintained highways with minimal traffic",
        "Professional drivers familiar with the route",
        "24/7 booking with instant confirmation",
        "One-way and round trip options available",
        "Airport pickup from Chennai Airport included"
      ]}
      faqs={[
        {
          question: "What is the cab fare from Chennai to Pondicherry?",
          answer: "Chennai to Pondicherry cab fare starts from ₹3,000 for Sedan (Swift Dzire, Hyundai Aura), ₹4,500 for SUV (Innova, Crysta), and ₹11,600 for Tempo Traveller. Toll charges (₹100-150) and driver bata (₹400/day) are extra."
        },
        {
          question: "How long does it take to reach Pondicherry from Chennai by cab?",
          answer: "The journey from Chennai to Pondicherry takes approximately 3-3.5 hours via ECR (East Coast Road). The distance is around 150 km. Traffic conditions and route choice can affect travel time."
        },
        {
          question: "Which route is better - ECR or OMR to Pondicherry?",
          answer: "Both routes are good. ECR (East Coast Road) is more scenic with beautiful coastal views and beaches. OMR connects to ECR and is ideal if starting from IT corridor areas. We recommend ECR for leisure travelers."
        },
        {
          question: "Can I book a one-way cab from Chennai to Pondicherry?",
          answer: "Yes! We offer one-way drop service from Chennai to Pondicherry. You only pay for the one-way journey without return charges. Minimum kilometer charges apply based on the route."
        },
        {
          question: "Is Pondicherry cab service available from Chennai Airport?",
          answer: "Yes, we provide direct cab service from Chennai Airport (MAA) to Pondicherry. Our drivers track your flight and wait at the arrivals terminal. Book at least 4 hours in advance for airport pickups."
        },
        {
          question: "What are the popular stops between Chennai and Pondicherry?",
          answer: "Popular stops include Mahabalipuram (Shore Temple), Crocodile Bank, Alamparai Fort, and Auroville. We can arrange stops at any of these locations during your journey at no extra charge."
        }
      ]}
      popularStops={[
        "Mahabalipuram",
        "Crocodile Bank",
        "Alamparai Fort",
        "Auroville",
        "Paradise Beach",
        "Promenade Beach"
      ]}
      bestTimeToTravel="Early morning (5-7 AM) departure is recommended to avoid city traffic and enjoy the scenic ECR drive. Weekdays are less crowded than weekends."
      routeDescription="Travel from Chennai to Pondicherry in comfort with City Cabs Chennai. The 150 km journey via the scenic East Coast Road (ECR) offers breathtaking views of the Bay of Bengal, pristine beaches, and historical monuments. Pondicherry, the French colonial town, is famous for its unique blend of French and Tamil culture, Auroville, serene beaches, and vibrant nightlife. Our experienced drivers ensure a safe and comfortable journey, with options to stop at popular attractions like Mahabalipuram and Crocodile Bank along the way. Book your Chennai to Pondicherry cab today for a memorable trip."
      slug="chennai-to-pondicherry-taxi"
    />
  );
};

export default ChennaiToPondicherryTaxi;
