# Lodestone API & MCP — How-tos & Workflows

## Create and manage an API key

1. Open **Settings > Integrations**, select **Add Integration**, then **API & MCP**.
2. Enter a **Key Name** you'll recognise and select **Generate Key**. The key gets every scope your role allows.
3. Copy and securely store the full key when it is displayed; it cannot be retrieved later.
4. To revoke a key, select **Revoke** on its **API Key** card. Lodestone asks you to confirm, because anything using the key (scripts, Claude or other MCP clients) stops working at once. Select **Revoke key** to go ahead. Revoking can't be undone.

Every active key has its own **API Key** card, showing its name, the start of the key, when it was created and when it was last used.

### Rotate a key without downtime

**API & MCP** stays available while you have a key, so you can replace a key while the old one still works:

1. Generate the new key as above. The dialog reminds you that your current key keeps working.
2. Update your scripts and tools to use the new key.
3. Revoke the old key from its **API Key** card.

Only Admins can create API keys, in the app and through the API: `POST /api/v1/auth/api-keys` returns `403` for Builders. In the app, only Admins can revoke keys. Through the API, a key's creator or an Admin can revoke it; anyone else receives `403`. A key never holds scopes above its creator's role. Keys an integration depends on should belong to someone who will stay in the organization with the right role, because a key follows its creator's current access.

<img src="https://docs-media.lodestone.pm/api/api-02-v1.png" alt="The API Key and MCP Server dialog with the MCP server address and an empty Key Name box above Generate Key." width="400" height="485">

## Inspect the live API contract

The OpenAPI document is available at `https://app.lodestone.pm/api/v1/openapi`. Import it into an API client or compatible action configuration. Check the live document for current operations, required scopes, parameters, and response envelopes before building an integration.

## Make an authenticated request

Use the production API base `https://app.lodestone.pm/api/v1`. The API key determines the organization; do not include `organizationId` in query parameters or request bodies.

```sh
curl --fail-with-body \
  -H "Authorization: Bearer $LODESTONE_API_KEY" \
  "https://app.lodestone.pm/api/v1/objects"
```

Grant `features:read` for object listing. A missing/invalid key returns `401`; a credential lacking the required scope returns `403`.

## Resolve an object identifier

Typed IDs are convenient for people and AI clients, but object-specific routes expect a canonical UUID. Resolve first:

```sh
curl --fail-with-body \
  -H "Authorization: Bearer $LODESTONE_API_KEY" \
  "https://app.lodestone.pm/api/v1/objects/resolve/FEAT-123"
```

Use the returned canonical object ID in later route parameters. Historical aliases can also be resolved where available.

## Create a typed object

The object collection is `/objects`; `type` is an optional configured object-type name. Omit `type` to create the default Feature type. Grant `features:write`.

```sh
curl --fail-with-body -X POST \
  -H "Authorization: Bearer $LODESTONE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"Improve onboarding","type":"Feature","description":"Reduce setup friction"}' \
  "https://app.lodestone.pm/api/v1/objects"
```

## Work with hierarchy

Read relationship data with `GET /objects/{objectId}/relationships` (`hierarchy:read`). Add a parent with `POST /objects/{objectId}/parents` and body `{"parentId":"<canonical-uuid>"}`; remove it with `DELETE /objects/{objectId}/parents/{parentId}` (`hierarchy:write`). These commands validate organization, type, and cycle constraints. An optional `Idempotency-Key` can make mutation retries safe.

## Work with Goals

Use `GET /goals` to list Goals, `GET /goals/{goalId}` to inspect one, and `POST /goals` or `PATCH /goals/{goalId}` to create/update (`goals:write`). Goal creation requires an `Idempotency-Key`; use a unique stable value for retries.

For impact analysis, call `GET /goals/{goalId}/downstream`. Optional `include` values are `objects,roadmaps,releases,strategies,orphanedChildren`; traversal defaults to depth 1 and limit 100, with maximum depth 10 and limit 500.

## Archive and restore instead of deleting

Archive an object with `POST /objects/{objectId}/archive` and restore it with `POST /objects/{objectId}/restore` (`features:write`). Archive is reversible and restore returns the prior status. Object `DELETE /objects/{objectId}` remains during a compatibility period but is deprecated. There is no announced removal date; use archive for new integrations.

## Update an object's status

Set `status` with `PATCH /objects/{objectId}` (`features:write`), or with the `update_object` tool in MCP. Status accepts the platform statuses (`NOT_STARTED`, `IN_PROGRESS`, `COMPLETED`, `ARCHIVED`) or the name of any custom status stage configured for your organization. Matching ignores capitalization and surrounding spaces. An unrecognized value returns `400` with the list of valid values. In MCP, call `list_status_stages` to see your organization's custom stage names.

## Connect an MCP client

Use the MCP Server URL shown in **Settings > Integrations > API & MCP** and complete Lodestone's OAuth sign-in flow in the MCP client. Do not paste an API key into the MCP client as its authentication mechanism. The first time you connect, call `list_organizations`, then `set_active_organization`, and use the exposed tools for the desired task. Lodestone remembers your active organization across sessions; call `set_active_organization` again only when you want to switch. The MCP tool catalog is intentionally curated and need not match the REST API endpoint catalog.

## Refresh Discovery from an MCP client

From an MCP client, you can regenerate Discovery trends and Synthesis (in the app, use **Regenerate Trends** and **Regenerate Synthesis**; the REST API and Copilot don't offer this). With the right organization active:

1. Call `regenerate_discovery_trends` to rebuild trends from your ungrouped Extracts. At least three Extracts are required.
2. Call `regenerate_synthesis` to generate a new Discovery Synthesis from your available sources. Optionally pass a topic to focus the results.
3. Open **Discovery** in Lodestone to review the results.

## Work with modules from an MCP client

Beyond backlog objects, Goals and Discovery refresh, MCP has tools for Extracts, Comms, release boards and roadmaps, documents and release notes, ARC, Financial Forecasts and Discovery. They're for Admins and Builders, act with your role's access, and apply straight away; the results appear in the app. With the right organization active:

| Area | Tool | What it does |
|---|---|---|
| Extracts | `list_extracts`, `get_extract` | List Extract suggestions, newest first, or read one. Each comes with its Quotes: speaker, company, deal context and source (transcript, support ticket or manual). Trend groups aren't listed as suggestions. |
| Extracts | `add_extracts_to_backlog` | Add 1 to 25 suggestions to the Backlog, each as a new item named and described like the Extract, with its Quotes linked as evidence. The suggestion is then removed and its Quotes are kept. Give a type and parent Goal, or let Lodestone choose; if it can't tell, the client asks you. Requires an idempotency key; reuse it when retrying so completed items aren't repeated. |
| Extracts | `dilute_extract` | Dilute one suggestion you don't want to act on. The suggestion is removed and its Quotes are kept. |
| Comms | `list_comms_artifacts`, `list_comms_packages` | List what you can include in a Comms package, and the organization's packages with status, cadence, next send, last send results, any missed send, and saved recipient groups. |
| Comms | `manage_comms_package` with `pause` | Pause a package. Anyone with Comms access can pause. |
| Comms | `resolve_missed_comms_package` with `skip` | Skip a send that is more than 48 hours overdue. Nothing is sent. Only the package's creator or an Admin can skip. |
| Release boards | `forecast_release_board` | Show a release board. With proposed moves, show what the board would look like after them, without saving anything or changing any status. |
| Release boards | `move_release_item` | Move one card. As in the app, moving a card linked to a backlog item sets the item's status to the column's stage. The result includes the previous status, so the card can be moved back. |
| Release boards | `set_release_archived` | Archive or restore a release board. Safe to repeat. |
| Roadmaps | `move_roadmap_item` | Nest a roadmap item under another item, or reorder it within its roadmap. Loops, moves to another roadmap and nesting deeper than 5 levels are refused. |
| Documents | `list_object_documents`, `get_object_document` | See which of a backlog item's 12 document types have content, and read one. |
| Documents | `generate_object_documents` | Generate up to 4 document types for an item that has a description. Only empty types are generated; documents that already have content are skipped, never overwritten. |
| Release notes | `draft_release_notes` | Have Lodestone write release notes from the release items selected for a note. Nothing is saved on the note until you save the draft with `update_release_note`. |
| Release notes | `update_release_note` | Change a note's title, or fill an empty note (for example, with a draft). |
| ARC | `list_arc` | List personas with their attributes, persona groups and recent simulation runs, or one run with its results. |
| ARC | `manage_arc_persona` with `create` or `update_details` | Create a persona, or change its name and profile. Locked personas, including the built-in archetypes, can only be changed by their creator or an Admin. |
| ARC | `manage_arc_group` with `create` | Create a persona group of up to 12 personas. |
| Financial Forecast | `get_financial_forecast` | List a backlog item's forecasts, or read one with its assumptions, evidence, saved versions and bull, base and bear metrics (NPV, ROI, payback, IRR). |
| Financial Forecast | `create_financial_forecast` | Create a forecast for a backlog item, optionally with up to 30 starting assumptions. It uses the default discount rate unless you give one. |
| Financial Forecast | `upsert_assumption` | Add or change one assumption, including its bull and bear values and evidence quotes from your organization. The forecast is recalculated. |
| Financial Forecast | `manage_forecast_version` with `save` | Save the forecast as a version. |
| Financial Forecast | `update_forecast_settings` | Change a forecast's name or discount rate, or reopen it as a draft. The forecast is recalculated. |
| Discovery | `list_synthesis_opportunities` | List Synthesis opportunities with their evidence by source, status (open, dismissed or promoted) and possible duplicates. |
| Discovery | `dismiss_synthesis_opportunities` with one opportunity | Dismiss one opportunity. This can't be undone in the app. |
| Discovery | `get_competitive_intel_schedule` | Show the Competitive Intel schedule, whether scheduled reports are on, the schedule owner, the "also send to" list and who receives the emails. |
| Discovery | `get_usage_analytics` | Read Usage Analytics results already synced: funnels with their latest step drop-off, open drop-off findings and the last sync. It doesn't run new queries. |

MCP can't permanently delete Extracts or Quotes, and doesn't create PowerPoint exports; use the Lodestone app for both.

## Export a strategy as PowerPoint

`POST /api/v1/strategies/{strategyId}/export-pptx` (`strategies:read`) returns a `.pptx` file of the strategy: a title slide, an overview, and one slide per interval, labelled with your axis names.

## Retry and operational guidance

Use idempotency keys where required or supported, especially for creates. Respect `429 Too Many Requests` and apply bounded exponential backoff. Log request IDs and status codes without logging bearer tokens or sensitive payloads. Scope-alias use is recorded by the service for compatibility monitoring; migrate credentials to specific scopes when practical.
