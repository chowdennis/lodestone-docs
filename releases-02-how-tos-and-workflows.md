# Releases — How-tos & Workflows
*Step-by-step guides for the most common Release workflows*

---

## Creating a Release

Any workspace member can create a Release. There are two starting points.

### Option A: Create a blank Release

1. Navigate to the Releases module from the left-hand navigation.
2. Create a new Release and give it a name. Names can be changed at any time.
3. A Kanban board is created with your default status stages.
4. Add Features from your backlog using the **Select Feature** box at the top of the board.

### Option B: Create from a Roadmap

1. On the Releases list, click **New Release**.
2. Under **Import features from a roadmap**, open **Choose a Roadmap** and pick an active Roadmap.
3. The Release is created straight away, named after the Roadmap, with every item on the Roadmap added as a card in the column that matches its current status.
4. Rename the Release on its board if you need to.

Creating from a Roadmap is the most common pattern for quarterly or milestone-based tracking — it ensures your Release reflects your planned work without having to add Features one by one.

---

## Adding and Removing Features

### Adding Features
Use the **Select Feature** box on the Release board to select Features from your backlog. Features appear as cards in the column matching their current status. Pressing Enter when the text matches no existing Feature creates a new Feature and adds it.

### Removing Features
To remove a Feature from a Release, open the card's ⋮ menu and choose **Remove**. Removing a Feature from a Release does not affect the Feature itself — it remains in the backlog and any other Releases it belongs to.

---

## Updating Feature Status

Feature status can be updated directly from the Release board by dragging a card to a different column. This updates the Feature's status everywhere — in the backlog, in other Releases, and in any other view.

> **Important:** Because status is a single source of truth, a status change here is a real change. If your team uses JIRA and has the integration active, status changes in JIRA will also flow through to your Release board automatically.

---

## Using Forecast Mode

Forecast mode lets you project anticipated progress without changing real status data.

1. Toggle the Release to **Forecast** mode using the Actual / Forecast toggle.
2. Move Feature cards to the columns representing their anticipated status.
3. Export the forecast view as PNG, PPT or Google Slides to share with stakeholders.

<video src="https://docs-media.lodestone.pm/releases/releases-08-v1.mp4" poster="https://docs-media.lodestone.pm/releases/releases-08-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="The board is switched from Actual to Forecast, each card in the Completed column is tagged Forecast, and it is switched back to Actual with nothing changed."></video>

Forecast moves aren't saved. Switching back to Actual or reloading the page resets the board, so export the forecast view before you leave it.

> **Use case:** Before a stakeholder check-in, switch to Forecast, move Features to reflect what you expect to be completed by the meeting date, and export that view to share as a "projected status" snapshot.

---

## Generating Release Notes

Release Notes are generated from within the Release and can be tailored to different audiences.

1. Open the Release.
2. In the Release Notes section, click **+ New Release** to start a set of notes, or select an existing set.
3. Tick the checkbox on each Feature card you want to include.
4. Set the **Internal / External** switch next to Release Notes:
   - **Internal** — suitable for team members, leadership, and CS
   - **External** — suitable for customers and partners
5. Click **Generate Draft**. Lodestone produces a text-based set of notes tailored to the chosen audience.

Release Notes can be:
- **Copied** with the **Copy** button for use in email, Slack, or other channels

> **Note:** Regenerating Release Notes overwrites the previous version. If you need to preserve a previous version, copy or export it before regenerating.

---

## Creating Multiple Sets of Release Notes

A single Release can have multiple sets of Release Notes — for example, one for an internal audience and one for customers.

Create one set per audience: click **+ New Release** again for each set, then generate it with the matching Internal or External setting. Each set keeps its own text.

---

## Exporting a Release

Choose a format from the **Export** menu:

<img src="https://docs-media.lodestone.pm/releases/releases-11-v1.png" alt="The release board's Export menu open, listing PNG, PPT, Google Slides, Markdown and Export as HTML." width="212" height="217">

### PNG
A static image of the Kanban board in its current state. Useful for quick sharing in emails, Slack, or documents.

### PPT
A PowerPoint version of the board. Useful when incorporating the Release view into a larger presentation.

### Google Slides
The board as an image on a Google Slides slide. Requires a connected Google account.

### Markdown (.md)
A text-based export of the Release, formatted as a Markdown document. It also includes the text of every set of Release Notes. Useful for pasting into Notion, Confluence, GitHub, or any tool that accepts Markdown.

### HTML (shareable link)
Generates a responsive, server-rendered HTML snapshot of your Release board and returns a shareable link. Like Roadmap HTML exports, this produces a `/share/...` URL rather than downloading a file — anyone with the link can view the Release in a browser without logging in to Lodestone.

To generate, open **Export** and choose **Export as HTML**, then click **Copy last link** to copy the link. Each generation produces a new URL, and **Copy last link** always copies the most recent one for this Release; previous links remain valid.

PNG, PPT and Google Slides export the view on screen, so switch to Actual or Forecast first. Markdown and Export as HTML always show the Actual board.

> **Note:** PNG, PPT and Google Slides exports are an image of the board only, with no Release Notes or speaker notes.

---

## Renaming a Release

Release names can be edited at any time. Click the Release name to edit it directly.

---

## Archiving a Release

When a Release is complete or no longer active:

1. On the Release Boards list, open the ⋮ menu on the Release's row.
2. Choose **Archive**. It happens straight away, with no confirmation.

Archiving removes the Release from your active list but preserves it for reference. All Features in the Release are unaffected — they remain in the backlog and any other Releases they belong to.

To see archived Releases, click **Show Archived** at the top of the list. Archived Releases can't currently be restored.

---

## Copying or Moving a Release to Another Workspace

If you belong to more than one workspace, you can copy or move a Release into another one.

1. On the Release Boards list, open the ⋮ menu on the Release's row and choose **Copy or move…**.
2. Under **Action**, choose **Copy** (the original stays here) or **Move** (it leaves this workspace, with its history).
3. Under **To workspace**, choose where it should go.
4. Under **What to include**, choose **Just these items** (links to anything else are removed) or **Everything linked** (child items, and the backlog items on the Release).
5. Click **Copy** or **Move**. Documents, financial models and customer quotes always come along. The Release's Release Notes come along too.

You need the Admin or Builder role in both workspaces. Admins can move any item; Builders can move only items they created.

---

*Next: Advanced Features & Customization — Forecast mode strategy, Release Notes best practices, and JIRA sync behavior.*
