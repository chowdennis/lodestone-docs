# Backlog — Troubleshooting & FAQs
*Common issues, edge cases, and answers to frequent questions*

---

## Frequently Asked Questions

### Do I need to fill in all the fields before saving a Feature?

No. The only required field is the Feature Name. You can save immediately with just a name and add description, status, evaluation scores, and documents later. Features are designed to start lightweight.

### Can a Feature belong to more than one Roadmap or Release?

Yes. There are no limits on how many Roadmaps or Releases a Feature can belong to. A single Feature might appear on a quarterly release board, a yearly roadmap, and a strategic plan simultaneously — it's the same object in each place.

### I updated a Feature's status in a Release. Will it update in the Backlog too?

Yes. Status is a single value on the Feature itself. When you move a Feature card to a new column in a Release, that status change applies to the Feature everywhere — Backlog, other Releases, and any other view it appears in.

### What's the difference between a Feature in Lodestone and a ticket in JIRA?

Features represent product intent — the idea, the context, and the narrative around something your team might build. JIRA tickets represent delivery tasks — the implementation work that developers pick up and execute.

The two can be synced via the JIRA integration, so a Feature in Lodestone is linked to one JIRA issue, created with the default issue type you choose (for example Epic, Story or Task). With JIRA two-way sync on, new items become JIRA issues only if their type is set to **Send new items to Jira** in Settings > Taxonomy (Admins can change this; Builders can see it). But they serve different purposes. Lodestone is for planning and communication; JIRA is for execution.

### Why did my Feature disappear from the Backlog after I added it to a Roadmap?

If a Feature becomes a parent item in a Roadmap (i.e. you nested other items beneath it), it transforms into a grouping label and is removed from the Backlog. This is intentional — parent items are structural containers, not actionable Features. Their child Features remain in the Backlog and inherit the parent as a tag.

If you didn't intend this, check whether anything was accidentally nested beneath the Feature in the Roadmap view.

### My AI-generated documents don't seem relevant to our product. What's wrong?

The most common cause is a thin Feature Description. The AI uses the Feature Name, Description, and your Organization Description to generate content. If your description is minimal (or missing), the output will be generic.

Two things to try:

- Add more context to the Feature Description — what problem does this solve? Who is it for? What does success look like?
- Update your Organization Description in Settings — this adds industry and business context to every document generation.

### Can I archive a Feature instead of deleting it?

Yes. Archiving is the recommended approach when you want to remove a Feature from your active Backlog without permanently losing it. An archived Feature is hidden from the default Backlog view but retains all its data — name, description, documents, quotes, relationships — and can be restored at any time by changing its status to any active stage.

To archive: open the Feature's status menu and select **Archived**. To view archived items: use the status filter and include **Archived**. To restore: change the archived Feature's status to any active stage.

### Can I delete a Feature?

Yes. Deleting a Feature is permanent — it is removed from any Roadmaps, Releases, or Strategies it belonged to, and its associated Documents are deleted as well. There is no undo. Consider archiving first if there's any chance you'll want the Feature back.

### What's the difference between archiving a Feature and deleting it?

Archive is reversible: the Feature is hidden from the active Backlog but preserved with all its data. You can restore it at any time. Delete is permanent: the Feature and all its associated Documents are removed from the platform with no recovery path. Archive is the safer choice whenever you're uncertain.

### How do I delete several items at once?

Tick the checkbox on each item, click **Delete** in the toolbar, then confirm. The items, their documents and their links to other items are deleted permanently.

### How do I compare the forecasts of several items?

Select two or more items that have a Financial Forecast and click **Compare forecasts**. Items without a forecast are left out. See [Financial Forecast: How-tos & Workflows](./financial-forecast-02-how-tos-and-workflows).

### What's the difference between a blank quote revenue and $0?

Blank means the revenue isn't known. $0 means the customer's revenue is zero, and it's shown as **$0**.

### Can I create a custom evaluation framework?

Yes. Lodestone supports custom evaluation criteria. You can define your own input fields, data types, and calculation formula in Settings > Modules under the **Features** sub-tab. Your custom score then appears in the Backlog in place of the Value / Effort or RICE fields.

### Can I change the status stage names?

Yes. Go to Settings > Modules, then select the **Features** sub-tab. You can rename existing stages and add new ones. Changes are global and take effect immediately across all Features, Releases, and any other view that shows status.

### Are evaluation scores used automatically anywhere, or are they just for reference?

Scores are primarily a reference and discussion tool — they don't automatically move Features up or down a priority list or change any other system behavior on their own. However, they do feed into two specific places:

- **Roadmap contextual visualization** — Features can be sized and colored by Value or Effort in the sunburst chart.
- **Bottom-up Strategy** — evaluation scores can be aggregated as part of a bottom-up strategy table.

Outside those contexts, scores are visible in the Backlog for sorting and comparison, but they don't drive automated decisions.

### What is an object type, and what is the Type column in the Backlog?

Every item in the Backlog has an object type. The default type is **Feature**. If your team has defined additional types (Epics, Bugs, Tasks, etc.) in Settings > Taxonomy, items can be assigned those types. The Type column in the Backlog table shows each item's current type. Clicking the type name opens a dialog to reassign it.

<img src="https://docs-media.lodestone.pm/backlog/backlog-16-v1.png" alt="The Backlog's ID and Type columns: FEAT-038 and FEAT-037 are Features, THEM-004 to THEM-001 are Themes." width="393" height="399">

### What does "Untyped" mean next to an item?

"Untyped" appears when an item does not yet have an object type assigned. This happens for items created before your organization configured custom types in Settings > Taxonomy. You can assign a type to any Untyped item by clicking the type badge in the item detail header or the type cell in the Backlog table.

### What is a typed ID (e.g. FEAT-001)?

When an object type is assigned to an item, Lodestone generates a stable typed ID using the type's prefix and a sequential counter. For example, the first Feature assigned the FEAT prefix becomes FEAT-001. This ID appears in the item detail header and remains fixed even if the type is later renamed.

### Can I change an item's type after it's been assigned?

Yes. Type changes are available from the Backlog table and from the item detail header. If your organization has defined parent/child type constraints, the dialog will warn you if the change would violate a hierarchy relationship — in that case, reparent or reassign the conflicting items in the Roadmap module first.

---

## Common Issues

### I can't find a Feature I just created

A few things to check:

- Make sure you're in the Backlog (not a specific Roadmap or Release view).
- Check if a filter is active — an active status, tag, or type filter might be hiding the Feature.
- Check whether it's Completed. The Backlog hides Completed and Archived items by default. To see them, click **Filter**, choose **Status**, and pick **Completed** (or **Archived**). While a status filter is on, the Backlog shows only the statuses you've picked, so pick the others too if you want everything. If your team has renamed or added status stages, the hidden one is the last stage in your list. The **Showing X of Y features** count below the table counts only the items your filter shows, and changing the status filter takes you back to the first page.
- If you created the Feature from a Roadmap and it's already been made a parent item, it won't appear in the Backlog. Check the Roadmap to find it.

<video src="https://docs-media.lodestone.pm/backlog/backlog-23-v1.mp4" poster="https://docs-media.lodestone.pm/backlog/backlog-23-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="'receipt' is typed into the Backlog's search box and the list narrows to the ten features that match."></video>

### I don't see a Compare forecasts button

It appears only when at least two of the items you've selected have a Financial Forecast. Open an item's **Financial Forecast** tab to check whether it has one.

### A Feature's status isn't updating when I change it in a Release

This should not happen — status is a single value on the Feature and updates everywhere simultaneously. If you change a Feature's status in a Release, it updates in the Backlog instantly, and vice versa. If you are seeing a discrepancy, try refreshing the page. If the issue persists, check whether a JIRA sync conflict is causing an override — review your status mapping in Settings > Integrations > JIRA.

### I'm seeing stale or incorrect evaluation scores

If you recently switched evaluation frameworks in Settings, the fields shown will have changed. Previously entered scores for a different framework are preserved but hidden — they are not deleted. If you switch back to the previous framework, those scores will reappear. The active view only shows the inputs for the currently selected framework.

### Documents I generated for a Feature look generic

See the FAQ above on AI-generated documents. The most effective fix is improving the Feature Description and the Organization Description in Settings. If the output is still off after doing both, consider whether the document type is the right one for your needs — for example, an Opportunity Canvas may be more useful than a PRD at early stages.

### I accidentally deleted an Extract — can I recover it?

No. Deleting an Extract removes it permanently — there is no undo or recovery path. If the idea was important, you'll need to create it manually as a Feature in the Backlog.

### My CSV or Excel import failed

An import either adds every row or adds nothing. When something goes wrong, Lodestone shows an **Import failed** message that says what to fix. Correct the file and import it again; nothing from the failed attempt was added.

| Message | What to do |
|---|---|
| "Row 4 has no feature name in the selected column. Nothing was imported." | Fill in the feature name on the listed rows, or check that you mapped the right column. Lodestone lists up to five row numbers. |
| "Row N: … Nothing was imported." | Lodestone couldn't save that row. Check the row named in the message and try again. |
| "The file is larger than 5 MB." | Split the file or remove columns you don't need. |
| "Older .xls files aren't supported. Save it as .xlsx or .csv in Excel and try again." | Re-save the workbook in a newer format. |
| "The file needs a header row and at least one row of data." | Make sure the first row holds column names and at least one Feature follows it. |
| "The CSV file couldn't be read." / "The Excel file couldn't be read." | The file may be damaged or not a real CSV or Excel file. Export it again from your spreadsheet tool. |

Row numbers match the row numbers you see in Excel or Google Sheets, with the header as row 1.

If your file has more than 2,000 rows, Lodestone doesn't fail the import. It warns you and imports only the first 2,000 rows.

### The Type column isn't showing in my Backlog

If the Type column is not visible, check that your organization has completed Taxonomy setup in Settings > Taxonomy. The column appears once at least one type has been configured. If types are configured but the column is still missing, try a hard refresh (Cmd+Shift+R or Ctrl+Shift+R).

---

*This documentation reflects the Lodestone platform as of July 2026, including the Backlog rename, Object Type system, and HTML export.*
