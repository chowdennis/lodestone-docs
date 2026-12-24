# Bento Grids — Overview & Concepts
*What they are, why they matter, and how they fit into Lodestone*

---

## What Is a Bento Grid?

A Bento Grid is a visual release summary — a polished, at-a-glance layout that turns release notes into something you'd actually want to share with a customer-facing team, a sales team, or leadership.

The name comes from bento boxes: every compartment serves a purpose. Each cell in the grid highlights a shipped feature, improvement, or fix in a compact, structured format. The result is something that communicates what went out without requiring anyone to parse a wall of bullet points.

![A finished Bento Grid for the Fernhill 5.2 release note: a large title tile and three tiles, Flexible Approval Chains, Receipt Auto-Fill and Project Cost Allocation, each tagged New Feature.](https://docs-media.lodestone.pm/bento-grids/bento-grids-01-v1.webp)

---

## The Problem It Solves

Release notes are useful internally but rarely effective as communication artifacts. By the time they reach sales, CS, or leadership, they've been paraphrased into an email, stripped of context, or ignored entirely.

Bento Grids give release notes a visual form that travels well — a self-contained snapshot of what shipped, designed to be read in seconds and easy to share externally.

---

## How Bento Grids Work

A Bento Grid takes source content — either a set of Release Notes from an existing Release, or a file you upload — and uses AI to group it into sections. Each section becomes a cell in the grid. You review and edit the sections, then approve them; approving renders and saves the grid.

The process has four steps:

1. **Source** — select a Release Note from an existing Release, or upload a file with release content
2. **Configure** — choose your appearance settings (aspect ratio, output type, theme, tags, icons)
3. **Review** — the AI groups the content into sections; you can edit, add, remove or reorder them and pick a layout template
4. **Approve & Render** — the grid is drawn and saved; export it as PNG or PowerPoint, send it to Google Slides, or share it as an HTML link

---

## Key Concepts

### Release Note-linked Bento Grids
When you create a Bento Grid from an existing Release Note, it is linked to that note and named after the Release and the note, for example "Fernhill 5.2 — New Release Note". These grids appear in the Bento Grids list alongside the name of the Release they came from, including Releases that have since been archived. If you already have a saved grid for a given Release Note, returning to it opens the saved version. A grid keeps its name when you save it again.

### Standalone Bento Grids
If you upload a file (rather than selecting a Release Note), the resulting grid is standalone — it is not linked to any Release. It's named after the file, without the extension: "q4-release-notes.md" becomes "Q4 Release Notes", and words that already have capitals, such as "iOS" or "SSO", keep their case. Standalone grids still appear in the Bento Grids list but are labeled **Uploaded file**.

### Appearance Configuration
When you create a Bento Grid, you choose:

| Setting | Options | Effect |
|---|---|---|
| Aspect ratio | 1:1, 4:3, 16:9 (default) | Controls the grid's proportions — 16:9 works well for slides, 1:1 for social media |
| Output type | Single Image (default), Full Presentation | Single Image produces one slide with the whole grid; Full Presentation adds a slide per section that spotlights it |
| Theme | Dark (default), Light | Controls the colour scheme of the exported grid |
| Tags | On / Off | Whether each cell includes a category tag |
| Icons | On / Off | Whether each cell includes an icon |

### AI Grouping
The AI reads the source content and groups related items into distinct cells. You review this grouping before it is finalized — you are not locked into the AI's interpretation. The grouping step is a starting point, not the final output.

---

## How Bento Grids Relate to the Rest of Lodestone

| Object | Relationship |
|---|---|
| Releases | The most common source for Bento Grids. A Release Note generated from a Release becomes the content input for the grid. |
| Release Notes | Each Bento Grid is either linked to a Release Note or standalone. The Bento Grids list shows every Release Note on an active Release, with or without a grid, plus grids from archived Releases and grids made from uploaded files. On a Release, **Create Bento Grid** opens the Bento Grids page for that Release Note. |
| Exports | Bento Grids export as PNG or PowerPoint, can be sent to Google Slides, or shared as an HTML link. |
| Home | Recently updated Bento Grids appear in the **Executing Plans** section of Home. Clicking one opens that grid. |

---

## Who Can Use Bento Grids

Any workspace member — both Admins and Builders — can create and export Bento Grids. Access requires the same permission as the Releases module, and deleting a grid requires permission to delete in Releases.

---

*Next: How-tos & Workflows — step-by-step guides for creating, configuring, and exporting Bento Grids.*
