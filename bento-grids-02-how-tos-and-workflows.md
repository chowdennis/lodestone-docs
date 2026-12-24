# Bento Grids — How-tos & Workflows
*Step-by-step guides for the most common Bento Grid workflows*

---

## Creating a Bento Grid from a Release Note

This is the most common workflow. If you have an existing Release with Release Notes, this takes about two minutes.

1. Navigate to **Bento Grids** in the left-hand navigation.
2. Click **New Bento Grid**.
3. In **Select Release Note**, pick the note you want. Each entry shows the Release name and the note name, newest first. You can also click a note's row (or **View Grid**) on the Bento Grids list.
4. A configuration dialog appears. Choose:
   - **Aspect ratio** — 16:9 for slides, 4:3 for documents, 1:1 for social sharing
   - **Output type** — Single Image (one slide with the whole grid) or Full Presentation (adds a slide per section)
   - **Theme** — Light or Dark
   - **Tags** — Whether to show category labels on each cell
   - **Icons** — Whether to show icons on each cell
5. Click **Generate sections**. The AI reads the Release Note and proposes sections.
6. Review the sections. You can edit each section's title and bullet points, tag, significance, icon and colour, change its position, remove it, add sections, or choose another **Layout template**. To change the settings, click **Back**.
7. Click **Approve & Render**. The grid is drawn and saved, and a "Bento grid saved" message confirms it. The grid is named after the Release and the note, for example "Fernhill 5.2 — New Release Note".
8. Export it (see below).

You can also start from a Release: click **Create Bento Grid** under its saved release notes. It opens the Bento Grids page for that Release Note, at step 4.

<video src="https://docs-media.lodestone.pm/bento-grids/bento-grids-02-v1.mp4" poster="https://docs-media.lodestone.pm/bento-grids/bento-grids-02-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="Creating a Bento Grid: choosing the Fernhill 5.2 release note, the Configure your Bento Grid settings, Generate sections, reviewing the sections and clicking Approve and Render, which saves the grid."></video>

---

## Creating a Bento Grid from a File Upload

Use this when your release content lives outside of Lodestone — in a document, a Notion page, or a markdown file.

1. Navigate to **Bento Grids** and click **New Bento Grid**.
2. Instead of choosing a Release Note, drop a file on the upload box or click it to choose one. You can also click a sample under **Or try a sample**.
3. Use a .txt, .md or .docx file of up to 20 MB. A larger file is refused with "That file is over 20 MB. Use a smaller file."
4. Configure the appearance settings (same as above).
5. Review and confirm the AI grouping.
6. Export or save.

Grids created from file uploads are stored as standalone grids and are not linked to any Release. They're named after the file, without its extension.

<img src="https://docs-media.lodestone.pm/bento-grids/bento-grids-03-v1.png" alt="The New Bento Grid page with the Select Release Note list, an upload box for .txt, .md or .docx files, and sample buttons." width="630" height="527">

---

## Exporting a Bento Grid

<img src="https://docs-media.lodestone.pm/bento-grids/bento-grids-04-v1.png" alt="The Export menu of a saved Bento Grid: PowerPoint (.pptx), Google Slides, Image (.png) and Export as HTML." width="440" height="195">

### PNG (Single Image)
Exports the entire grid as one image. Best for sharing in emails, Slack, or dropping into a document.

### PowerPoint (.pptx)
Exports the grid as a PowerPoint file. In Single Image mode, this produces one slide. In Full Presentation mode, that slide is followed by one slide per section, each showing the whole grid with the other tiles faded, which is useful for narrating the release in a meeting.

### Google Slides
Sends the grid to your Google Drive as a Google Slides presentation and opens it. A Google sign-in window opens the first time; it doesn't use Lodestone's integration settings.

### HTML (shareable link)
Generates a responsive, server-rendered HTML snapshot of the Bento Grid and returns a shareable link. Like the Roadmap and Release HTML exports, this produces a `/share/...` URL rather than downloading a file — anyone with the link can view the grid in a browser without logging in to Lodestone.

Open **Export** and choose **Export as HTML**, then click **Copy last link** to copy the link. Each generation produces a new URL; **Copy last link** copies the newest one until you reload the page. Previous links remain valid.

---

## Saving a Bento Grid

**Approve & Render** saves the grid; you don't need to click **Save**. The **Save** button reads **Saved**, with a check mark, while there are no unsaved changes. Saving again keeps the grid's name. Saved grids:

- Appear in the Bento Grids list under their Release Note name (or as a standalone grid if file-sourced)
- Can be reopened and re-exported at any time
- Show the date they were last updated and who created them

To change a saved grid's text, click **Edit sections**, make your changes and click **Approve & Render** again.

---

## Viewing and Managing Existing Bento Grids

The Bento Grids list shows one row per Release Note on an active Release, plus one per grid made from an uploaded file:

- **Release Note-linked grids** — listed by Release Note name, with the Release name shown below. A "Saved" indicator appears if a grid has been generated and saved. If no grid exists yet for a given Release Note, clicking through starts the creation flow for that note.
- **Standalone grids** — listed by grid name and labeled **Uploaded file**.
- **Grids from archived Releases** — listed by grid name, with the Release name followed by **(archived)**.
- **Old-format grids** — grids made with the Release page's earlier generator are labeled **Old format: can't be opened**. They can't be opened or copied, only deleted.

Click **View Grid** on any entry to open it and access export options.

Before a grid is saved, a Release Note's row shows only its Release and when it was last updated:

![The Bento Grids list before any grid is saved: the New Release Note from Fernhill 5.2 with a View Grid button.](https://docs-media.lodestone.pm/bento-grids/bento-grids-05a-v1.png)

After saving, the row shows **Saved** and who created the grid:

![The Bento Grids list after saving: New Release Note, Fernhill 5.2, Saved, last updated December 1, 2026, created by Demo, with Copy or move and View Grid.](https://docs-media.lodestone.pm/bento-grids/bento-grids-05-v1.png)

To copy a grid to another workspace or move it there, click **Copy or move…** on its row. You need the Admin or Builder role in both workspaces. A grid copied without its Release becomes a standalone grid.

### Deleting a grid

Click **Delete** on the grid's row and confirm. The grid, its saved image and its PowerPoint are deleted, and this can't be undone. For a Release Note, the row stays in the list without **Saved**, so you can create a new grid from it. Deleting needs permission to delete in Releases.

---

## Updating a Bento Grid After the Release Notes Change

A saved grid doesn't change when its Release Notes change. You have three options:

- **Edit the text.** Click **Edit sections**, change it, and click **Approve & Render**.
- **Make a new grid from the updated notes.** Delete the grid from the Bento Grids list, then open the Release Note's row again. The new grid is generated from the note as it is now.
- **Regenerate from the original text.** Click **Edit sections**, then **Back** to reopen the settings and generate the sections again, for example with different settings. This uses the release note text the grid was first made from, not later changes. Grids created before this option was added can't be regenerated: Lodestone says so, and you can still edit their sections.

> **Note:** Each Release Note has one grid. Export a copy before editing if you want to keep the earlier version.

---

*Next: Advanced Features & Customization — getting the most from configuration, output types, and export strategies.*
