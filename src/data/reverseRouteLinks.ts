// Forward route slug → dedicated indexable reverse page slug.
// Kept tiny on purpose so route pages don't bundle reverseRouteContent.ts.
// reverseRouteLinks.test.ts keeps it in sync with reverseRouteMap.
export const REVERSE_PAGE_BY_FORWARD: Record<string, string> = {
  "chennai-to-sricity-taxi": "sricity-to-chennai-taxi",
  "chennai-to-gummidipoondi-taxi": "gummidipoondi-to-chennai-taxi",
  "chennai-to-sullurupeta-taxi": "sullurupeta-to-chennai-taxi",
  "chennai-to-nellore-taxi": "nellore-to-chennai-taxi",
  "chennai-to-tada-taxi": "tada-to-chennai-taxi",
};
