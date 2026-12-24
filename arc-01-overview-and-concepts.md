# ARC — Overview & Concepts
*Rehearse the stakeholder review before you walk into the room*

---

## What Is ARC?

ARC (Anticipated Reactions Coach) simulates how the key people in your organization are likely to react to something you've built — a feature document, a roadmap, a release, a bento grid, or a strategy — before you present it.

You describe each stakeholder as a **persona**. When you run a simulation, every persona reads the artifact and responds in character with the concerns they would most likely raise, each paired with a suggested edit. Where several personas raise the same issue, ARC groups it as an **overlapping concern** so you can see what is likely to come up no matter who is in the room.

ARC is in the left-hand navigation as **ARC**.

---

## Why It Exists

Most stakeholder reviews surface the same objections — the CFO asks about cost, the CTO asks about risk, Sales asks when they can sell it. Those objections usually arrive after you've already committed to a direction, in the meeting where you hoped to get a decision.

ARC moves that feedback earlier. A simulation takes a minute or two and gives you a list of likely objections and concrete edits, so you can tighten the artifact, prepare answers, or bring the right data before the real conversation happens.

---

## Key Concepts

### Personas

A persona is a model of one stakeholder or stakeholder type. Each persona has:

- **Name** — for example, "CFO" or "Head of Platform Engineering"
- **Profile / Role description** — a free-text description of who they are and what they care about, for example "Skeptical financial operator focused on ROI and cost containment"
- **Eight attributes** that shape how they read and respond (see below)

Each persona also gets an ID (for example, `PERS-004`) that appears next to its name throughout ARC.

### Persona Attributes

Every persona is scored from 1 to 7 on eight attributes, grouped into three clusters:

| Cluster | Attribute | 1 means… | 7 means… |
|---|---|---|---|
| Information Processing | Skepticism | Takes claims at face value | Assumes claims are unproven until verified |
| Information Processing | Trust Baseline | Starts from a position of doubt | Starts from full trust |
| Information Processing | Detail Orientation | Engages only with the top-line summary | Scrutinizes granular details exhaustively |
| Evaluation Lens | Risk Aversion | Comfortable with high uncertainty | Will block over unresolved downside exposure |
| Evaluation Lens | Openness to Change | Defends the current approach | Actively seeks and champions new approaches |
| Evaluation Lens | Time Horizon | Focused entirely on the immediate problem | Evaluates almost exclusively through a long-term lens |
| Delivery Style | Assertiveness | Raises concerns tentatively | Will not let a concern go unaddressed |
| Delivery Style | Directness | Softens language considerably | Blunt and unfiltered |

A score of 4 is the balanced midpoint for every attribute. The Information Processing and Evaluation Lens attributes shape *what* a persona objects to; the Delivery Style attributes shape *how* they say it.

![The Attributes tab for Priya, CFO, showing the Information Processing sliders: Skepticism 7, Trust Baseline 2 and Detail Orientation 6.](https://docs-media.lodestone.pm/arc/arc-02-v1.png)

### Persona Templates

ARC includes 12 built-in templates you can start a persona from: CEO, CFO, COO, CTO, General Counsel, VP Sales, VP Marketing, VP Customer Success, Engineering Lead, Sales Manager, Marketing Manager, and CS Manager. Each template comes with a role description and attribute scores you can adjust afterwards.

<img src="https://docs-media.lodestone.pm/arc/arc-00-v1.png" alt="ARC's Personas tab before any personas exist, with Upload Transcript and Add Persona buttons and a note about the 12 built-in templates." width="555" height="190">

### Persona Groups

A group is a named set of personas you often simulate together — for example, "Exec team" or "Go-to-market leads". Selecting a group in a simulation runs every persona in it. You can rename a group, change its personas or delete it at any time.

### Simulations

A simulation (also called a run) is one artifact reviewed by one or more personas. For each persona, ARC returns a list of reactions. Each reaction has two parts:

- **Concern** — what the persona would push back on
- **Suggested edit** — a change to the artifact that would address it

When several personas raise the same theme, ARC also lists it under **Overlapping Concerns**, with the personas who raised it.

### Calibration

Calibration tunes a persona's attributes from a real meeting transcript. ARC reads what that person actually said, identifies behavioral signals, and proposes attribute changes with a justification for each. You decide which changes to accept. Lodestone keeps a copy of the transcript only when you save a calibration, and you can delete stored transcripts from the persona's **Attributes** tab. See *Advanced & Customization* for the full workflow.

---

## The ARC Tabs

| Tab | What you do there |
|---|---|
| **Personas** | Add, edit, and delete personas; create, edit, and delete groups; upload transcripts for calibration |
| **Attributes** | Adjust a persona's eight attribute sliders, review calibration proposals, and delete stored transcripts |
| **Simulate** | Pick an artifact and the personas or group to run against it |
| **History** | Reopen past simulations |

![The ARC Personas tab listing Elena, VP Customer Success, Marcus, VP Sales and Priya, CFO, and a Fernhill leadership group of 3 personas.](https://docs-media.lodestone.pm/arc/arc-01-v1.png)

---

## What You Can Simulate

| Artifact | What ARC reads |
|---|---|
| Feature | The Feature and its generated documents: Opportunity Canvas, Product Requirements Document, User Stories, User Acceptance Tests, User Guide Documentation, and Blog, Email, Twitter, Instagram, and LinkedIn announcements |
| Roadmap | The roadmap and its items |
| Release | The release and its items |
| Bento Grid | The grid's content |
| Strategy | The strategy and its items |

A Feature only appears in ARC once at least one document has been generated for it. ARC reads the artifact as it is; running a simulation never changes it. Item and release statuses are read as words, such as "Not started", so results quote them the way you see them in Lodestone.

---

## How ARC Relates to the Rest of Lodestone

| Module | Role in ARC |
|---|---|
| Documents | Generated Feature documents are the most common simulation target |
| Roadmaps, Releases, Strategy, Bento Grids | Each can be simulated directly |
| Exports | After you export an artifact, Lodestone offers to run an ARC simulation on it |

---

## Who Can Use ARC

All workspace members (Admin and Builder roles) can create, edit and delete personas and groups, run calibration, delete stored transcripts, and run and delete simulations. There are no role restrictions in this module. Personas, groups, and simulation history are shared across the organization.

---

*Next: How-tos & Workflows — creating personas and groups, running a simulation, reading results, and revisiting past runs.*
