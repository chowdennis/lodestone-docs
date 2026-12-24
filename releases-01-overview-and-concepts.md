# Releases — Overview & Concepts
*What they are, why they matter, and how they fit into Lodestone*

---

## What Is a Release?

A Release in Lodestone is a Kanban-style board populated with Features, used to communicate progress across the product development lifecycle. It answers the question stakeholders ask most often:

> "How are things going — and when will it be done?"

Releases are communication artifacts, not delivery systems. They don't manage sprints, assign tickets, or replace tools like JIRA. They sit on top of execution and translate delivery status into a clear, shareable picture of progress.

---

## Releases in the Planning Stack

Lodestone's three core planning modules each answer a different question:

| Module | Answers |
|---|---|
| Roadmaps | WHAT are we building, and WHY? |
| **Releases** | **WHEN is it happening, and how is progress tracking?** |
| Strategy | Where are we investing over the long term? |

Roadmaps define intent. Releases track execution against that intent over time.

---

## Key Concepts

### The Kanban Board
A Release is displayed as a Kanban board with columns representing status stages. Features appear as cards and move between columns as their status changes. The same status stages used across the platform (configured in Settings) apply here — Not Started, In Progress, Completed by default.

![The Fernhill 5.2 release board with Not Started, In Progress and Completed columns; Receipt OCR auto-fill, Multi-level approval chains and Project and client cost allocation are all in Completed.](https://docs-media.lodestone.pm/releases/releases-01-v1.png)

### Status as a Single Source of Truth
Moving a Feature card in a Release updates that Feature's status everywhere — the backlog, other Releases, and any other view. There is no separate Release-specific status. This means your Release board always reflects reality, and a status update in JIRA (via the integration) flows through to your Release automatically.

### Actual vs Forecast Mode
Every Release has two modes:

- **Actual** — the real current state of Features based on their true status
- **Forecast** — a hypothetical projection where you can move Features forward to represent anticipated progress

Forecast mode lets you communicate expected timelines and upcoming milestones without altering real data. Forecast moves aren't saved: they last only while you stay in Forecast on that page. Switching back to Actual, or reloading the page, returns every card to its real column.

<img src="https://docs-media.lodestone.pm/releases/releases-02-v1.png" alt="The release board's switch between Actual and Forecast, set to Actual." width="186" height="44">

### Release Notes
Each Release includes a built-in Release Notes generator. Select the Features you want to include, set the note's audience (Internal or External), and Lodestone generates a tailored set of notes. Release Notes can be copied directly for use elsewhere. A single Release can hold multiple release notes, for example one internal and one external. Each note keeps its own audience, and regenerating a note overwrites only that note.

![An AI-written release note for an External audience, with highlights such as pre-filling expense details from a receipt photo, and the Generate Draft, Copy and Create Bento Grid buttons below it.](https://docs-media.lodestone.pm/releases/releases-03-v1.png)

---

## How Releases Relate to the Rest of Lodestone

| Object | Relationship |
|---|---|
| Features | Features populate the Release board. A Feature can belong to multiple Releases. Removing a Feature from a Release doesn't affect the Feature itself. |
| Roadmaps | Releases can be created directly from a Roadmap, automatically pulling in all its Features. Roadmaps define intent; Releases track execution. |
| Settings | Status stages are configured globally in Settings and shared across all Releases. |
| Integrations | JIRA status changes sync into Lodestone and update Feature status on Release boards automatically. |
| Bento Grids | Release Notes from a Release can be used as the source for a Bento Grid — a visual, at-a-glance summary designed for stakeholder sharing. |

---

## Who Can Create Releases

Any workspace member can create a Release — it is not restricted to admins. A workspace can have multiple Releases running simultaneously, with no limit.

![The Release Boards list with the New Release button and the Fernhill 5.2 release.](https://docs-media.lodestone.pm/releases/releases-04-v1.png)

---

## Archiving Releases

Releases can be archived when they're no longer active. Archiving has no effect on the Features within it — they remain in the backlog and any other Releases they belong to. Archived Releases are removed from the active list but preserved for reference, and you can unarchive them at any time.

---

*Next: How-tos & Workflows — step-by-step guides for creating, managing, and exporting Releases.*
