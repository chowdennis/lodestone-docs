# Settings — Advanced Features & Customization
*Using Settings strategically, custom evaluation frameworks, and team configuration tips*

---

## Designing Your Object Type Taxonomy

The Taxonomy settings determine what kinds of objects exist in your workspace. Done well, a clear type taxonomy reduces ambiguity, makes the Backlog easier to filter, and enables meaningful hierarchy in Roadmaps. Done poorly, it adds friction without adding clarity.

### Keep the type list short

Each additional type is a decision your team must make for every item added to the Backlog. Two to four types is a comfortable range for most teams. More than five types is usually a sign that you're trying to replicate a delivery tool like JIRA inside Lodestone — a model that doesn't fit how Lodestone works.

### Choose prefixes that are self-evident

Prefixes appear in typed IDs and in the Type column. Choose abbreviations that are immediately recognizable to anyone on your team — FEAT for Feature, EPIC for Epic, BUG for Bug. Avoid abbreviations that overlap or could be confused.

### Use the top-tier type to reflect your actual hierarchy

The top-tier type should represent the highest level of planning intent in your Backlog. For most teams, this is a strategic grouping like Epic or Initiative. Items of the top-tier type can serve as parents in Roadmap hierarchies without disappearing from the Backlog.

### Be conservative with parent/child constraints

Parent/child type constraints are a power feature — they prevent hierarchy violations — but they add complexity when items need to be retyped. Only configure constraints if your team has a stable, agreed-upon hierarchy model. If your taxonomy is still evolving, leave constraints unconfigured and revisit once patterns stabilize.

---

## The Organization Description: Your Most Impactful Setting

Of all the Settings available, the Organization Description has the broadest impact on day-to-day usage. It feeds into every AI-generated Document across the platform — PRDs, Opportunity Canvases, User Stories, social posts, customer emails, and more.

Teams that invest time in writing a strong Organization Description consistently get better AI output. Teams that leave it blank or write something generic consistently get output that feels off-brand and irrelevant.

### What to include
- **Industry and domain** — what space you operate in
- **Business model** — SaaS, marketplace, services, hardware, etc.
- **Customer profile** — who buys from you, at what company size, in what role
- **Product positioning** — what your product does and how it's differentiated
- **Tone and voice** — if your brand has a distinct communication style, name it

### Keeping it current
As your product, market, or positioning evolves, update the description. Stale context produces stale output. Treat it like a living brief — revisit it at least once per quarter.

---

## Designing Status Stages for Your Team

The default stages (Not Started, In Progress, Completed) work for many teams, but most benefit from customizing them to reflect their actual workflow. A few design principles:

### Name stages from the Feature's perspective, not the team's
"In Development" describes where the Feature is; "Team Working" describes what the team is doing. The former is clearer to stakeholders and easier to interpret on a Release board.

### Include stages that reflect real handoffs
If there's a meaningful moment when a Feature moves from PM to engineering, from engineering to QA, or from QA to shipped, consider a stage for each. Stages that reflect real handoffs give stakeholders more accurate visibility.

### Don't over-segment
More stages means more manual status updates. A stage is only useful if someone is responsible for moving Features into and out of it. If no one owns the transition, the stage will be stale.

### Common stage sets by team type

| Team type | Suggested stages |
|---|---|
| Small / agile | Not Started → In Progress → Done |
| Product + engineering | Discovery → Scoped → In Dev → In QA → Shipped |
| Enterprise / structured | Backlog → Prioritized → In Design → In Dev → In Review → Released |

---

## Building a Custom Evaluation Framework

The built-in methods (Value / Effort and RICE) cover most prioritization needs, but custom frameworks let you define scoring criteria that reflect your specific business context.

### When to use a custom framework
- Your team uses internal terminology that doesn't map to standard frameworks
- You need to score against factors specific to your market (e.g. regulatory compliance, partner dependency)
- You want a simpler scoring model than RICE

### Design tips
- **Keep inputs to 3–5 fields** — more inputs don't produce better prioritization; they produce more noise
- **Use numeric scales, not free text** — scores only aggregate if they're numeric
- **Define the formula clearly** — make sure the composite score formula reflects your actual priorities (e.g. if strategic alignment matters more than effort, weight it accordingly)
- **Test with real Features** — before rolling out a custom framework, run a sample of backlog Features through it to see if the scores feel right

---

## Role Strategy: Admins vs Builders

With only two roles, role assignment is straightforward — but a few patterns are worth considering:

### Default to Builder
Unless someone specifically needs to change org-level settings or connect and configure integrations, Builder is the right default. It gives full access to all planning modules without the risk of accidental org-level changes.

### Keep Admins to a small group
Admins can change the Organization Description, reassign roles, and archive the organization. Limit Admin access to people who actively manage the workspace — typically the PM lead, product ops, or whoever owns the Lodestone setup.

### Always maintain a backup Admin
Lodestone won't let the only Admin be removed or changed to Builder, but that doesn't help if the sole Admin leaves the company or loses access to their account. Make sure more than one person holds the Admin role, so there's always a backup who can manage the workspace.

---

## Financial Forecast Defaults

*Admin only.*

The Financial Forecast module has a set of org-level defaults for the workspace. Set them in Settings > Modules, on the **Financial Forecast** sub-tab, then click **Save settings**. Builders can see the defaults, but the form is read-only for them and shows "Only Admin users may change these settings".

| Setting | Default | What it does |
|---|---|---|
| Default discount rate | 12% | Rate used to calculate NPV in all new models |
| Blended engineering labor rate | $15,000/month | Monthly cost per engineer; Guided Intake multiplies it by the engineer-months you give |
| Fiscal year start | January (month 1) | Used to label the yearly summaries |
| Default project launch | Current year, month 1 | The month and year that month 1 stands for in the yearly summaries |

A new discount rate applies only to models created afterwards. The other three settings apply to every model straight away. Models can't override them.

Lodestone checks the values before saving: the discount rate must be from 0 to 100, the labor rate 0 or more, and the months and years valid. If a value is out of range, nothing is saved and a message says what to fix.

<img src="https://docs-media.lodestone.pm/settings/settings-10-v1.png" alt="Settings, Modules, Financial Forecast: Financial Forecast Defaults with a default discount rate of 12%, a blended engineering labor rate of 15000 dollars a month, fiscal year start January, default project launch January 2026, and the Save settings button." width="570" height="586">

---

## Settings Propagation: What Changes What

A quick reference for understanding the ripple effects of Settings changes:

| Setting changed | Where it affects |
|---|---|
| Organization Description | All future AI-generated Documents |
| Organization Name / Logo | Workspace display only |
| Status Stage renamed | Feature backlog, all Releases, all Feature views |
| Status Stage removed | Feature backlog, Releases — affected Features move to the stage you choose |
| Evaluation Framework changed | Feature backlog display, Feature Detail pages |
| Strategy Default changed | The approach every new Strategy uses |
| Integration connected / disconnected | Extracts (transcript integrations, Zendesk, Freshdesk), Feature sync (JIRA, Asana), Discovery (Amplitude, PostHog) |
| **Send new items to Jira** switched on or off for a type (Taxonomy) | Whether new items of that type become JIRA issues while JIRA two-way sync is on |

---

*Next: Troubleshooting & FAQs — common configuration issues and answers to frequent questions.*
