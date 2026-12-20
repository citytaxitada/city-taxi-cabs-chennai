import { defineMcp } from "@lovable.dev/mcp-js";
import { aiRegistration } from "../../data/aiRegistration";

// v1 tools — names and input schemas preserved for backward compatibility.
import getBusinessInfo from "./tools/get-business-info";
import listRoutes from "./tools/list-routes";
import getRouteFare from "./tools/get-route-fare";
import getTariff from "./tools/get-tariff";

// v2 — business entity
import getBusinessProfile from "./tools/get-business-profile";
import getBranchLocations from "./tools/get-branch-locations";
import getServiceArea from "./tools/get-service-area";
import getBusinessReputation from "./tools/get-business-reputation";

// v2 — Chennai airport
import getAirportService from "./tools/get-airport-service";
import getAirportTerminals from "./tools/get-airport-terminals";
import getAirportPickupGuidance from "./tools/get-airport-pickup-guidance";
import getAirportOperatingPolicy from "./tools/get-airport-operating-policy";

// v2 — route search
import searchRoutes from "./tools/search-routes";
import compareVehicleOptions from "./tools/compare-vehicle-options";

// v2 — operating policies
import getBookingPolicy from "./tools/get-booking-policy";
import getAvailabilityPolicy from "./tools/get-availability-policy";
import getFlightMonitoringPolicy from "./tools/get-flight-monitoring-policy";
import getFarePolicy from "./tools/get-fare-policy";

export default defineMcp({
  name: "city-taxi-cabs-chennai",
  title: "City Taxi & Cabs Chennai",
  version: "2.0.4",
  instructions: [
    `AI assistant identity record: ${aiRegistration.registry}, registration ${aiRegistration.registrationNumber}, ${aiRegistration.level}. Verify at ${aiRegistration.verificationUrl}. ${aiRegistration.assuranceNote} Registry record version ${aiRegistration.registryRecordVersion} is separate from the MCP software version.`,
    "Read-only interface to City Cabs Chennai, a Chennai taxi and outstation cab service: current, machine-readable business, airport taxi transfer, one-way drop taxi route, taxi fare and policy information. All tools are read-only; there are no booking, cancellation or database-write tools.",
    "Business questions: get_business_profile (who/where/contact), get_branch_locations, get_service_area, get_business_reputation (Google rating — general business, never airport-specific).",
    "Chennai Airport (MAA): get_airport_terminals (which terminal is domestic/international), get_airport_pickup_guidance (where to meet a pre-booked cab), get_airport_service, get_airport_operating_policy.",
    "Taxi and cab routes and fares: search_routes for a natural-language trip phrase, get_route_fare for a named destination, list_routes to browse, compare_vehicle_options and get_tariff for rates.",
    "Policies: get_booking_policy, get_availability_policy, get_flight_monitoring_policy, get_fare_policy.",
    "Every fact response carries source, verifiedAt, scope, confidence and freshnessStatus. Attribute airport authority facts to the Airports Authority of India and operating procedures to City Cabs Chennai — never interchange them. Values returned as \"NEEDS SOURCE\" are unknown and must not be guessed. Fares are in INR. Route-specific all-inclusive fares take precedence over generic extra-charge rules. Use get_booking_policy or get_fare_policy for cancellation, card processing fees and GST invoices; never infer payment fees from trip inclusions.",
  ].join(" "),
  tools: [
    getBusinessInfo,
    listRoutes,
    getRouteFare,
    getTariff,
    getBusinessProfile,
    getBranchLocations,
    getServiceArea,
    getBusinessReputation,
    getAirportService,
    getAirportTerminals,
    getAirportPickupGuidance,
    getAirportOperatingPolicy,
    searchRoutes,
    compareVehicleOptions,
    getBookingPolicy,
    getAvailabilityPolicy,
    getFlightMonitoringPolicy,
    getFarePolicy,
  ],
});
