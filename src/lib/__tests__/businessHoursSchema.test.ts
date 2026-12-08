import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

// Owner-confirmed hours: 05:00–22:00 daily. Schema must never publish 24h hours.
const files = execSync(
  "rg -l --glob '!**/__tests__/**' --glob '!src/data/tirupatiPackageFacts.ts' --glob '!src/data/blogPosts.ts' 'closes|openingHours' src index.html supabase/functions",
  { encoding: "utf8" },
).trim().split("\n").filter(Boolean);

describe("business hours schema", () => {
  it("never publishes 00:00–23:59 hours", () => {
    for (const f of files) {
      const src = readFileSync(f, "utf8");
      expect(src, f).not.toMatch(/closes"?\s*:\s*"23:59"/);
      expect(src, f).not.toMatch(/00:00-23:59/);
    }
  });
  it("uses 05:00–22:00 in the business facts", () => {
    const src = readFileSync("src/data/businessFacts.ts", "utf8");
    expect(src).toMatch(/opens:\s*"05:00"/);
    expect(src).toMatch(/closes:\s*"22:00"/);
  });
});
