/**
 * Single JSON-LD serialization gate for the whole site.
 *
 * WHY THIS EXISTS
 * ---------------
 * `index.html` ships the authoritative sitewide entity graph (Organization,
 * LocalBusiness/TaxiService, WebSite, Brand, service area, ReserveAction) on
 * every prerendered page. Individual pages historically re-declared those same
 * real-world entities under *page-scoped* `@id` values —
 * `https://cabschennai.in/sri-city#localbusiness`,
 * `https://cabschennai.in/travel-guide#organization`,
 * `https://cabschennai.in#website` (note the missing slash) and so on.
 *
 * The result, measured on the rendered DOM, was one business fragmented into
 * dozens of competing entities and repeated `@id` declarations on a single
 * page. Google's URL Inspection reported the site's only detected rich result
 * (Breadcrumbs) as "Unnamed item".
 *
 * Rather than patching ~40 pages by hand and hoping the next page follows the
 * rule, every `application/ld+json` payload is serialized through
 * `serializeGraph()`. It is a pure function applied at emit time, so a page
 * cannot bypass it and no page-local schema authoring style has to change.
 *
 * WHAT IT DOES (in order)
 * -----------------------
 * 1. Normalizes every `@id` — node ids and `{"@id": …}` references alike — that
 *    names a sitewide entity under a page-scoped or malformed URI, mapping it
 *    onto the canonical sitewide `@id`.
 * 2. Replaces anonymous re-declarations of the business (a LocalBusiness /
 *    Organization / WebSite object with no `@id`) with a reference to the
 *    canonical node.
 * 3. Drops top-level `@graph` nodes that re-declare a sitewide entity already
 *    present in `index.html`, leaving bare references intact.
 * 4. De-duplicates the remaining top-level nodes by `@id`, merging any property
 *    the later duplicate contributed that the first one lacked.
 *
 * Distinct real-world branch locations (`#localbusiness-sricity`,
 * `#localbusiness-tada`, …) are deliberately preserved: they are separate
 * places, not duplicates. Only `#localbusiness-hq` is folded into the sitewide
 * node, because that *is* the sitewide business.
 */

export const SCHEMA_ORIGIN = "https://cabschennai.in";

/** Real-world entities that must resolve to one canonical `@id` sitewide. */
const SITEWIDE_FRAGMENTS = [
  "organization",
  "localbusiness",
  "website",
  "brand",
  "servicearea",
  "onlinebusiness",
] as const;

/**
 * Entities actually *declared* in `index.html`. Only these may be dropped when
 * a page re-declares them. `#website` is deliberately absent: no sitewide
 * WebSite node exists in the shell, so dropping page-level declarations would
 * leave every `isPartOf` reference dangling.
 */
const SITEWIDE_IDS = new Set(
  (["organization", "localbusiness", "brand", "servicearea", "onlinebusiness"] as const)
    .map((f) => `${SCHEMA_ORIGIN}/#${f}`),
);


/** `#localbusiness-hq` is the sitewide business under a second name. */
const ALIAS_IDS: Record<string, string> = {
  [`${SCHEMA_ORIGIN}/#localbusiness-hq`]: `${SCHEMA_ORIGIN}/#localbusiness`,
  [`${SCHEMA_ORIGIN}/#taxiservice`]: `${SCHEMA_ORIGIN}/#localbusiness`,
};

const SITEWIDE_TYPES = new Set(["LocalBusiness", "Organization", "WebSite"]);

/**
 * Map any `@id` naming a sitewide entity onto its canonical URI.
 *
 * Matches `https://cabschennai.in<any path>#<fragment>` and the malformed
 * slash-less `https://cabschennai.in#<fragment>` form. Suffixed branch ids such
 * as `#localbusiness-sricity` are left untouched — they are separate places.
 */
export function canonicalizeId(id: string): string {
  if (typeof id !== "string") return id;
  if (ALIAS_IDS[id]) return ALIAS_IDS[id];
  if (!id.startsWith(SCHEMA_ORIGIN)) return id;

  const hash = id.indexOf("#");
  if (hash === -1) return id;

  const fragment = id.slice(hash + 1).toLowerCase();
  return (SITEWIDE_FRAGMENTS as readonly string[]).includes(fragment)
    ? `${SCHEMA_ORIGIN}/#${fragment}`
    : id;
}

function typeList(node: Record<string, unknown>): string[] {
  const t = node["@type"];
  if (typeof t === "string") return [t];
  if (Array.isArray(t)) return t.filter((x): x is string => typeof x === "string");
  return [];
}

/** A node that carries real data, not just a `{"@id": …}` pointer. */
function isDeclaration(node: Record<string, unknown>): boolean {
  return Object.keys(node).some((k) => k !== "@id");
}

function namesTheBusiness(node: Record<string, unknown>): boolean {
  const name = node.name;
  return typeof name === "string" && /city\s*cabs/i.test(name);
}

/** Recursively canonicalize ids and collapse anonymous business re-declarations. */
function normalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalize);
  if (value === null || typeof value !== "object") return value;

  const node = value as Record<string, unknown>;
  const types = typeList(node);

  // An anonymous LocalBusiness / Organization / WebSite that describes City
  // Cabs is the sitewide entity wearing a disguise. Point at the real node
  // instead of minting a nameless competitor for it.
  if (
    !node["@id"] &&
    types.some((t) => SITEWIDE_TYPES.has(t)) &&
    namesTheBusiness(node)
  ) {
    const fragment = types.includes("Organization") && !types.includes("LocalBusiness")
      ? "organization"
      : types.includes("WebSite")
        ? "website"
        : "localbusiness";
    return { "@id": `${SCHEMA_ORIGIN}/#${fragment}` };
  }

  const out: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(node)) {
    if (key === "@id" && typeof val === "string") {
      out[key] = canonicalizeId(val);
    } else {
      out[key] = normalize(val);
    }
  }
  return out;
}

/** Merge `extra`'s properties into `base` without overwriting what base already states. */
function mergeMissing(
  base: Record<string, unknown>,
  extra: Record<string, unknown>,
): void {
  for (const [key, val] of Object.entries(extra)) {
    if (!(key in base)) base[key] = val;
  }
}

/**
 * Collapse a top-level node list: drop re-declarations of sitewide entities and
 * merge anything left that shares an `@id`.
 */
function collapseNodes(nodes: unknown[]): unknown[] {
  const byId = new Map<string, Record<string, unknown>>();
  const result: unknown[] = [];

  for (const raw of nodes) {
    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
      result.push(raw);
      continue;
    }
    const node = raw as Record<string, unknown>;
    const id = typeof node["@id"] === "string" ? (node["@id"] as string) : null;

    // index.html already declares these. A second declaration here creates the
    // duplicate-entity condition this module exists to prevent.
    if (id && SITEWIDE_IDS.has(id) && isDeclaration(node)) continue;

    if (id) {
      const seen = byId.get(id);
      if (seen) {
        mergeMissing(seen, node);
        continue;
      }
      byId.set(id, node);
    }
    result.push(node);
  }

  return result;
}

/**
 * Sanitize a JSON-LD payload and return it as a string ready for
 * `<script type="application/ld+json">`.
 *
 * Accepts a single node, an array of nodes, or a `{"@context", "@graph"}`
 * wrapper — the three shapes already used across the site.
 */
export function serializeGraph(input: unknown): string {
  const normalized = normalize(input);

  if (Array.isArray(normalized)) {
    return JSON.stringify(collapseNodes(normalized));
  }

  if (normalized && typeof normalized === "object") {
    const obj = normalized as Record<string, unknown>;
    if (Array.isArray(obj["@graph"])) {
      const collapsed = collapseNodes(obj["@graph"] as unknown[]);
      // A graph whose every node was a duplicate of the sitewide entity has
      // nothing left to say; emit nothing rather than an empty shell.
      if (collapsed.length === 0) return "";
      return JSON.stringify({ ...obj, "@graph": collapsed });
    }
    const id = typeof obj["@id"] === "string" ? (obj["@id"] as string) : null;
    if (id && SITEWIDE_IDS.has(id) && isDeclaration(obj)) return "";
  }

  return JSON.stringify(normalized);
}

export default serializeGraph;
