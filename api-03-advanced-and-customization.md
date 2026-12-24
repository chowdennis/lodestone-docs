# Lodestone API & MCP — Advanced Features & Customization
*Scope strategy, multi-key management, and designing effective AI assistants*

---

## Scoping Keys to the Minimum Required Access

Every API key should carry the minimum scopes needed for its purpose. This principle — least privilege — limits the blast radius if a key is ever compromised.

Keys created in the app get every scope your role allows. Treat every key as powerful, keep it to one integration, and revoke it as soon as it's no longer needed. The scopes below are what each use case needs; the app can't yet create narrower keys.

### Practical scope examples

| Use case | Recommended scopes |
|---|---|
| Read-only AI assistant for summarizing backlog and roadmaps | `features:read`, `projects:read`, `releases:read` |
| AI assistant that can also create Features | `features:read`, `features:write`, `projects:read`, `releases:read` |
| Full-access assistant for a trusted admin user | `*` (all scopes) |
| External reporting dashboard (read-only) | `features:read`, `projects:read`, `releases:read`, `strategies:read` |
| Automated sync from an external system | Scopes specific to what is being synced |

Prefer giving read-only integrations a key from an account whose role only needs to read.

---

## Managing Keys

Settings > Integrations shows every active key on its own **API Key** card, with its name, the start of the key, when it was created and when it was last used. The **API & MCP** tile stays available, so you can create more keys. Only Admins can create keys, in the app or through the API.

**Key rotation:** generate the new key while the old one still works, update the integration to use it, then revoke the old key. There's no gap. Revoking asks you to confirm, and the revoked key stops working at once.

Giving each integration its own key also means you can revoke one without affecting the others.

---

## Designing Effective AI Assistants for Lodestone

When building a ChatGPT or Claude assistant powered by the Lodestone API, the instructions you write for the assistant significantly affect how useful it is. A few principles:

### Ground the assistant in your context

Include the context the assistant needs directly in its instructions. The key (or the MCP sign-in) already sets the organization:

> "The team uses a 3-level Roadmap hierarchy: Goal → Theme → Feature. Status stages are: Not Started, In Design, In Dev, In QA, Shipped."

Without this grounding, the assistant will ask for context on every request, which creates friction.

### Define what the assistant should and shouldn't do

Be explicit in the instructions:

> "Do not create, update, or delete any data unless the user explicitly asks you to. Always confirm with the user before making any write operation."

This prevents the assistant from making unintended changes to your Lodestone data.

### Tell the assistant how to handle uncertainty

> "If you are unsure which Feature or Release the user is referring to, ask for clarification rather than guessing. If a request would require a scope you don't have access to, explain that and suggest what the user should do instead."

### Common assistant patterns that work well

- **Daily standup assistant** — "What's in our current Release and what moved to Completed yesterday?"
- **Backlog groomer** — "Which Features are missing descriptions? Which have no evaluation scores?"
- **Stakeholder prep** — "Summarize our Q2 Roadmap in plain language for a non-technical audience"
- **Meeting follow-up** — "I just got off a call where [name] requested [thing]. Create a Feature for this."
- **Status reporter** — "What's the status of everything in the mobile release?"

---

## Using the OpenAPI Spec with Third-Party Tools

The Lodestone OpenAPI specification (`/api/v1/openapi`) is a standard JSON schema that can be used with:

- **Postman / Insomnia** — import as a collection to explore all endpoints and test requests
- **Custom code** — use an OpenAPI code generator to produce a type-safe client in your language of choice
- **LangChain / LlamaIndex** — load the spec as a tool definition for a programmatic agent pipeline
- **Zapier / Make** — use the API module with your Lodestone key to build automated workflows

---

## Understanding Write Operations

Write operations (endpoints that create or update data) follow the same rules as the Lodestone UI:

- Creating a Feature adds it to the organization's backlog — it is immediately visible in Lodestone
- Updating a Feature's status follows the same rules as dragging a card in a Release — the status propagates everywhere. Status accepts the platform statuses or any custom status stage your organization has configured; an invalid value returns `400` with the list of valid values
- Regenerating Discovery trends (`regenerate_discovery_trends`) and Discovery Synthesis (`regenerate_synthesis`) is available through MCP and in the Discovery screens — not through the REST API or the in-app Copilot
- Creating a Feature does not automatically add it to any Roadmap or Release — you must do that as a separate operation
- With JIRA two-way sync (webhooks) on, items you create through the API or MCP become JIRA issues if their type has **Send new items to Jira** on in Settings > Taxonomy, and changes to a linked item's name, description, status, due date or tags update its JIRA issue, just as Backlog edits do
- Deleting a backlog object through `DELETE /api/v1/objects/{objectId}` is deprecated as of September 22, 2026. It remains available during the compatibility period, and no removal date has been announced. Its responses include a `Deprecation` header and a `Link` to the archive operation. Use `POST /api/v1/objects/{objectId}/archive` instead; archive is reversible and preserves the previous status. MCP's `delete_object` tool is also deprecated and returns a migration warning; use `archive_object`.
- Extracts and Quotes can't be permanently deleted through MCP: `DELETE /api/v1/extracts/{extractId}` and `DELETE /api/v1/quotes/{quoteId}` refuse MCP sign-ins, and MCP has no tools for it. With an API key they work as before. From an MCP client, dilute an Extract you don't want instead (`dilute_extract`), which keeps its Quotes.

Delete requests are logged by organization, credential, operating mode, endpoint, and result. Lodestone will review API and MCP usage before announcing any sunset date. Until then, existing delete integrations continue to work.

---

## Rate Limiting and Reliability

The API limits each key to a set number of requests per minute, with a lower limit for writes than for reads. Requests over the limit get `429 Too Many Requests` with a `Retry-After` header. If you build automation that makes many requests in a short period (for example, syncing a large number of Features at once), implement exponential backoff and retry logic.

Signs you're being rate-limited:
- HTTP `429 Too Many Requests` responses
- Requests succeeding intermittently in bursts

Mitigation strategies:
- Add a small delay between requests in batch operations
- Spread scheduled syncs over time rather than running them all at once
- Cache read responses when the same data is needed multiple times in a short period

---

*Next: Troubleshooting & FAQs — common issues with authentication, scope errors, and AI assistant configuration.*
