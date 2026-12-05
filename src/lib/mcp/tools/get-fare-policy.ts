import { defineTool } from "@lovable.dev/mcp-js";
import { businessFacts } from "../../../data/businessFacts";
import { editorialPolicy } from "../../../data/editorialPolicy";
import { AIRPORT_CHARGE_DISCLOSURE } from "../../../data/airportFacts";
import { INTERSTATE_NOTICE } from "../../pricing";
import { SOURCES, factResult, withProvenance } from "../provenance";
import { cancellationPolicy, paymentTerms, gstTerms, fareInclusionPolicy } from "../policies";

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
      inclusionPolicy: fareInclusionPolicy,
      additionalChargesApplyTo: "Standard estimated/per-km trips only; route-specific all-inclusive fares take precedence.",
      additionalCharges: [
        "Highway tolls at actuals",
        "Parking charges at actuals",
        INTERSTATE_NOTICE,
        AIRPORT_CHARGE_DISCLOSURE,
        "No night surcharge",
      ],
      maintenance: editorialPolicy.fareMaintenance,
      cancellationCharges: cancellationPolicy,
      gstTreatment: gstTerms,
      paymentTerms,
    };

    return factResult(
      withProvenance(
        `Route-specific fixed all-inclusive one-way fares include toll, permit, GST, parking and driver bata. Standard estimated/per-km trips may have extra charges at actuals; there is no night surcharge. ${paymentTerms.conditions} ${gstTerms.invoiceStatement}`,
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: businessFacts.lastVerified,
          scope: "City Cabs Chennai fare policy",
          canonicalUrl: `${businessFacts.website}/tariff`,
          note: "Read the route-specific inclusion flags before applying generic extra charges. Policy-specific source URLs are included; GST for other trips is confirmed in the quotation.",
        },
      ),
    );
  },
});
