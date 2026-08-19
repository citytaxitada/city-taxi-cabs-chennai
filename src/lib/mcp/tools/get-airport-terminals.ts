import { defineTool } from "@lovable.dev/mcp-js";
import { MAA_FACTS_VERIFIED_AT, MAA_TERMINALS, MAA_TERMINAL_SUMMARY } from "../../../data/airportFacts";
import { SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_airport_terminals",
  title: "Get Chennai Airport terminal allocation",
  description:
    "Use this tool when the user asks which Chennai International Airport (MAA) terminal serves domestic or international travel, or which terminal a flight arrives at or departs from.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      airportName: "Chennai International Airport",
      airportCode: "MAA",
      terminals: MAA_TERMINALS.map((t) => ({
        code: t.code,
        name: t.name,
        traffic: t.traffic,
      })),
      summary: MAA_TERMINAL_SUMMARY,
      sourceName: SOURCES.aai.name,
      sourceType: SOURCES.aai.type,
      sourceUrl: SOURCES.aai.url,
      sourceUrlAvailable: SOURCES.aai.urlAvailable,
    };

    return factResult(
      withProvenance(MAA_TERMINAL_SUMMARY, data, {
        source: SOURCES.aai,
        verifiedAt: MAA_FACTS_VERIFIED_AT,
        scope: "Chennai International Airport (MAA) terminal allocation",
        volatile: true,
        note: "Terminal allocation is an airport authority fact, not a City Cabs policy. Source URL is not stored in the fact register, so no URL is provided.",
      }),
    );
  },
});
