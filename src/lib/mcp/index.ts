import { defineMcp } from "@lovable.dev/mcp-js";
import getBusinessInfo from "./tools/get-business-info";
import listRoutes from "./tools/list-routes";
import getRouteFare from "./tools/get-route-fare";
import getTariff from "./tools/get-tariff";

export default defineMcp({
  name: "cabs-chennai-mcp",
  title: "CabsChennai.in MCP",
  version: "0.1.0",
  instructions:
    "Tools for CabsChennai.in — a Chennai airport & outstation cab service. Use `get_business_info` for contact and service hours, `list_routes` to browse outstation destinations (filter by type or distance), `get_route_fare` for fare estimates on a specific Chennai → destination route, and `get_tariff` for per-km rates, driver bata, and surcharges. All fares are in INR; tolls/permits are extra.",
  tools: [getBusinessInfo, listRoutes, getRouteFare, getTariff],
});
