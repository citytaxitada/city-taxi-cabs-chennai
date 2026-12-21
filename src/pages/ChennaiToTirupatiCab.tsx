import RoutePageTemplate from "./routes/RoutePageTemplate";

const ChennaiToTirupatiCab = () => {
  return (
    <RoutePageTemplate
      from="Chennai"
      to="Tirupati"
      metaTitle="Chennai to Tirupati Taxi ₹3,500 | 160 km · Same-Day Darshan"
      metaDescription="Chennai to Tirupati cab ₹3,500 sedan, ₹5,800 SUV (160 km, 3 hrs via NH716). Same-day darshan Innova ₹6,500. WhatsApp 84282 97982 · 24/7."
      distance="160 km"
      duration="3 hours"
      sedanFare="3,500"
      suvFare="5,800"
      maxiCabFare="15,700"
      tollCharges="₹500-700"
      permitCharges="₹500 (AP permit)"
      highlights={[
        "Alipiri ghat climb to the Tirumala parking area, second ghat road on the way down",
        "Drivers who know the token counters, Alipiri toll gate check and parking routine",
        "Pickup timed to your darshan slot — Special Entry, SSD token or footpath climb",
        "Comfortable vehicles for elderly pilgrims, driver waits through the darshan",
        "Tiruchanur, Kapila Theertham, Sri Kalahasti and Kanipakam added on request",
        "24/7 service on advance booking, including midnight departures for early darshan"
      ]}
      faqs={[
        {
          question: "What is the cab fare from Chennai to Tirupati?",
          answer: "Chennai to Tirupati cab fare starts from ₹3,500 for Sedan, ₹5,800 for SUV, and ₹15,700 for Tempo Traveller. Additional charges include toll (₹500-700), AP permit (₹500), and driver bata (₹500/day sedan, ₹600/day SUV)."
        },
        {
          question: "How long does it take to reach Tirupati from Chennai?",
          answer: "The journey from Chennai to Tirupati takes approximately 3 hours for the 160 km run via NH716 through Tiruvallur, Nagari and Puttur. Add about an hour for the Alipiri ghat climb to Tirumala."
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
          answer: "Yes, we operate 24/7 on advance booking. Pilgrims with an early Special Entry Darshan slot usually leave Chennai in the small hours; those collecting a free Slotted Sarva Darshan token travel the previous evening, since the Tirupati token counters open at midnight for the next day."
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
      bestTimeToTravel="Fix the darshan first and set the pickup backwards from it. Weekdays are far less crowded than Friday to Sunday, and Brahmotsavam, Vaikunta Ekadasi and Ratha Saptami see the heaviest queues of the year."
      routeDescription="Book your Chennai to Tirupati cab for the journey to Sri Venkateswara Swamy Temple at Tirumala, the most visited Hindu pilgrimage site in the world. The 160 km drive takes about 3 hours on NH716 via Tiruvallur, Nagari and Puttur, followed by the Alipiri ghat road up to the hill. Our drivers know the ghat road, the Alipiri toll gate check and the Tirumala parking routine, and wait there while you complete darshan. Below you will find the darshan types TTD offers, where free tokens are issued in Tirupati, how the official booking portal works and which temples are worth adding on the return leg — each with its source and the date we last verified it. We provide the transport only; darshan tickets and sevas come from TTD."
      slug="chennai-to-tirupati-taxi"
    />
  );
};

export default ChennaiToTirupatiCab;
