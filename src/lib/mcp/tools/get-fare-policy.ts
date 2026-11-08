import { defineTool } from "@lovable.dev/mcp-js";
import { businessFacts } from "../../../data/businessFacts";
import { editorialPolicy } from "../../../data/editorialPolicy";
import { AIRPORT_CHARGE_DISCLOSURE } from "../../../data/airportFacts";
import { INTERSTATE_NOTICE } from "../../pricing";
import { NEEDS_SOURCE, SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_fare_policy",
  title: "Get fare policy",
  description:
    "Use this tool when the user asks how City Cabs fares are calculated, what is included in a quoted fare, what is charged extra, or how to get a quotation for an unlisted route.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      quotedFares:
        "Every quoted fare is produced by the same pricing engine used on cabschennai.in; the quotation states the total fare for the selected vehicle type.",
      standardTariffs:
        "Published tariffs cover one-way, round-trip, local hourly packages and airport transfer slabs by vehicle type. Call get_tariff for the rate tables.",
      customQuotations: `Routes outside the published dataset are quoted on request via ${businessFacts.phone} or ${businessFacts.email}.`,
      inclusions: ["Distance charge", "Driver bata", "Operational charges"],
      additionalCharges: [
        "Highway tolls at actuals",
        "Parking charges at actuals",
        INTERSTATE_NOTICE,
        AIRPORT_CHARGE_DISCLOSURE,
        "No night surcharge; the quoted price is final",
      ],
      maintenance: editorialPolicy.fareMaintenance,
      cancellationCharges: NEEDS_SOURCE,
      gstTreatment: NEEDS_SOURCE,
    };

    return factResult(
      withProvenance(
        "City Cabs quotes a total fare per vehicle type from a single pricing engine; distance charge, driver bata and operational charges are included, while tolls, parking, permits/state taxes, and applicable airport charges are additional; there is no night surcharge.",
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: businessFacts.lastVerified,
          scope: "City Cabs Chennai fare policy",
          canonicalUrl: `${businessFacts.website}/tariff`,
          note: "Cancellation charges and GST treatment are not present in an authoritative source and are returned as NEEDS SOURCE.",
        },
      ),
    );
  },
});
