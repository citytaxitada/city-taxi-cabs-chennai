import { describe, expect, it } from "vitest";
import mcp from "../index";
import { aiRegistration } from "../../../data/aiRegistration";

describe("FGAIR public identity", () => {
  it("returns the owner's registered identity without claiming certification", async () => {
    const tool = mcp.tools.find((entry) => entry.name === "get_business_profile")!;
    const result = await tool.handler({}, {} as never);
    const content = result.content[0];
    if (content.type !== "text") throw new Error("Expected the business profile text response");
    const envelope = JSON.parse(content.text);
    expect(envelope.data.aiRegistration).toEqual(aiRegistration);
    expect(envelope.data.aiRegistration.registrationNumber).toBe("0091-10116-012-1002");
    expect(envelope.data.aiRegistration.status).toBe("Registered");
    expect(envelope.data.aiRegistration.level).toBe("Blue · Basic Registration");
    expect(envelope.data.aiRegistration.assuranceNote).toContain("not an endorsement or technical certification");
  });

  it("keeps registry record version separate from MCP software and preserves read-only access", () => {
    expect(aiRegistration.registryRecordVersion).toBe("1");
    expect(mcp.version).toBe("2.0.4");
    expect(mcp.instructions).toContain(aiRegistration.verificationUrl);
    expect(mcp.tools).toHaveLength(18);
    expect(mcp.tools.every((tool) => tool.annotations?.readOnlyHint === true)).toBe(true);
  });
});