# Discovery - How-tos & Workflows
*Use each room and generate cross-room opportunities*

---

## Build Customer Trends

1. Open **Discovery > Extracts**.
2. Import or upload customer conversations.
3. Wait for the analysis to finish. It runs in the background, so you can leave
   the page; follow its progress in **Recent analyses** on the **All Extracts** tab.
4. When at least three ungrouped Extracts exist, select **Generate Trends**.
5. Review each trend and expand it to inspect its Features and quotes.

## Review Funnel Drop-offs in Usage Analytics

Usage Analytics finds the steps in your product funnels where too many users
drop off, and puts them in a review queue.

<img src="https://docs-media.lodestone.pm/discovery/discovery-04-v1.png" alt="The Discovery room tabs, with a lock on the greyed-out Usage Analytics tab." width="565" height="52">

1. Connect and verify PostHog in **Settings → Integrations**. Until you do,
   the **Usage Analytics** tab shows a lock and can't be opened.
2. Open **Discovery > Usage Analytics** and select **Import funnels**.
3. Select the saved PostHog funnels you want to track, then select
   **Import selected**. Only funnels that use the Steps visualization can be
   imported; others show **Unsupported visualization**.
4. Select **Sync now** to pull the latest numbers. Each funnel card shows its
   steps, the number of users at each step, and the drop-off between steps.
5. Review the **Review queue**. Each item shows a step transition, its drop-off
   percentage, how many users dropped off, and the threshold it crossed.
6. Select **Dismiss** on items that do not need attention.

Sync is manual. Select **Sync now** whenever you want fresh data. A message
confirms how many funnels were processed and whether any new candidates
appeared.

To stop tracking a funnel, select its remove option and confirm. Its snapshots
and review history are kept, and it moves to **Removed funnels**. To restore
it, select **Import funnels** and select the funnel again.

Dismissed items move to the **Dismissed** list and do not reappear on later
syncs. Select **Remove** on a dismissed item to clear the dismissal; the
transition can then appear again after a future sync.

## Generate Competitive Intelligence

1. Open **Discovery > Competitive Intel**.
2. Add competitors manually or use AI suggestions.
3. Optionally, add a specific industry description in **Intelligence Settings**. Saving the settings also turns on automatic reports.
4. Select **Generate Report**, or configure a Weekly or Every 2 weeks schedule
   and select **Save Settings**. Automatic reports start only after the settings
   are saved.
5. Review completed reports before using them as product evidence.

## Generate Synthesis

1. Make sure at least one other room has data to draw on: generate trends in
   Extracts, run a Competitive Intel report, or connect PostHog and sync a funnel.
2. Open **Discovery > Synthesis**.
3. Optionally enter a topic, such as `integrations`, to focus the results.
4. Select **Generate Synthesis**.
5. Select one or more source filters. Matching is inclusive, and opportunities
   supported by more selected sources appear first.
6. Expand an opportunity to review dated evidence from each contributing room.
7. Select **Review & add**, edit the name or description if needed, and add the
   opportunity to the Backlog.

Synthesis uses current Extract trends, recent completed Competitive
Intelligence reports, and, when connected, a summary of recent product usage. Select **Export PDF** to download the currently filtered
results.

Use **View source room** beside an evidence section to inspect the underlying Discovery room. Dismiss an opportunity when it is not useful; dismissal removes it from the active Synthesis view without affecting any Feature already added to the backlog.

## Add a Trend Feature to the Backlog

1. Expand a trend in Extracts.
2. Select **+ Backlog** on an Extract in the trend.
3. In the **Add to Backlog** dialog, confirm its type, optionally choose a **Parent goal**, and select **Add to Backlog**.
4. Open the new backlog Feature.

The parent trend name appears automatically in the Feature's tags.

---

*Next: Advanced & Customization - improve signal quality and rollout Discovery safely.*