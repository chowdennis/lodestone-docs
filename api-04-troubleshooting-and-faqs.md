# Lodestone API & MCP — Troubleshooting & FAQs

## Authentication and authorization

### `401 Unauthorized`

Check that the request includes `Authorization: Bearer <API key>`, the key is active, and the request is sent to `https://app.lodestone.pm/api/v1/`. API keys are scoped to an organization; the organization is inferred from the key.

### `403 Forbidden`

The credential is authenticated but lacks the operation's scope. Check the live OpenAPI document and key settings. Rotate to a credential with the appropriate least-privilege scope; existing keys may use temporary `features:read` / `features:write` compatibility aliases for some newer scopes. Alias usage is logged and should not be treated as a permanent contract.

A `403` can also come from the key's creator: a key never has more access than its creator's current role. Revoking a key also returns `403` unless you created it or are an Admin of the organization.

### "Only Admins can create API keys"

Creating a key through `POST /api/v1/auth/api-keys` returns `403` with this message for Builders. Only Admins can create API keys, in the app or through the API. Ask an Admin to create the key. Builders can still connect an MCP client, which signs in as them.

### My API key lost access or scopes after a role change

Lodestone checks each key against its creator's current role on every request. If the creator was changed from Admin to Builder, the key loses scopes Builders cannot hold (such as `settings:write`). If the creator was removed from the organization, the key stops working. Have an Admin with the access the integration needs generate a replacement, update the integration, then revoke the old key.

### MCP cannot access the intended organization

MCP uses Lodestone OAuth user sign-in, not an API key copied into the client. Call `list_organizations` and then `set_active_organization` for the organization to use. The selection is remembered across sessions, so MCP keeps using that organization until you change it.

If you are no longer a member of the saved organization, MCP returns an error instead of switching to another organization. Call `list_organizations` and choose a new one with `set_active_organization`.

### My status update was rejected

Status must be a platform status or a custom status stage configured for your organization. The error response lists the valid values. In MCP, call `list_status_stages` to see them.

## Identifiers, routes, and payloads

### “Not found” for a typed ID

Resolve a typed ID or historical alias through `GET /api/v1/objects/resolve/{typedId}`. Object-specific routes expect the canonical UUID, not a display ID.

### “Not found” when querying an organization

Do not pass `organizationId` in requests. The API key supplies organization context. For MCP, select an organization in the session using `set_active_organization`.

### Which host and endpoint should I use?

The production API base is `https://app.lodestone.pm/api/v1/`. The OpenAPI contract is at `https://app.lodestone.pm/api/v1/openapi`. Use `/objects` for configured backlog object types; the older `/features` path is not the current collection contract.

## Lifecycle and compatibility

### Can I delete an object through the API?

The legacy `DELETE /api/v1/objects/{objectId}` operation remains available during a compatibility period, but is deprecated. Prefer `POST /api/v1/objects/{objectId}/archive`; archive is reversible and `POST .../restore` returns the object to its prior status. No delete removal date has been announced.

### Can I delete an Extract or Quote from an MCP client?

No. MCP can't permanently delete Extracts or Quotes; delete them in the Lodestone app. To set aside an Extract suggestion from an MCP client, use `dilute_extract`, which removes the suggestion and keeps its Quotes. With an API key, `DELETE /api/v1/extracts/{extractId}` and `DELETE /api/v1/quotes/{quoteId}` work as before.

### My AI client says to use the Lodestone app for a PowerPoint export

PowerPoint exports of roadmaps and strategies aren't available to external AI clients. Export from the roadmap or strategy in the Lodestone app.

### Why are my API and MCP capabilities different?

They are intentionally different product surfaces. MCP is a curated, user-authorized set of tools for AI-assisted workflows; the external API is a narrower integration contract. Consult the live OpenAPI specification for API coverage and the MCP client tool list for MCP coverage.

## Other common issues

### `429 Too Many Requests`

Reduce request frequency and retry with bounded exponential backoff. Avoid unbounded or synchronized retry loops.

### OpenAPI import fails

Confirm the importer can reach `https://app.lodestone.pm/api/v1/openapi`, supports the published OpenAPI version, and is configured for Bearer authentication. The live document is preferable to a stale downloaded copy.

### A successful change is not visible in the UI

Confirm the response indicates success, refresh the relevant view, and check that the correct object ID and API-key organization were used. Never include secrets in logs or support messages.
