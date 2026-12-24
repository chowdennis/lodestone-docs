# ARC — Troubleshooting & FAQs

---

## Common Issues

### "No speakers detected" when uploading a transcript

ARC finds speakers by looking for a name followed by a colon at the start of each turn. Check that your transcript follows this format:

```
Dana Lee: I'm not convinced the numbers hold up.
Sam Patel: Fair — the model assumes 20% adoption in the first quarter.
```

Some meeting tools export timestamps or speaker labels on a separate line. Edit the transcript so each turn starts with `Name:`, then go **Back** and try **Detect Speakers** again.

### **Run Simulation** is greyed out

**Run Simulation** stays greyed out until you've chosen something to simulate (for a Feature, one of its documents) and, under **Who's in the room**, at least one persona or a group. If you have no personas yet, click **Create new persona**.

<img src="https://docs-media.lodestone.pm/arc/arc-09-v1.png" alt="The ARC Simulate tab with nothing selected: Who's in the room offers only Create new persona, and the Run Simulation button is greyed out." width="528" height="432">

### The artifact I want isn't in "Select an artifact"

- **Features** only appear once at least one document (for example, a PRD or Opportunity Canvas) has been generated for them. Generate a document first, then return to ARC.
- **Deleted** Features don't appear.
- If a section shows **None found.**, nothing of that type exists in your organization yet.

### A simulation shows "Partial" or "Failed"

**Partial** means some personas responded and others didn't; the cards for personas that didn't respond show the reason. **Failed** means no persona could respond, usually because of a temporary problem generating responses.

Wait a moment and run the simulation again. If one persona keeps failing, try running it on its own.

### Overlapping Concerns is missing from the results

Overlapping Concerns only appear when ARC finds a theme raised by more than one persona. A single-persona run, or a run where personas raised entirely different concerns, has no overlapping section.

### My calibration results disappeared

Calibration proposals are held on the page until you click **Save Calibration**. If you navigate away first, they're lost, and the transcript isn't kept. Upload the transcript again, run calibration, and save before leaving the **Attributes** tab.

### A persona I mapped wasn't calibrated

If ARC couldn't process a speaker's portion of the transcript, that persona won't show a **Review** badge, and ARC names it in a "Some personas couldn't be calibrated" message. This usually happens when the speaker said very little. Try again, use a transcript where they speak more, or skip that speaker.

### A group won't save

ARC shows the reason above the form. A group needs a name ("Name is required.") and at least one persona ("Select at least one persona.").

### Simulations take a long time

Each persona's response is generated separately, so time grows with the number of personas. Runs with many personas may take a minute or two. Keep the page open to see the results as soon as they're ready; if you leave, the simulation still finishes and appears in **History**.

---

## FAQs

### Does ARC change my document or roadmap?

No. ARC only reads the artifact. Suggested edits are recommendations; apply the ones you agree with in the source module yourself.

### If I edit a persona, do past simulations change?

No. Each simulation keeps the results it produced. Changes to a persona's attributes or profile apply to future runs only. If you rename a persona, past simulations show the new name.

### What happens to past simulations if I delete a persona?

They're unaffected. The persona no longer appears in the Personas list or in future simulations.

### Can I edit a persona created from a template?

Yes. A template is only a starting point. Once created, the persona's name, profile, and attributes are fully editable.

### Can I copy or move a persona or group to another workspace?

Yes, if you're an Admin or Builder in both workspaces. Click **Copy or move** on its row in the **Personas** tab. Builders can move only the personas and groups they created.

### Does Lodestone keep my calibration transcripts?

Only the ones you save. A transcript is stored when you click **Save Calibration** for a persona, and nothing is kept if you click **Discard** or leave the page. Stored transcripts are listed under **Stored transcripts** on the persona's **Attributes** tab, where you can delete them. Deleting a transcript doesn't change the persona, or a copy of it in another workspace.

### Can I edit or delete a group?

Yes. Click **Edit** next to the group on the **Personas** tab to rename it, change its personas, or delete it. Deleting a group keeps its personas and past simulations.

### Can I delete a simulation?

Yes. Open it from **History** and click **Delete** on its results page. It's deleted for everyone in the workspace and can't be restored.

### Who can see my personas and simulations?

Everyone in your organization. Personas, groups, and simulation history are shared across the workspace.

### What's the difference between Admin and Builder in ARC?

There is none. Admins and Builders can both create, edit, and delete personas and groups, run calibration, delete stored transcripts, and run and delete simulations.

### How many past simulations can I see?

The **History** tab shows your organization's 50 most recent simulations.

### Why do I see a "Run an ARC Simulation?" prompt after exporting?

Lodestone offers a simulation after you export an artifact, since that's often when you're about to present it. Click **Maybe later** to dismiss it; it won't appear again for that export.

### Are simulation results exactly what my stakeholders will say?

No. ARC anticipates likely reactions based on the persona you've described. Treat the results as preparation, not prediction. Calibrating personas from real transcripts makes them more representative over time.
