import { defineTool } from "@lovable.dev/mcp-js";
import { businessFacts, yearsInBusiness } from "../../../data/businessFacts";
import { SOURCES, provenance } from "../provenance";

export default defineTool({
  name: "get_business_info",
  title: "Get business info",
  description: "Return contact details, service hours, address, and website for City Cabs Chennai, a Chennai taxi and outstation cab service.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const hq = businessFacts.headquarters;
    const info = {
      name: businessFacts.brandName,
      legalName: businessFacts.legalName,
      founded: businessFacts.founded,
      yearsInBusiness: yearsInBusiness(),
      phone: businessFacts.phone,
      whatsapp: businessFacts.whatsapp,
      email: businessFacts.email,
      website: businessFacts.website,
      address: `${hq.street}, ${hq.city}, ${hq.state} ${hq.pincode}, India`,
      hours: businessFacts.hoursOfOperation,
      serviceAreas: businessFacts.serviceAreas,
      fleetTypes: businessFacts.fleetTypes,
      paymentMethods: businessFacts.paymentMethods,
      languages: businessFacts.languages,
      services: [
        "Chennai airport transfers",
        "Outstation one-way & round-trip cabs",
        "Local half-day / full-day packages",
        "Luxury car rental",
        "Tempo Traveller (12+1; 18+1, 21+1 and 24+1 on demand)",
        "Corporate, night, and wedding cabs",
      ],
      lastVerified: businessFacts.lastVerified,
      // Additive, backward-compatible provenance block (MCP v2).
      provenance: provenance({
        source: SOURCES.cityCabs,
        verifiedAt: businessFacts.lastVerified,
        scope: "City Cabs Chennai business entity",
        canonicalUrl: `${businessFacts.website}/about`,
      }),
    };
    return {
      content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      structuredContent: info,
    };
  },
});
