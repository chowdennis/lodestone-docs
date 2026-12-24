# Comms — Overview & Concepts
*What stakeholder communication looks like with a system behind it*

---

## What Is a Comms Package?

Comms is in the left-hand navigation as **Comms** and opens the **Comms Package Center**, where you build and manage Comms Packages.

A Comms Package is a curated collection of Lodestone artifacts — roadmaps, releases, strategies, bento grids, and the documents generated on Backlog items — assembled into a single stakeholder communication and delivered by email. You choose what to include, who receives it, and how often it goes out. Lodestone handles the rest.

Each send delivers a clean, formatted email with named links to each included artifact. The artifacts are sent as **frozen snapshots** — recipients see exactly what you shared at the moment of delivery, not the live artifact as it appears after subsequent edits. The record of what was communicated stays intact.

![The Comms Package Center with its New package button and the Our approach to comms panel open.](https://docs-media.lodestone.pm/comms/comms-00-v1.png)

---

## Why It Exists

Most product updates leave the team in an informal, inconsistent pattern: a Slack message with a link, a forwarded export, or nothing at all. The artifacts exist. The communication around them doesn't. When updates do go out, the effort is non-repeatable — someone remembers to do it, assembles it ad hoc, and sends it in whatever form felt right that week.

Comms Packages turn stakeholder communication into a structured, repeatable workflow. You build a package once: select the artifacts, define the audience, set a cadence. From that point, the update goes out on schedule without requiring anyone to reconstruct it each time. The result is more consistent communication, less coordination overhead, and a permanent record of what was actually sent and when.

---

## Key Concepts

### Artifacts

An artifact is anything you include in a package. The following artifact types are supported:

| Type | Source module |
|---|---|
| Roadmap | Roadmaps module |
| Release | Releases module |
| Strategy | Strategy module |
| Bento Grid | Bento Grids module |
| Document (PRD, Opportunity Canvas, User Stories, test plans, user guides, announcement copy) | Documents, generated from a Backlog item. Business cases can't be included yet. |

You can include multiple artifacts of different types in a single package. They are delivered in the order you arrange them.

### Snapshots

When a package is sent, each included artifact is captured as a snapshot — a frozen copy of the artifact at that moment. Recipients receive a link to the snapshot, not a live link to the artifact itself. This means:

- Subsequent edits to the roadmap, release, or strategy do not change what recipients received
- Each send creates a new set of snapshots reflecting the current state at that send time
- Snapshot links don't expire, and anyone with the link can open them without signing in

This behavior is intentional: it preserves the integrity of what was communicated.

### Recipients

Recipients are the email addresses that receive each package send. You can enter individual addresses manually. Any package can save its recipient list as a **Recipient Group** — a named, reusable list you can apply to future packages without re-entering addresses.

### Cadence

Cadence controls when and how often a package is sent:

| Cadence | Behavior |
|---|---|
| Once | Sends once, either straight away or at the date and time you set. |
| Weekly | Sends automatically on the same day of the week, every week. |
| Biweekly | Sends automatically every two weeks. |
| Monthly | Sends automatically once per month. |

Leave the date blank to send straight away, or set a date and time to schedule it. A blank first date on a recurring package means the first email goes out straight away. Dates and times you type are read in your own time zone, and the package list shows send times in your time zone.

### Package Status

Each package has a status reflecting its current state:

| Status | Meaning |
|---|---|
| Scheduled | A one-time package waiting for its send time. |
| Active | Recurring package is running and will continue sending on its cadence. |
| Paused | Sending is on hold. You paused it, or Lodestone did (for example, an included artifact was archived, or an immediate send couldn't reach any recipient); the reason shows under the package name, such as "Send failed: …". The package can be resumed or cancelled. |
| Sent | One-time package has been delivered. No further sends will occur. |
| Cancelled | Package has been cancelled and will not send again. |
| Draft | Rare. Shown only if an immediate send was interrupted before it finished, so some recipients may already have the email. Cancel it and create the package again if you need to. |

A **Missed** badge means a scheduled send was long overdue (for example, after an outage). Lodestone holds it rather than sending late: choose **Send now** or **Skip**. Both ask you to confirm first. Skipping a missed send on a one-time package cancels the package; a recurring package carries on from its next scheduled send.

If the email can't be sent to one recipient, Lodestone still sends it to everyone else on the list. A send counts as failed only if nobody could be reached.

![The Packages and schedules table with a paused weekly package and a sent one-time package.](https://docs-media.lodestone.pm/comms/comms-01-v1.png)

---

## How Comms Packages Relate to the Rest of Lodestone

Comms Packages are a delivery layer, not a creation tool. All content comes from other modules:

| Module | Role in Comms |
|---|---|
| Roadmaps | Roadmaps can be included as artifacts in a package |
| Releases | Releases can be included as artifacts |
| Strategy | Strategies can be included as artifacts |
| Bento Grids | Bento Grids can be included as visual artifacts |
| Documents | PRDs, Opportunity Canvases, and other documents can be included |

Artifacts must already exist before they can be added to a package. Comms Packages do not create or modify the underlying artifacts.

---

## Who Can Use Comms Packages

All workspace members (Admin and Builder roles) can view and create Comms Packages. Admins can include any artifact; Builders can include all releases plus the artifacts they created.

| Action | Who can do it |
|---|---|
| **Pause** | Any member, on any package |
| **Resume**, **Send now**, **Skip**, **Cancel** | The person who created the package, or an Admin |
| Delete a recipient group | Any member |

On someone else's package, a Builder sees those buttons disabled, with a note such as "Only Pat (who created it) or an Admin can do this." If a person's Lodestone account is deleted, their packages and recipient groups pass to an Admin in the workspace instead of being deleted.

---

*Next: How-tos & Workflows — creating a package, scheduling a send, managing recipient groups, and viewing package history.*
