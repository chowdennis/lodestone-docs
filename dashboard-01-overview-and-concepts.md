# Home — Overview & Concepts
*What the Dashboard shows, how it's organized, and why it's designed this way*

---

## What Is Home?

Home (also called the Dashboard) is the first thing you see when you log into Lodestone, and it's the **Home** item at the top of the left-hand navigation. It gives you a live view of what is happening across your workspace — organized not by module, but by the stage of product work each item represents.

It is called the **Command Deck**: a five-column view of the full product lifecycle, from raw ideas to shipped releases. Each column represents a distinct phase of the PM's job, and every recent object in your workspace lands in one of those columns.

![The Command Deck's five columns, Collecting Data, Processing Data, Making Plans, Aligning Plans and Executing Plans, each with its most recent Fernhill item.](https://docs-media.lodestone.pm/dashboard/dashboard-01-v1.png)

---

## The Five Columns

| Column | What it shows |
|---|---|
| **Collecting Data** | New Extracts and Competitive Intelligence reports — signals recently surfaced from transcripts and competitor tracking |
| **Processing Data** | Documents recently generated or updated for backlog items — PRDs, User Stories, UAT plans, Opportunity Canvases, and other written artifacts |
| **Making Plans** | Roadmaps, Strategies, and Feature Auctions recently created or updated |
| **Aligning Plans** | Recent exports of Roadmaps, Strategies, Releases, Competitive Intelligence reports and Financial Forecasts, plus recent ARC runs |
| **Executing Plans** | Backlog items with active status (In Progress or Completed), Releases, Release Notes, and Bento Grids |

The columns reflect a mental model: data comes in, gets processed, turns into plans, those plans get shared, and then execution happens. The Dashboard makes that flow visible at a glance.

---

## What Each Item Shows

Each item in the Dashboard shows:

- **Title** — the name of the object
- **Key** — for backlog items, their unique key (e.g. FEAT-007); for Documents, the Document's ID (e.g. PRD-001)
- **Detail line** — a brief description (source, count, status, or metadata depending on type); a Strategy shows its number of intervals, for example "12 intervals"
- **Type badge** — a color-coded label showing what kind of object it is (ROADMAP, PRD, FEATURE, RELEASE BOARD, etc.), readable in both light and dark mode
- **Time since update** — how long ago the item was last changed ("5m ago", "2h ago", "yesterday")

<img src="https://docs-media.lodestone.pm/dashboard/dashboard-02-v1.png" alt="A Command Deck item: NetSuite two-way sync, Status: In Progress, the key FEAT-014, a FEATURE badge and the date Nov 21." width="325" height="105">

For items in the **Aligning Plans** column, additional context appears:
- The export format used (for example PPTX)
- Who it was shared with, when applicable
- A **"Newer version available"** warning if the source artifact has been updated since it was exported — a prompt to reshare a fresh version

---

## New Item Highlighting

Items you haven't seen before are highlighted. The Dashboard remembers when you last opened it, separately for each person, and marks items that are new since then (on your first visit, anything from the last 24 hours) with:

- A cyan left-side accent line on the row
- A cyan count badge on the column header showing how many new items are in that column
- A total new-item count shown in the Command Deck header, when there are new items

Extracts and Documents count as new when they're created; other items also count when they're updated.

This makes it easy to orient yourself after returning to Lodestone: you know exactly what changed since you were last here.

---

## Column Reordering

The five columns can be dragged into any order. If you spend more time in Executing Plans than Collecting Data, drag the columns to match your workflow. The new order lasts until you reload the page or leave Home, then returns to the default.

---

## Who Can See the Dashboard

Every workspace member sees the same items on the Dashboard. The objects shown are filtered to your organization — every member sees activity across the full workspace, not just their own objects. The new-item highlighting is personal: it depends on when you last opened Home.

---

*Next: How-tos & Workflows — navigating the Dashboard and reading it effectively.*
