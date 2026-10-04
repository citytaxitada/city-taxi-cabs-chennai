import RoutePageTemplate from "./routes/RoutePageTemplate";
import {
  BANGALORE_TEXT,
  BANGALORE_FAQS,
  BANGALORE_DIRECT_ANSWER,
  BANGALORE_ROUTE_1,
  BANGALORE_ROUTE_2,
  BANGALORE_ROUTE_2_CAVEAT,
  BANGALORE_TIME_CAVEAT,
} from "@/data/bangaloreFacts";

const ChennaiToBangaloreTaxi = () => {
  return (
    <RoutePageTemplate
      from="Chennai"
      to="Bangalore"
      distance={BANGALORE_TEXT.distance}
      duration="about 6 hours"
      sedanFare={BANGALORE_TEXT.sedanNum}
      suvFare={BANGALORE_TEXT.suvNum}
      maxiCabFare={BANGALORE_TEXT.tempoNum}
      tollCharges="included on the standard route"
      published={{
        crystaFare: BANGALORE_TEXT.crystaNum,
        directAnswer: BANGALORE_DIRECT_ANSWER,
        footnote: `Published one-way fares are inclusive of all standard charges on the standard route. ${BANGALORE_ROUTE_2_CAVEAT}`,
      }}
      highlights={[
        `Standard published route: ${BANGALORE_ROUTE_1}`,
        `Alternate route: ${BANGALORE_ROUTE_2} — AP permit and toll may apply`,
        "Published one-way fares inclusive of all standard charges",
        "Drop at any location in Bengaluru",
        "Experienced drivers for interstate travel",
        "Early morning and late night service",
      ]}
      faqs={BANGALORE_FAQS.map((f) => ({ question: f.q, answer: f.a }))}
      popularStops={["Vellore", "Ambur", "Vaniyambadi", "Bargur", "Hosur", "Electronic City"]}
      bestTimeToTravel={`Start early morning (5-6 AM) from Chennai to avoid city traffic and reach Bengaluru before evening rush hour. ${BANGALORE_TIME_CAVEAT}`}
      routeDescription={`Travel from Chennai to Bengaluru with City Cabs Chennai. The ${BANGALORE_TEXT.distance} standard route runs via Vellore, Ambur, Vaniyambadi, Bargur and Hosur through Tamil Nadu and Karnataka and takes about 6 hours. Standard published one-way fares — Sedan ${BANGALORE_TEXT.sedan}, SUV ${BANGALORE_TEXT.suv}, Innova Crysta ${BANGALORE_TEXT.crysta}, Tempo Traveller ${BANGALORE_TEXT.tempo} — are inclusive of all standard charges. ${BANGALORE_ROUTE_2_CAVEAT}`}
      slug="chennai-to-bangalore-taxi"
    />
  );
};

export default ChennaiToBangaloreTaxi;
