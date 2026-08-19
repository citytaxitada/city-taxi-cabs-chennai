/**
 * Bundle the TypeScript MCP entry (src/lib/mcp/index.ts) with esbuild and load
 * it as an ESM module so audit scripts can invoke the real tool handlers
 * instead of re-implementing them.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

export async function loadMcp() {
  const result = await build({
    entryPoints: [path.join(projectRoot, "src/lib/mcp/index.ts")],
    bundle: true,
    format: "esm",
    platform: "neutral",
    mainFields: ["module", "main"],
    conditions: ["import"],
    write: false,
    outfile: "mcp.bundle.mjs",
    define: { "import.meta.env.VITE_SUPABASE_PROJECT_ID": '"audit"' },
    logLevel: "silent",
  });
  const code = result.outputFiles[0].text;
  const mod = await import(
    "data:text/javascript;base64," + Buffer.from(code).toString("base64")
  );
  return mod.default;
}

/** Invoke a tool by name and return its parsed structuredContent. */
export async function callTool(mcp, name, input = {}) {
  const tool = mcp.tools.find((t) => t.name === name);
  if (!tool) throw new Error(`MCP tool not found: ${name}`);
  const res = await tool.handler(input, {
    isAuthenticated: () => false,
    getUserId: () => null,
    getUserEmail: () => null,
    getClientId: () => null,
    getClaims: () => ({}),
    getToken: () => null,
  });
  const text = res?.content?.[0]?.text ?? "";
  let structured = res?.structuredContent;
  if (!structured && text) {
    try {
      structured = JSON.parse(text);
    } catch {
      structured = null;
    }
  }
  return { res, text, structured };
}

export { projectRoot };
