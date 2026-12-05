import { describe, expect, it } from "vitest";
import { loadRegistryInputs, validateRegistryMetadata } from "../../../../scripts/lib/mcp-registry-gate.mjs";

describe("MCP Registry metadata safeguards", () => {
  it("accepts the registry file only when it matches the existing MCP configuration", async () => {
    const { registry, manifest, configuredOrigin } = await loadRegistryInputs();
    expect(validateRegistryMetadata(registry, manifest, configuredOrigin)).toBe(true);
  });

  it("rejects descriptions over the registry's 100-character limit", async () => {
    const { registry, manifest, configuredOrigin } = await loadRegistryInputs();
    expect(() => validateRegistryMetadata({ ...registry, description: "x".repeat(101) }, manifest, configuredOrigin)).toThrow();
    expect(validateRegistryMetadata({ ...registry, description: "x".repeat(100) }, manifest, configuredOrigin)).toBe(true);
  });

  it("rejects the unverified website-shaped endpoint", async () => {
    const { registry, manifest, configuredOrigin } = await loadRegistryInputs();
    expect(() => validateRegistryMetadata({ ...registry, remotes: [{ type: "streamable-http", url: "https://cabschennai.in/functions/v1/mcp" }] }, manifest, configuredOrigin)).toThrow();
  });

  it("rejects stale registry versions", async () => {
    const { registry, manifest, configuredOrigin } = await loadRegistryInputs();
    expect(() => validateRegistryMetadata({ ...registry, version: "0.0.0" }, manifest, configuredOrigin)).toThrow();
  });

  it("rejects non-HTTPS transport", async () => {
    const { registry, manifest, configuredOrigin } = await loadRegistryInputs();
    expect(() => validateRegistryMetadata({ ...registry, remotes: [{ type: "streamable-http", url: "http://example.com/mcp" }] }, manifest, configuredOrigin)).toThrow();
  });

  it("rejects public listing preparation if tools become consequential", async () => {
    const { registry, manifest, configuredOrigin } = await loadRegistryInputs();
    const changed = structuredClone(manifest);
    changed.mcp.tools[0].annotations.readOnlyHint = false;
    expect(() => validateRegistryMetadata(registry, changed, configuredOrigin)).toThrow();
  });

  it("rejects icons that are not HTTPS on the verified domain or use unsupported types", async () => {
    const { registry, manifest, configuredOrigin } = await loadRegistryInputs();
    expect(() => validateRegistryMetadata({ ...registry, icons: [{ src: "http://cabschennai.in/a.png" }] }, manifest, configuredOrigin)).toThrow();
    expect(() => validateRegistryMetadata({ ...registry, icons: [{ src: "https://other.example/a.png" }] }, manifest, configuredOrigin)).toThrow();
    expect(() => validateRegistryMetadata({ ...registry, icons: [{ src: "https://cabschennai.in/a.gif", mimeType: "image/gif" }] }, manifest, configuredOrigin)).toThrow();
  });
});
