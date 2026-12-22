import { isDeepStrictEqual } from "node:util";
import { loadMcp, callTool } from "./lib/load-mcp.mjs";
import { loadGeneratedMcp, policyChecks } from "./lib/mcp-policy-gate.mjs";

const source = await loadMcp();
const generated = await loadGeneratedMcp();
const names = (mcp) => mcp.tools.map((tool) => tool.name).sort();
if (!isDeepStrictEqual(names(source), names(generated))) throw new Error("MCP generated tool catalog is stale");
for (const tool of source.tools) {
  const inputs = tool.name === "search_routes" ? [{ query: "Chennai Airport to Sri City" }, { query: "Gummidipoondi to Chennai Airport" }, { query: "Chennai to Rameswaram via Madurai" }]
    : tool.name === "get_route_fare" ? [{ destination: "Chennai Airport to Sri City" }, { destination: "Pondicherry" }, { destination: "Rameswaram" }, { destination: "Chennai to Rameswaram via Madurai" }]
      : {};
  for (const input of Array.isArray(inputs) ? inputs : [inputs]) {
    const a = await callTool(source, tool.name, input);
    const b = await callTool(generated, tool.name, input);
    if (!isDeepStrictEqual(a, b)) throw new Error(`MCP generated output differs: ${tool.name}`);
  }
}
const failures = (await policyChecks(generated)).filter((check) => !check.pass);
if (failures.length) throw new Error(failures.map((check) => check.name).join("; "));
console.log(`MCP generated-output gate: ${source.tools.length} read-only tools and policy checks passed.`);