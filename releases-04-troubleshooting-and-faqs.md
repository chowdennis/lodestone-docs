# Releases — Troubleshooting & FAQs
*Common issues, edge cases, and answers to frequent questions*

---

## Frequently Asked Questions

### Who can create a Release?

Any workspace member can create a Release — it is not restricted to admins.

### Can a workspace have multiple Releases?

Yes. There is no limit on simultaneous Releases. A workspace commonly has several active at once — for example, a quarterly release, an ongoing backlog view, and a milestone-specific release.

### Can the same Feature appear in more than one Release?

Yes. Features can belong to multiple Releases simultaneously, and their status is consistent across all of them. A status update in one Release updates the Feature everywhere.

### Can I remove a Feature from a Release without deleting it?

Yes. Removing a Feature from a Release only removes it from that Release board — the Feature remains in the backlog and any other Releases it belongs to.

### Can I rename a Release after creating it?

Yes. Release names can be edited at any time.

### Does Forecast mode affect real Feature status?

No. Forecast mode is completely separate from actual status. Moving a Feature card in Forecast mode does not update the Feature's real status anywhere. Forecast positions aren't saved at all.

<img src="https://docs-media.lodestone.pm/releases/releases-02-v1.png" alt="The release board's switch between Actual and Forecast, set to Actual." width="186" height="44">

### Are Forecast changes saved when I toggle back to Actual?

No. Forecast moves are lost when you switch back to Actual or reload the page. Export the forecast view first if you want to keep it.

### Can both Actual and Forecast views be exported?

Yes. Export whichever view is currently active — make sure you're in the correct mode before exporting. This applies to PNG, PPT and Google Slides; Markdown and Export as HTML always show the Actual board. A common practice is to export both and share them side by side to show current state and projected state.

### Do Release PPT exports include AI-generated content?

No. PNG, PPT and Google Slides exports are an image of the board, and Export as HTML shows the board. Only the Markdown export includes text from your Release Notes.

### Can Release Notes be exported?

Not as a separate file. Use **Copy** to copy a set's text; the Release's Markdown export also includes the text of every set.

### Can I generate Release Notes more than once?

Yes. Release Notes can be regenerated at any time. However, regenerating overwrites the previous version — there is no version history. If you've edited the AI output and want to preserve those edits, copy or export the notes before regenerating.

### Can a single Release have Release Notes for different audiences?

Yes. Create a separate set for each audience with **+ New Release** in the Release Notes section. Regenerating overwrites only the set you're generating.

### What happens to Features when I archive a Release?

Nothing. Features are unaffected by archiving — they remain in the backlog and any other Releases they belong to. Archiving only removes the Release from your active list.

### Can I copy or move a Release to another workspace?

Yes, if you're an Admin or Builder in both workspaces. Use **Copy or move…** in the ⋮ menu on the Release Boards list. Copy leaves the original in place; Move takes it, with its history, to the other workspace. See the How-tos page for the steps.

---

## Common Issues

### A Feature's status updated in the Release but didn't update in the backlog

This shouldn't happen — status is a single source of truth and updates everywhere simultaneously. If you're seeing a discrepancy, try refreshing the page. If the issue persists, check whether the JIRA integration is creating a conflict with the status mapping.

### A Feature's status updated in JIRA but isn't showing on the Release board

This is usually a status mapping issue. Check Settings > Integrations > JIRA and review the status mapping configuration — the JIRA status may not be mapped to a Lodestone status stage. Also check whether automatic sync or webhooks are enabled; if only manual sync is configured, you may need to trigger a sync manually.

### My Forecast positions disappeared

This is expected. Forecast moves aren't saved: they reset when you switch back to Actual, reload the page, or leave it.

### The Release Notes don't reflect the audience I selected

Regenerating with the correct audience setting selected should fix this. Double-check the audience toggle before generating — Internal and External produce meaningfully different language and framing.

### I can't find a Release I previously created

Check whether the Release has been archived: click **Show Archived** at the top of the Release Boards list. It may also have been moved to another workspace with **Copy or move…**.

### The Release board is showing outdated status for Features synced from JIRA

Check your JIRA sync configuration in Settings > Integrations. If automatic sync is enabled, confirm the polling interval and wait for the next sync cycle. If webhooks are configured, check that they're still active. As a quick fix, trigger a manual sync from the integration settings.

---

*This is version 1 of the Releases documentation, based on the Lodestone knowledge base from early 2025, updated with confirmed platform behavior.*
