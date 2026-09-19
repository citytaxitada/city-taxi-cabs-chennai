import RoutePageTemplate from "./routes/RoutePageTemplate";

const ChennaiToTirupatiCab = () => {
  return (
    <RoutePageTemplate
      from="Chennai"
      to="Tirupati"
      distance="140 km"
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
          answer: "The journey from Chennai to Tirupati takes approximately 2.5-3 hours for the 140 km run via NH716 through Tiruvallur, Nagari and Puttur. Add about an hour for the Alipiri ghat climb to Tirumala."
        },
        {
          question: "Do you provide Tirupati darshan trip packages from Chennai?",
          answer: "We provide the transport: round-trip pickup from Chennai, the ghat climb to Tirumala, waiting at the Tirumala parking area while you complete darshan, and the return drive. Darshan tickets and sevas are not part of it — those are booked only through TTD on ttdevasthanams.ap.gov.in."
        },
        {
          question: "Can you drop directly at the Tirumala temple?",
          answer: "Our cab climbs the Alipiri ghat road and drops at the Tirumala parking area; vehicles cannot go beyond the designated parking, and you walk or take the free TTD shuttle from there. For elderly passengers we drop as close as the parking rules allow and the driver waits until you return."
        },
        {
          question: "Is an early morning Tirupati cab available from Chennai?",
          answer: "Yes, we operate 24/7. Pilgrims with an early Special Entry Darshan slot usually leave Chennai in the small hours; those collecting a free Slotted Sarva Darshan token travel the previous evening, since the Tirupati token counters open at midnight for the next day."
        },
        {
          question: "What does the round trip include?",
          answer: "Pick-up from Chennai, the drive to Tirupati and up the Alipiri ghat road, waiting time at the Tirumala parking area, the return journey, toll charges and driver bata. Temple tickets, sevas, TTD accommodation and food are not included."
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
