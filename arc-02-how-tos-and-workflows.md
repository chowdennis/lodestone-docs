# ARC — How-tos & Workflows
*Step-by-step guides for building personas, running simulations, and reading the results*

---

## Creating a Persona

1. Navigate to **ARC** from the left-hand navigation.
2. On the **Personas** tab, click **Add Persona**.
3. Under **Start from a template**, choose one of the 12 built-in templates (for example, **CFO** or **Engineering Lead**), or click **Start from scratch →**.
4. Enter a **Name** and a **Profile / Role description**. If you picked a template, both are pre-filled — edit them to match the real person or role you're modeling.
5. Click **Create Persona**.

A persona created from a template starts with that template's attribute scores. A persona created from scratch starts at 4 (the balanced midpoint) on every attribute. To adjust them, see *Tuning Attributes by Hand* in Advanced & Customization. New personas appear at the top of the Personas list.

<video src="https://docs-media.lodestone.pm/arc/arc-03-v1.mp4" poster="https://docs-media.lodestone.pm/arc/arc-03-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="Creating a persona from the VP Customer Success template: the name and profile are replaced and Create Persona is clicked."></video>

---

## Editing or Deleting a Persona

1. On the **Personas** tab, click **Edit** next to the persona.
2. Update the **Name** or **Profile / Role description** and click **Save**.

To delete the persona, click **Delete Persona** on the same page and confirm. Deleting a persona removes it from the Personas list and from future simulations. Past simulations that included it are not affected.

---

## Creating a Persona Group

1. On the **Personas** tab, click **Add Group** in the Groups section.
2. Enter a group name and select the personas to include.
3. Click **Create Group**.

You need at least one persona before you can create a group. If you leave the name empty or tick no personas, ARC says why ("Name is required." or "Select at least one persona.") and doesn't save the group.

---

## Editing or Deleting a Persona Group

1. On the **Personas** tab, click **Edit** next to the group in the Groups section.
2. On the **Edit Group** page, change the name or tick and untick personas, then click **Save Group**.

To delete the group, click **Delete group** on the same page and confirm. The group's personas and past simulations are kept; past simulations record the personas that took part, not the group.

---

## Copying or Moving Personas and Groups

To copy a persona or group to another workspace, or move it there, click **Copy or move** on its row in the **Personas** tab. You need the Admin or Builder role in both workspaces. Builders can move only the personas and groups they created; any can be copied.

---

## Running a Simulation

1. Open the **Simulate** tab.
2. **Select an artifact.** Expand a section — **Features**, **Roadmaps**, **Releases**, **Bento Grids**, or **Strategies** — and choose the item. For a Feature, expand it and select one of its generated documents.
3. **Who's in the room.** Choose either individual **Personas** (select as many as you like) or one of your **Groups**. You can also create a new persona or group from here.
4. Click **Run Simulation**.

Each persona responds independently, so larger simulations take longer — a run with many personas may take a minute or two. A simulation can't be cancelled once it starts; if you leave the page, it still finishes and appears in **History**. When it finishes, the results page opens automatically.

<video src="https://docs-media.lodestone.pm/arc/arc-04-v1.mp4" poster="https://docs-media.lodestone.pm/arc/arc-04-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="On the Simulate tab, Fernhill Product Roadmap and the Fernhill leadership group are selected and Run Simulation is clicked while ARC gathers the reactions."></video>

---

## Reading the Results

The results page shows the artifact name and type, and a status badge:

| Status | Meaning |
|---|---|
| **Complete** | Every persona responded |
| **Partial** | At least one persona responded and at least one did not |
| **Failed** | No persona could respond |

Below that, each persona has its own card listing their reactions. Each reaction has a **Concern** — what they would push back on — and a **Suggested edit** that would address it. If a persona couldn't respond, its card shows the reason instead.

![Simulation results for Fernhill Product Roadmap marked Complete, with Elena, VP Customer Success's first concerns and suggested edits.](https://docs-media.lodestone.pm/arc/arc-05-v1.png)

When ARC finds themes raised by more than one persona, an **Overlapping Concerns** section follows. Each theme has a short description and lists the personas who raised it. These are the issues most likely to come up regardless of who attends the review — address them first.

![The Overlapping Concerns section listing four themes, such as unclear roadmap status and timing, with the personas who raised each one.](https://docs-media.lodestone.pm/arc/arc-05b-v1.png)

To run another simulation, click **New Simulation**.

### Acting on results

- Work through the overlapping concerns first, then persona-specific ones.
- Apply the suggested edits you agree with directly in the source artifact — ARC never changes it for you.
- For concerns you won't address in the artifact, prepare an answer before the meeting.
- Re-run the simulation after editing to see whether the concerns have been resolved.

---

## Revisiting Past Simulations

Open the **History** tab to see your organization's most recent simulations (up to 50), with the artifact, type, status, and date of each. Click a run to reopen its full results.

To delete a simulation, open it and click **Delete** at the top of the results page, then confirm. The simulation and its results are deleted for everyone, and you return to **History**. This can't be undone.

<img src="https://docs-media.lodestone.pm/arc/arc-06b-v1.png" alt="The ARC History tab before any simulation, saying no simulations have been run yet." width="555" height="116">

![The ARC History tab listing the Fernhill Product Roadmap simulation with 3 personas and a Complete status.](https://docs-media.lodestone.pm/arc/arc-06-v1.png)

---

## Running ARC After an Export

When you export an artifact — for example, a Feature document, a roadmap or strategy presentation, a release, or a bento grid — Lodestone may show a **Run an ARC Simulation?** prompt once the export finishes.

- Click **Run Simulation** to open ARC with that artifact already selected (for a Feature, also choose which document to simulate). Choose your personas or group and run.
- Click **Maybe later** to close the prompt. Your export is unaffected.

The prompt appears at most once per export. For roadmap and strategy presentations, it appears after you close the **Your deck is ready** screen. The export menu stays open while a presentation is being made, so the prompt still appears if you switch to another app or your browser asks about the download.

---

*Next: Advanced & Customization — tuning attributes, calibrating personas from real transcripts, and writing better persona profiles.*
