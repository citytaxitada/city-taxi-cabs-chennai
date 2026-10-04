import { defineTool } from "@lovable.dev/mcp-js";
import { GOOGLE_RATING } from "../../../config/ratingConfig";
import { SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_business_reputation",
  title: "Get public rating and review count",
  description:
    "Use this tool when the user asks about City Cabs Chennai's rating or reviews. Returns the Google Business Profile rating and review count only. This is a general-business rating, not an airport-specific or service-specific rating, and no review text is available.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      ratingValue: Number(GOOGLE_RATING.ratingValue),
      bestRating: Number(GOOGLE_RATING.bestRating),
      reviewCount: GOOGLE_RATING.reviewCount,
      platform: "Google",
      scope: "general business",
      airportSpecific: false,
      reviewTextAvailable: false,
      note: "Reviews are hosted on the Google Business Profile, not collected first-party. They are not published as first-party Review or AggregateRating structured data, and they must not be presented as airport-specific feedback.",
    };

    return factResult(
      withProvenance(
        `City Cabs Chennai has a ${GOOGLE_RATING.ratingValue} out of ${GOOGLE_RATING.bestRating} rating from ${GOOGLE_RATING.reviewCount} Google reviews (general business, not airport-specific).`,
        data,
        {
          source: SOURCES.googleBusinessProfile,
          verifiedAt: GOOGLE_RATING.lastVerified,
          scope: "City Cabs Chennai — general business reputation on Google",
        },
      ),
    );
  },
});
