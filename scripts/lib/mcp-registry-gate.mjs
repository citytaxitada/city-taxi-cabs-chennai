import { readFile } from "node:fs/promises";
import path from "node:path";
import { URL } from "node:url";
import { z } from "zod";

// Deliberately limited to this project's remote-only registry metadata.
// Official schema/semantic validation remains mcp-publisher validate server.json.
const registrySchema = z.strictObject({
  $schema: z.literal("https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json"),
  name: z.literal("in.cabschennai/city-cabs"),
  title: z.string().min(1).max(100),
  description: z.string().min(1).max(100),
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  websiteUrl: z.literal("https://cabschennai.in"),
  icons: z.array(z.strictObject({
    src: z.string().url().max(255).regex(/^https:\/\/cabschennai\.in\/[^\s]+$/),
    mimeType: z.enum(["image/png", "image/jpeg", "image/jpg", "image/svg+xml", "image/webp"]).optional(),
    sizes: z.array(z.string().regex(/^(\d+x\d+|any)$/)).optional(),
    theme: z.enum(["light", "dark"]).optional(),
  })).min(1).optional(),
  remotes: z.array(z.strictObject({
    type: z.literal("streamable-http"),
    url: z.string().url().regex(/^https:\/\/[^\s{}]+$/),
  })).length(1),
});

export function validateRegistryMetadata(registry, manifest, configuredOrigin) {
  if (!registrySchema.safeParse(registry).success) {
    throw new Error("MCP Registry metadata violates the project's remote-only schema");
  }
  const server = manifest?.mcp?.server;
  if (registry.version !== server?.version || registry.title !== server?.title) {
    throw new Error("MCP Registry version/title differs from the extracted manifest");
  }
  const origin = new URL(configuredOrigin);
  const remote = new URL(registry.remotes[0].url);
  if (origin.protocol !== "https:" || origin.pathname !== "/" || origin.search || origin.hash
    || origin.username || origin.password || remote.username || remote.password
    || remote.href !== `${origin.origin}${manifest.path}`) {
    throw new Error("MCP Registry endpoint differs from the configured MCP endpoint");
  }
  if (manifest.auth?.type !== "none" || !manifest.mcp.tools?.length
    || manifest.mcp.tools.some((tool) => tool.annotations?.readOnlyHint !== true)) {
    throw new Error("MCP public registry preparation requires the existing public read-only catalog");
  }
  return true;
}

export async function loadRegistryInputs() {
  const root = process.cwd();
  const [registry, manifest, config] = await Promise.all([
    readFile(path.join(root, "server.json"), "utf8"),
    readFile(path.join(root, ".lovable/mcp/manifest.json"), "utf8"),
    readFile(path.join(root, ".env"), "utf8"),
  ]);
  const configuredOrigin = config.match(/^VITE_SUPABASE_URL\s*=\s*["']?([^"'\s]+)/m)?.[1];
  if (!configuredOrigin) throw new Error("Configured MCP origin is unavailable");
  return { registry: JSON.parse(registry), manifest: JSON.parse(manifest), configuredOrigin };
}