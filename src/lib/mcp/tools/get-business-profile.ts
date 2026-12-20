import { defineTool } from "@lovable.dev/mcp-js";
import { businessFacts, yearsInBusiness } from "../../../data/businessFacts";
import { aiRegistration } from "../../../data/aiRegistration";
import { SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_business_profile",
  title: "Get business profile",
  description:
    "Use this tool when the user asks who City Cabs Chennai (a Chennai taxi and outstation cab service) is, what the company does, where its head office is, or how to contact it (phone, email, website, category, service region, years operating).",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const hq = businessFacts.headquarters;
    const data = {
      businessName: businessFacts.brandName,
      legalName: businessFacts.legalName,
      officialWebsite: businessFacts.website,
      businessCategory: "Taxi and outstation cab service (TaxiService / LocalBusiness)",
      aiRegistration: { ...aiRegistration },
      headOffice: {
        name: hq.name,
        street: hq.street,
        locality: hq.locality,
        city: hq.city,
        state: hq.state,
        pincode: hq.pincode,
        country: hq.country,
        latitude: hq.latitude,
        longitude: hq.longitude,
      },
      phone: businessFacts.phone,
      email: businessFacts.email,
      serviceRegion: businessFacts.primaryStates,
      businessHistory: {
        founded: businessFacts.founded,
        yearsInBusiness: yearsInBusiness(),
      },
      publicServiceSummary: [
        "Pre-booked Chennai airport transfers",
        "Outstation one-way and round-trip cabs",
        "Local half-day and full-day packages",
        "Tempo Traveller (12+1; 18+1, 21+1 and 24+1 on demand) and premium fleet on request",
      ],
      hoursOfOperation: businessFacts.hoursOfOperation,
      languages: businessFacts.languages,
      paymentMethods: businessFacts.paymentMethods,
    };

    return factResult(
      withProvenance(
        `${data.businessName} is a Chennai-based taxi and outstation cab service operating since ${businessFacts.founded}; head office in ${hq.locality}, ${hq.city}.`,
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: businessFacts.lastVerified,
          scope: "City Cabs Chennai business entity",
          canonicalUrl: `${businessFacts.website}/about`,
        },
      ),
    );
  },
});
