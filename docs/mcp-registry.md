# City Cabs MCP Registry preparation

The root `server.json` is remote-only Registry metadata. It does not add frontend
code, enable services, change MCP tools or publish a listing.

## Validation

- `node scripts/audit-mcp-registry.mjs` runs automatically at the end of the
  existing prebuild sequence. It checks the supported metadata shape, maximum
  100-character description, configured endpoint, extracted version/title and
  existing public read-only tool catalog. It does not call the live service.
- Existing commercial-policy and generated-output gates remain unchanged.
- Install the official **mcp-publisher binary** from the Registry releases or
  Homebrew, then run `mcp-publisher validate server.json`. It is not the
  previously suggested `@modelcontextprotocol/publisher` npm package.
- A passing metadata check is not protocol certification or successful listing.
  Check the published endpoint's `initialize` and `tools/list` responses before
  submission. Republish the app to activate unpublished tool/policy revisions.

## Owner-controlled submission

1. Confirm that the latest app revision has been published.
2. For the configured `in.cabschennai/city-cabs` namespace, follow the official
   [DNS authentication instructions](https://github.com/modelcontextprotocol/registry/blob/main/docs/modelcontextprotocol-io/authentication.mdx#dns-authentication).
   DNS authentication uses a signing key and a public-key TXT record at the
   **domain apex**, not an `_mcp` subdomain or a temporary verification token.
   Keep private signing keys on the owner's secure machine/key manager, never
   in this project or chat. Do not remove existing unrelated DNS TXT records.
3. Authenticate with the official publisher according to those instructions.
4. Run `mcp-publisher validate server.json`, then `mcp-publisher publish`.
5. Confirm the exact namespace/version appears in the official Registry.

If choosing GitHub authentication instead, change the namespace to the owner's
verified `io.github.<username>/city-cabs` and deliberately update the offline gate.
GitHub authentication does not authorize the current domain namespace.

Registry publication and app publication are separate actions. Neither is
performed by the offline build gate. No private customer or booking data is
added to the existing MCP catalog by this preparation.