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

Yes. Create a separate note for each audience with **+ New release note** in the Release notes section, and set each note's **Internal / External** switch. Each note remembers its audience. Regenerating overwrites only the note you're generating.

### What happens to Features when I archive a Release?

Nothing. Features are unaffected by archiving — they remain in the backlog and any other Releases they belong to. Archiving only removes the Release from your active list.

### Can I unarchive a Release?

Yes. Click **Show Archived** on the Release Boards list, open the ⋮ menu on the Release's row and choose **Unarchive**.

### How do I remove a release note?

Open the ⋮ menu next to the note's name and choose **Remove**, then confirm. Removing deletes the note's text and item selections, and can't be undone.

### Can I copy or move a Release to another workspace?

Yes, if you're an Admin or Builder in both workspaces. Use **Copy or move…** in the ⋮ menu on the Release Boards list. Copy leaves the original in place; Move takes it, with its history, to the other workspace. See the How-tos page for the steps.

---

## Common Issues

### A Feature's status updated in the Release but didn't update in the backlog

This shouldn't happen — status is a single source of truth and updates everywhere simultaneously. If you're seeing a discrepancy, try refreshing the page. If the issue persists, check whether the JIRA integration is creating a conflict with the status mapping.

### A Feature's status updated in JIRA but isn't showing on the Release board

This is usually a status mapping issue. Check Settings > Integrations > JIRA and review the status mapping configuration — the JIRA status may not be mapped to a Lodestone status stage. Also check whether webhooks are on; without them, select **Sync** on the JIRA card to bring changes in.

### My Forecast positions disappeared

This is expected. Forecast moves aren't saved: they reset when you switch back to Actual, reload the page, or leave it.

### The Release Notes don't reflect the audience I selected

Each release note has its own **Internal / External** switch, next to the note's name. Check the switch for the note you're generating, then regenerate. Internal and External produce meaningfully different language and framing. Notes created before each note had its own audience start as Internal, so check older notes you meant for customers.

### I can't find a Release I previously created

Check whether the Release has been archived: click **Show Archived** at the top of the Release Boards list, and use **Unarchive** in its ⋮ menu to bring it back. It may also have been moved to another workspace with **Copy or move…**.

### The Release board is showing outdated status for Features synced from JIRA

Check your JIRA setup in Settings > Integrations. If webhooks are on, check that they're still active. If you use **Automatic Sync**, check that it's turned on and saved, and look at when the last sync ran: it pulls changes from JIRA every 1 to 24 hours or every 7 days, depending on the interval you chose, so recent JIRA changes appear after the next run. Select **Sync** on the JIRA card to bring changes in straight away.

---

*This is version 1 of the Releases documentation, based on the Lodestone knowledge base from early 2025, updated with confirmed platform behavior.*
