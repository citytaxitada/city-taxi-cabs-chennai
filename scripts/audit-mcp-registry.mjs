import { readFile } from "node:fs/promises";
import { loadRegistryInputs, validateRegistryMetadata } from "./lib/mcp-registry-gate.mjs";

const { registry, manifest, configuredOrigin } = await loadRegistryInputs();
validateRegistryMetadata(registry, manifest, configuredOrigin);
// The site serves public/server.json; it must be the root file, byte for byte.
const [rootCopy, publicCopy] = await Promise.all([readFile("server.json", "utf8"), readFile("public/server.json", "utf8")]);
if (rootCopy !== publicCopy) throw new Error("public/server.json differs from server.json — copy the root file over it");
console.log("MCP Registry metadata gate passed (offline; not publication or protocol certification).");