# Backlog — How-tos & Workflows
*Step-by-step guides for the most common Backlog workflows*

---

## Creating a Feature

### Option A: Directly in the Backlog

The most straightforward way to add a Feature is directly from the Backlog.

1. Navigate to the Backlog from the left-hand navigation.
2. At the top of the Backlog, find the entry row: a type picker, a **Name** box, and a **Description** box.
3. If your organization uses several object types, choose one from the picker. It starts on your organization's default type.
4. Type a Name. This is the only required field.
5. Optionally add a Description. The more context you provide, the better any AI-generated documents will be. (Shift+Enter starts a new line.)
6. Press Enter to create it. It appears in the Backlog right away, and the row clears so you can add the next one.

### Option B: From a Roadmap

If you're building out a Roadmap and a new idea comes to mind, you can type it directly into the Roadmap entry field. When you do, Lodestone automatically adds it to the Backlog as well. No extra step required. If your organization uses several object types, the **New items are** picker under the Roadmap's entry field sets the type; it starts on your organization's default type.

<img src="https://docs-media.lodestone.pm/backlog/backlog-05-v1.png" alt="A roadmap's Select feature dropdown open, listing existing backlog features such as FEAT-009 Mileage tracking with GPS and FEAT-014 NetSuite two-way sync." width="515" height="374">

### Option C: From an Extract

When you accept an Extract — an AI-identified idea surfaced from a meeting transcript — it automatically becomes a Feature. The Feature Name and Description are carried over from the Extract.

> **Tip:** Don't wait until you have full context to create a Feature. Lodestone is designed for ideas to start lightweight and grow richer over time. A name is enough to preserve the signal.

---

## Importing Features from CSV or Excel

If you have a list of Features in a spreadsheet, you can import them directly into the Backlog from a CSV file or an Excel workbook (.xlsx).

1. Navigate to the Backlog from the left-hand navigation.
2. Open the **Import/Export** menu in the Backlog toolbar and select **Import from CSV / Excel**.
3. Choose your .csv or .xlsx file. For an Excel workbook, Lodestone reads the first worksheet.
4. In the **Map Columns** dialog, choose which column holds the Feature Name and which holds the Description. Each must be a different column. Columns without a header appear as Column A, Column B, and so on.
5. Confirm the mapping. Lodestone adds the Features to your backlog and shows how many it imported.

<img src="https://docs-media.lodestone.pm/backlog/backlog-07-v1.png" alt="The Backlog's Import/Export menu open, with Import from CSV / Excel and Export to CSV." width="372" height="154">

The first row of the file is treated as the header row. Files can be up to 5 MB, and Lodestone imports up to 2,000 rows from a single file. If your file has more rows, Lodestone warns you and imports only the first 2,000.

An import is all or nothing. If any row can't be imported, for example a row with no feature name, Lodestone tells you which row and imports nothing, so you can fix the file and try again.

> **Tip:** Feature Name and Description are both required, and they're the only two fields an import fills in. Set status, evaluation scores, and other fields on the Features after you import them. Imported Features with a good description are ready for AI document generation without extra editing.

> **Note:** Older Excel files (.xls) aren't supported. Open the file in Excel and save it as .xlsx or .csv first.

> **Note:** Import creates new Features only. It does not update existing ones. Importing a file with a name that already exists in your backlog creates a duplicate.

---

## Editing and Enriching a Feature

To open a Feature's detail view, click its name anywhere it appears in the backlog.

From the Feature Detail page you can:

- Edit the Feature Name and Description
- Update the Feature's Status
- Enter evaluation scores (Value, Effort, or whichever framework your team uses)
- Generate and manage Documents for this Feature (PRD, Opportunity Canvas, User Stories, and more)
- Build a **Financial Forecast** for this Feature — modeling expected costs, revenue impact, and ROI
- Link parent objects (including Goals) using the **Hierarchy** card in the right-hand column

The Feature Detail page is organized into tabs. The first tab contains the core Feature information and Documents. The second tab, **Financial Forecast**, is where you create and manage financial models.

There's no required sequence — enrich a Feature however and whenever it makes sense.

---

## Linking a Parent Object

The **Hierarchy** card, in the right-hand column of an item's detail page, lets you connect any item to a parent in the object hierarchy — including a Goal.

**To add a parent:**

1. Open the item detail page by clicking the item's name in the Backlog.
2. Find the **Hierarchy** card in the right-hand column.
3. Click **+ Add parent**, then type in the search box to find the parent by name or typed ID.
4. Select the parent from the results. It appears as a chip showing the typed ID and name.

<img src="https://docs-media.lodestone.pm/backlog/backlog-08-v1.png" alt="A feature's Hierarchy card with two parents, FEAT-029 Card reconciliation and GOAL-003 Cut month-end close time in half, and an Add parent button." width="515" height="122">

You can add multiple parents if the item contributes to more than one Goal or parent object.

**To remove a parent:**

Click the × on any parent chip. The connection is removed immediately.

> **Note:** If your organization has configured parent/child type constraints in Settings > Taxonomy, the **Add parent** list only shows objects of types that are allowed as parents for this item's type. If you see fewer results than expected, this is why. If no types are allowed as parents, the card shows *No parent types configured in Taxonomy Settings* instead of **+ Add parent**.

---

## Updating Feature Status

Feature status can be updated in several places:

- From the Backlog — inline status change
- From the Feature Detail page
- From a Release board — drag the Feature card to a new column

Regardless of where you update it, the change propagates everywhere. A status update in a Release is reflected in the backlog, and vice versa.

> **Important:** Status stages are configured globally in Settings. If you need a stage that doesn't exist yet (e.g. "In Review" or "Blocked"), an admin can add it there.

---

## Scoring and Evaluating Features

Evaluation fields appear on the Feature Detail page. Which fields are shown depends on the evaluation framework configured in Settings.

### Entering scores

1. Open the Feature Detail page by clicking the Feature name.
2. Locate the evaluation section (typically on the right side or below the description).
3. Enter values for each scoring input (e.g. Reach, Impact, Confidence, Effort for RICE).
4. Lodestone calculates the composite score automatically.

Scores appear in the Backlog, where you can sort and compare Features by their evaluation results.

![Value and Effort ratings such as Medium, Large and Extra Small next to Fernhill features and their tags in the Backlog.](https://docs-media.lodestone.pm/backlog/backlog-10a-v1.png)

### Changing your evaluation framework

You can switch evaluation frameworks at any time in Settings. This changes which fields are displayed — it doesn't delete previously entered scores or alter what the Feature represents.

To get there quickly, click **Evaluation Method** in the Backlog toolbar. It opens the evaluation settings (Settings > Modules > **Features**) directly. Only Admins can change the method.

![Settings, Modules, Features: the Feature Evaluation Criteria section, with Value / Effort selected and RICE and Custom as the other choices.](https://docs-media.lodestone.pm/backlog/backlog-18-v1.png)

---

## Adding a Feature to a Roadmap

1. Open the Roadmap you want to add the Feature to.
2. In the item entry field, start typing the Feature name.
3. Select it from the dropdown that appears — this links the existing Feature rather than creating a duplicate.
4. Position it in the hierarchy using drag-and-drop nesting.

A Feature can be added to multiple Roadmaps. There is no limit.

---

## Adding a Feature to a Release

1. Open the Release you want to populate.
2. Use the Feature dropdown to select Features from your backlog.
3. Selected Features appear as cards in the Kanban board under their current status column.

Like Roadmaps, Features can belong to multiple Releases simultaneously.

---

## Generating Documents for a Feature

Lodestone can generate a range of written artifacts directly from a Feature. See the Documents module guide for full detail, but the quick workflow is:

1. Open the Feature Detail page.
2. Click the tab for the document you want, for example **Product Requirements Document**, **Opportunity Canvas**, or **User Stories**.
3. Click **Generate Draft**. Lodestone uses the Feature Name, Description, and your Organization Description to produce a first draft.
4. Review and edit the output — all generated content is fully editable.

To see where things stand, the **General** tab has a **Documents** card listing each document type with its status: **Not Started**, **Done**, or **Synced**. Click a document's name to open its tab.

![The Receipt OCR auto-fill feature's tabs, from General to Prototype, with the Product Requirements Document tab open in the document editor.](https://docs-media.lodestone.pm/backlog/backlog-12-v1.png)

> **Tip:** The quality of AI-generated documents is directly tied to the richness of your Feature Description. A one-sentence description produces a thin document. A well-written paragraph produces a much more useful draft.

---

## Viewing and Managing Quotes on a Feature

When a quote from an Extract or imported transcript is associated with a Feature, it appears in the **Quotes** section of the Feature Detail page. Quotes link product decisions back to real customer conversations.

Each quote displays:
- The quote text
- **Company name**, **speaker name**, and **revenue** (where available from the source)
- A source badge indicating its origin (Gong, Fireflies, Manual, or Intel Report)

### Editing a quote
Click directly on any quote field to edit the text, company name, or speaker in place.

To set a quote's revenue, click **Click to add revenue** (or the current amount) and type it. You can type the amount the way you'd write it, such as `$12,000.50`; currency signs, commas and spaces are ignored. If what you type isn't an amount, Lodestone tells you and doesn't save it. Leave the box blank when you don't know the revenue: blank means unknown, while a revenue of $0 is shown as **$0**.

### Deleting a quote
Click the delete icon on a quote to remove it from the Feature. Deletion is permanent — the quote is removed from this Feature's quote library and cannot be recovered.

---

## Archiving a Feature

Archiving removes a Feature from your active Backlog without deleting it. The Feature is hidden from the default Backlog view but all its data — name, description, status, documents, quotes — is preserved and fully recoverable.

**To archive a Feature:**
1. Open the Feature's status menu from the Backlog row or the Feature Detail page.
2. Select **Archived**.

The Feature disappears from the default Backlog view immediately. It has not been deleted — it is in an archived state.

To view archived Features, use the status filter and include **Archived** in your selection. Archived items appear alongside active items when the filter is active.

---

## Restoring an Archived Feature

Restoring returns an archived Feature to its prior status (the status it had before being archived) and makes it visible in the Backlog again.

**To restore a Feature:**
1. Open the status filter and select **Archived** to surface archived Features.
2. Open the Feature's status menu and select any active status — the Feature will be restored to that status.

The Feature reappears in the default Backlog view and is fully active again.

---

## Deleting a Feature

Deleting a Feature is permanent. When a Feature is deleted, it is removed from any Roadmaps, Releases, or Strategies it belonged to. Associated Documents are deleted along with it.

**To delete one or more items:**
1. In the Backlog, tick the checkbox on each item you want to delete.
2. Click **Delete** in the toolbar that appears.
3. Lodestone asks you to confirm, saying how many items will be deleted. Click **Delete** to confirm.

> **Warning:** There is no undo. If you want to remove a Feature from your active view without losing it permanently, use Archive instead (see above).

---

## Comparing Forecasts for Selected Items

If several items have a Financial Forecast, you can compare them side by side.

1. In the Backlog, tick the checkbox on two or more items that have a forecast.
2. Click **Compare forecasts** in the toolbar. The number in brackets is how many of the selected items have a forecast.

Compare Forecasts opens with just those items. Selected items without a forecast are left out; hover over the button to see how many. The button appears only when at least two of the selected items have a forecast. See [Financial Forecast: How-tos & Workflows](./financial-forecast-02-how-tos-and-workflows) for reading the comparison.

---

*Next: Advanced & Customization — object types, evaluation frameworks, and power-user options.*
