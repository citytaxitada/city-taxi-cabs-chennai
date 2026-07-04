import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "get_business_info",
  title: "Get business info",
  description: "Return City Cabs Chennai contact details, service hours, address, and website.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const info = {
      name: "City Cabs Outstation (CabsChennai.in)",
      phone: "+91 84282 97982",
      whatsapp: "+91 84282 97982",
      email: "booking@cabschennai.in",
      website: "https://cabschennai.in",
      address: "#W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai, Tamil Nadu 600101, India",
      hours: "24/7 for reservations; office 09:00–21:00 IST",
      services: [
        "Chennai airport transfers",
        "Outstation one-way & round-trip cabs",
        "Local half-day / full-day packages",
        "Luxury car rental",
        "Tempo traveller (12–14 seater)",
        "Corporate, night, and wedding cabs",
      ],
    };
    return {
      content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      structuredContent: info,
    };
  },
});
