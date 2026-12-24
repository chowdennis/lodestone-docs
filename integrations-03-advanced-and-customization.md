# Integrations — Advanced Features & Customization
*Sync strategy, status mapping, one JIRA project per workspace, and getting the most from each integration*

---

## Choosing the Right JIRA Sync Configuration

There are three ways to keep JIRA changes flowing into Lodestone: select **Sync** on the JIRA card (or **Sync from JIRA** in the Backlog), turn on **Automatic Sync** to pull changes on a schedule (every 1, 4, 8, 12 or 24 hours, or every 7 days), or turn on webhooks. Whichever you use, if an item changed in both places, JIRA's version wins.

| Configuration | Best for |
|---|---|
| Sync on demand only | Teams that want explicit control and rarely need real-time accuracy |
| Automatic Sync | Teams that want JIRA changes brought in regularly without setting up webhooks |
| Webhooks | Teams that need changes to appear straight away |
| Webhooks plus Automatic Sync or an occasional Sync | Most teams — webhooks keep things current, and a scheduled or manual sync catches anything a webhook missed |

Automatic Sync only brings changes in from JIRA. To send new Lodestone items to JIRA automatically, you need webhooks (two-way sync) on.

### Why sync now and then even with webhooks?
Webhooks can occasionally miss events — network issues, JIRA downtime, or configuration gaps. Automatic Sync picks up issues changed since the last sync, and selecting **Sync** on the JIRA card re-reads every issue in the project, so either catches anything that was missed.

---

## Status Mapping Best Practices

Status mapping is the most important configuration step in the JIRA integration, and the most commonly misconfigured one. A few things that matter:

![Diagram of the JIRA two-way sync and the default mapping of JIRA statuses to Not Started, In Progress and Completed.](https://docs-media.lodestone.pm/integrations/integrations-04-v1.png)

### Map all JIRA statuses
JIRA workflows often have more statuses than you'd expect — In Review, UAT, Blocked, Waiting, Ready for Dev, and so on. Any JIRA status that Lodestone doesn't recognise sets the Feature to Not Started, so a missing mapping can move work backwards. Check your JIRA workflow for every possible status and map each one.

### Update mappings when JIRA workflows change
If your engineering team changes their JIRA workflow — adding new statuses, renaming existing ones, or changing their board configuration — your status mapping may become stale. A new or renamed status that isn't mapped puts the affected Features back to Not Started on the next sync.

### Use the most semantically accurate match
When a JIRA status doesn't map cleanly to a Lodestone stage, choose the closest match. For example, a "Ready for QA" status in JIRA is closer to "In Progress" than "Completed" — keep it in progress until it's actually done.

---

## One JIRA Project per Workspace

Each workspace connects to one JIRA project, with one status mapping. Teams that track work in several JIRA projects can connect the project that matches each workspace, or choose the project that holds most of their delivery work.

---

## Choosing a Default Issue Type

When connecting JIRA, you choose the **Default Issue Type** for issues Lodestone creates, for example Task, Story, Epic or Bug.

| JIRA level | When to use |
|---|---|
| Epic | Features represent large initiatives; each Feature maps to a JIRA Epic containing multiple stories |
| Story | Features represent user-facing capabilities; maps directly to JIRA Stories |
| Task | Features represent work items of any type; Task is the most flexible mapping |
| Bug | Rare; only if your team tracks requests as bugs |

Most teams use Epic or Story. Choose the type that matches how your team tracks work at the level of a Lodestone Feature.

---

## Asana Sync Behavior

The Asana integration works in both directions with one Asana project. **Push to Asana** on an item creates a task (or updates it). **Sync** on the Asana card, or **Auto Sync** once turned on, imports every task in the project as Backlog items with their status.

Once a Backlog item is linked to an Asana task:

- **Status from Asana comes back on each sync.** A completed task marks the item Completed; otherwise the item follows its section, using your status mapping.
- **The link is permanent for that item** — the Asana task ID is stored on the Backlog item; disconnecting and reconnecting the integration does not break existing item links
- The mapping between Asana task statuses and Lodestone status stages follows the status mapping configuration in Settings > Integrations

### Asana vs. JIRA: choosing between them

Both integrations keep Backlog item status in sync with a delivery tool, but they work differently:

| | Asana | JIRA |
|---|---|---|
| Sync scope | One project: push items, and sync imports every task | One project: push items, and sync or webhooks import every issue |
| Setup complexity | Low — Personal Access Token and project | Higher — site URL, email, API token, project, default issue type, status mapping, optional webhooks |
| Real-time sync | Scheduled (Auto Sync) or on demand | Webhooks, scheduled (Automatic Sync), or on demand |
| Best for | Teams using Asana for task management | Teams using JIRA for engineering workflows |

You can run both integrations simultaneously if your team uses both tools.

---

## Discovery Integrations: Choosing the Right One

Lodestone supports five transcript integrations, all of which bring meeting content into the Extracts module for AI analysis. The choice between them depends on what your team already uses — you can connect multiple.

| Integration | Primary use case | Best for | CRM enrichment |
|---|---|---|---|
| **Fireflies** | General meeting transcription | Broad meeting coverage (internal + external) | No |
| **Gong** | Revenue-focused call intelligence | Customer-facing sales and CS calls | Yes — attaches company and revenue context |
| **Fathom** | Meeting notes and transcript capture | Teams using Fathom for automated notes | No |
| **Granola** | AI meeting notes | Teams using Granola for note-taking | No |
| **tl;dv** | Meeting recordings with transcript capture | Teams using tl;dv for call recording | No |

All five integrations are discovery-only — they bring transcripts and notes in; they do not sync any data back to the source system.

![Diagram of how conversations, support tickets and usage data feed Extracts, Trends, Usage Analytics and Synthesis.](https://docs-media.lodestone.pm/discovery/discovery-12-v1.png)

### Gong's additional value: CRM enrichment
Gong is the only transcript integration that also enriches extracted features with CRM context. When Lodestone imports a Gong call, it attaches the CRM details Gong holds for the call (company, revenue, deal) to the quotes behind each extracted feature. This means you can see not just what was said, but who said it — and whether that company represents high-value revenue. This makes Gong the strongest choice for teams where ARR/opportunity data should influence prioritization decisions.

---

## How Integrations Affect the Rest of Lodestone

Integrations expand what Lodestone can see, but they don't change how Lodestone works. A few things to keep in mind:

- **Releases** reflect JIRA progress through item status — when a sync or webhook updates an item's status, its card on the Release board shows the new status.
- **Extracts** benefit most from Fireflies and Gong — transcripts flow in without manual upload, and the AI surfaces ideas directly from customer conversations
- **Features** are the integration anchor point for JIRA — every sync, link, and status update operates at the Feature level
- **Asana** benefits most from targeted use — push the Backlog items your team is actively tracking in Asana, and let status flow back automatically without manual updates in both systems
- **Documents, Roadmaps, Strategies, and Auctions** are not synced with any external system — they remain Lodestone-native artifacts

---

## What Happens When You Disconnect an Integration

Disconnecting any integration stops all future syncing but preserves existing data in Lodestone:

- **JIRA disconnect** — Features and their status history remain in Lodestone; future JIRA changes no longer flow through; existing JIRA links are preserved but inactive
- **Asana disconnect** — existing Asana task links on Backlog items are preserved but inactive; status updates from Asana stop flowing until reconnected
- **Fireflies/Gong disconnect** — previously imported transcripts and their generated Extracts (if still in the queue) are unaffected; future imports are no longer available until reconnected

Reconnecting an integration restores sync behavior. Disconnecting JIRA or Asana removes their sync settings and status mapping; set them up again after reconnecting. Links on items stay.

---

*Next: Troubleshooting & FAQs — common connection issues, sync problems, and status mapping errors.*
