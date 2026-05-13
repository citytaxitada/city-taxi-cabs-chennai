import RoutePageTemplate from "./routes/RoutePageTemplate";

const ChennaiToTirupatiCab = () => {
  return (
    <RoutePageTemplate
      from="Chennai"
      to="Tirupati"
      distance="135 km"
      duration="2.5-3 hours"
      sedanFare="3,500"
      suvFare="6,700"
      maxiCabFare="15,700"
      tollCharges="₹500-700"
      permitCharges="₹500 (AP permit)"
      highlights={[
        "Direct service to Tirumala temple entrance",
        "Drivers familiar with temple timings and VIP darshan",
        "Comfortable vehicles for elderly pilgrims",
        "Wheelchair assistance available on request",
        "Round trip packages for same-day darshan",
        "24/7 service for early morning darshan slots"
      ]}
      faqs={[
        {
          question: "What is the cab fare from Chennai to Tirupati?",
          answer: "Chennai to Tirupati cab fare starts from ₹3,500 for Sedan, ₹6,700 for SUV, and ₹15,700 for Tempo Traveller. Additional charges include toll (₹500-700), AP permit (₹500), and driver bata (₹400/day)."
        },
        {
          question: "How long does it take to reach Tirupati from Chennai?",
          answer: "The journey from Chennai to Tirupati takes approximately 2.5-3 hours. The distance is around 135 km via NH48. Travel time may vary based on traffic at toll plazas."
        },
        {
          question: "Do you provide Tirupati darshan packages from Chennai?",
          answer: "Yes, we offer complete Tirupati Balaji darshan packages including round-trip transportation, waiting time at Tirumala, and assistance for elderly passengers. Packages start from ₹4,500 for sedan. VIP darshan tickets can be arranged separately."
        },
        {
          question: "Can you drop directly at Tirumala temple?",
          answer: "Private vehicles are not allowed beyond the first ghat road. We drop you at Tirumala bus stand from where free shuttle buses or walking path leads to the temple. For elderly/disabled passengers, we arrange wheelchair assistance."
        },
        {
          question: "Is early morning Tirupati cab available from Chennai?",
          answer: "Yes, we operate 24/7. For early morning darshan slots (3-6 AM), we recommend departure from Chennai by midnight or stay overnight in Tirupati. Our drivers are experienced in night driving."
        },
        {
          question: "What is included in Tirupati round trip package?",
          answer: "Round trip package includes pick-up from Chennai, drop at Tirumala bus stand, waiting time (up to 8 hours), return journey, toll charges, and driver bata. Temple tickets and food are not included."
        }
      ]}
      popularStops={[
        "Tirumala Temple",
        "Padmavathi Temple",
        "ISKCON Temple",
        "Sri Kalahasti",
        "Chandragiri Fort",
        "Talakona Waterfalls"
      ]}
      bestTimeToTravel="For Tirumala darshan, start early morning (4-5 AM) from Chennai to reach by 7-8 AM. Weekdays are less crowded. Avoid public holidays and festival seasons for shorter queue times."
      routeDescription="Book your Chennai to Tirupati cab for a spiritual journey to the world-famous Tirumala Tirupati temple, one of the richest and most visited Hindu temples in the world. The 135 km journey takes approximately 2.5-3 hours via well-maintained highways. Our experienced drivers are familiar with temple timings, parking areas, and can guide you through the darshan process. We offer special packages for elderly pilgrims with wheelchair assistance and comfortable vehicles. Whether you need a one-way drop or round-trip with waiting time for darshan, City Cabs Chennai ensures a hassle-free pilgrimage experience."
      slug="chennai-to-tirupati-taxi"
    />
  );
};

export default ChennaiToTirupatiCab;
