import { pinnedRouteIdFor } from "@/lib/pinnedFare";
import { it, expect } from "vitest";
it("x",()=>{expect(pinnedRouteIdFor("Chennai International Airport","Pondy Bazaar, T. Nagar, Chennai")).toBeNull();
expect(pinnedRouteIdFor("Chennai","Pondicherry")).toBe("CHENNAI_PONDICHERRY");expect(pinnedRouteIdFor("Chennai","Pondy")).toBe("CHENNAI_PONDICHERRY");});
