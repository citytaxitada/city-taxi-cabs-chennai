import { loadRegistryInputs, validateRegistryMetadata } from "./lib/mcp-registry-gate.mjs";

const { registry, manifest, configuredOrigin } = await loadRegistryInputs();
validateRegistryMetadata(registry, manifest, configuredOrigin);
console.log("MCP Registry metadata gate passed (offline; not publication or protocol certification).");