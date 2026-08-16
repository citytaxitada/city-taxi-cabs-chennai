// Tiny slug guard so RoutePageTemplate can decide whether to lazy-load the
// forward-route knowledge layer without pulling its data into every route
// bundle. Keep in sync with src/data/forwardRouteKnowledge.ts.
export const FORWARD_KNOWLEDGE_SLUGS = new Set<string>([
  "chennai-to-gummidipoondi-taxi",
]);

export const hasForwardRouteKnowledge = (slug: string) =>
  FORWARD_KNOWLEDGE_SLUGS.has(slug);
