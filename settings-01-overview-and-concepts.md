# Settings — Overview & Concepts
*What Settings controls, why it matters, and how changes affect the platform*

---

## What Is the Settings Module?

Settings is where you configure organization-level behavior in Lodestone. It controls how the platform is identified, who has access, how planning objects behave, and which external systems are connected.

Every change made in Settings applies globally across the workspace — there are no per-user or per-project overrides for most configuration. This means Settings is one of the highest-leverage areas of the platform: a well-configured workspace produces better AI output, cleaner backlogs, and more consistent planning across the team.

---

## The Settings Sections

Settings is organized into these tabs:

| Section | What it controls |
|---|---|
| Organization | Workspace identity, description, logo, and archival |
| Team | Member invitations, role assignments, and access management |
| Taxonomy | Custom object type definitions, prefixes, top-tier type, and parent/child type constraints |
| Modules | Strategy defaults, evaluation frameworks, feature status stages, and financial forecast defaults — organized into sub-tabs (Strategy, Features, Financial Forecast) |
| Integrations | Connections to Fireflies, Gong, Fathom, Granola, tl;dv, Zendesk, Freshdesk, Salesforce, JIRA, Asana, Amplitude, PostHog, and the Lodestone API & MCP |
| Clone settings | Copying chosen settings from this workspace into another workspace where you're an Admin |

<img src="https://docs-media.lodestone.pm/settings/settings-01-v1.png" alt="Settings tabs Organization, Team, Taxonomy, Modules, Integrations and Clone settings, with Organization open and the Organization Name Fernhill." width="570" height="144">

---

## Roles and Permissions

Lodestone has two roles: **Admin** and **Builder**. Admins can do everything in the platform. Builders have access to all planning modules but can only view Settings:

| Action | Admin | Builder |
|---|---|---|
| Update organization name, description, and logo | ✓ | ✗ |
| Assign or change member roles | ✓ | ✗ |
| Connect, configure, or disconnect integrations | ✓ | ✗ |
| Create, rename, or delete object types, and choose which types are sent to JIRA (Taxonomy) | ✓ | ✗ |
| Configure status stages, evaluation criteria, strategy defaults, financial forecast defaults | ✓ | ✗ |
| Assign types to Backlog items | ✓ | ✓ |
| View connected integrations and their status | ✓ | ✓ |
| Invite and remove team members | ✓ | ✗ |

Every workspace keeps at least one Admin. Lodestone doesn't let the only Admin be changed to Builder or removed, including by themselves: make another member an Admin first.

In Settings, Builder restrictions are visually enforced: unavailable fields and sections appear greyed out and non-interactive, with the notice "Only Admin users may change these settings". The Features sub-tab under Settings > Modules is hidden entirely for Builders. Builders can open the Financial Forecast sub-tab and the Integrations tab, but only to view them.

---

## Why Settings Matters

Settings is easy to overlook, but it has a direct impact on planning quality and AI output across the platform:

- **Organization Description** — used as context for every AI-generated Document. A rich, accurate description produces more relevant output; a vague one produces generic drafts.
- **Status Stages** — define the vocabulary of progress across Features, Releases, and the backlog. Poorly named or incomplete stages create confusion when communicating status to stakeholders.
- **Evaluation Criteria** — shape how Features are compared and prioritized. The framework you choose surfaces different signals and drives different conversations.
- **Strategy Default** — sets the expected approach for new Strategies, ensuring consistency across the team.

---

## Settings Are Global

All Settings apply across the entire workspace — they are not per-user, per-roadmap, or per-release. When you change a status stage name, it changes everywhere. When you update the Organization Description, it affects every future document generation. This global scope is intentional: consistency across the team depends on a shared configuration.

---

*Next: How-tos & Workflows — step-by-step guides for configuring each section of Settings.*
