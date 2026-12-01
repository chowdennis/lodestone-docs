# Extracts — How-tos & Workflows
*Step-by-step guides for the most common Extracts workflows*

---

## Uploading a Transcript Manually

The simplest way to get a transcript into Lodestone is to upload it directly.

1. Select **Discovery** in the left-hand navigation. The **Extracts** room opens.
2. Select the **All Extracts** tab.
3. Select the **Upload Transcript(s)** box and choose one or more transcript files, or drag them onto the box.
4. Analysis starts straight away. Lodestone's AI analyzes the transcript and generates Extracts.

![The Upload Transcript(s) box: drag and drop files here, or click to browse. Supported formats: .txt, .json, .pdf, .csv, .docx.](https://docs-media.lodestone.pm/extracts/extracts-15-v1.png)

Very long transcripts are shortened before analysis, so only their first part is analyzed. Split very long transcripts into smaller files.

A processing indicator shows while analysis runs, and a message such as **Analysis complete!** appears when it finishes. Processing time varies depending on the length of the transcript. Keep this browser tab open until then: the analysis runs from the open page.

> **Tip:** Long transcripts can take a few minutes. Keep the tab open while they're analyzed.

---

## Importing a Transcript via Fireflies or Gong

If your team uses Fireflies or Gong, you can import transcripts directly into the Extracts module without manual upload.

### Importing from Fireflies

1. Ensure the Fireflies integration is connected in Settings > Integrations.
2. Open **Discovery > Extracts** and select the **All Extracts** tab.
3. Under **Import from Connected Services**, select **Fireflies**. Only connected tools appear here.
4. Find the meeting. You can search and filter by date. Any meeting in your Fireflies instance is accessible.
5. Select **Import →** on the meeting, or tick several and select **Import N Selected**. Lodestone pulls the transcript and begins analysis.

### Importing from Gong

1. Ensure the Gong integration is connected in Settings > Integrations. During initial setup, you'll be prompted to select which Gong accounts to pull transcripts from — typically your front-line customer-facing colleagues such as AEs, CSMs, and SDRs.
2. Open **Discovery > Extracts** and select the **All Extracts** tab.
3. Under **Import from Connected Services**, select **Gong**. Only connected tools appear here.
4. Find the call. You can search and filter by date.
5. Select **Import →** on the call, or tick several and select **Import N Selected**. Lodestone pulls the transcript and begins analysis.

> **Tip:** When setting up the Gong integration, be deliberate about which accounts you select. Including too many accounts can surface a large volume of transcripts; focusing on your highest-signal roles (e.g. AEs running discovery calls) gives you more actionable Extracts.

See the Integrations module guide for full setup instructions for both integrations.

---

## Navigating the Extracts Room

The Extracts room has three tabs:

| Tab | What it shows |
|---|---|
| **Trends** | AI-generated clusters of related Extracts. This tab opens by default. |
| **Search** | A dedicated search across all your Extracts. |
| **All Extracts** | The full Extract list, where you upload or import transcripts and review individual Extracts. |

A summary bar below the tabs shows your total Extracts, how many arrived this week (when there are any), the number of trends, how many goals are linked to trends (when your organization has goals), and a breakdown by source.

![The top of the Extracts room: the Trends, Search and All Extracts tabs, and a summary bar showing 3 extracts, 0 trends, 0 goals linked and Manual 3.](https://docs-media.lodestone.pm/extracts/extracts-05-v1.png)

---

## Filtering and Searching Extracts

The Extracts room has a **Keyword Filter** and search to help you focus on what matters.

### Keyword Filter
The **Keyword Filter** sits on the **All Extracts** tab. Add the topics you care about most, like "pricing", "enterprise", or "onboarding", before you upload or import a transcript. When keywords are set, the AI only extracts features that mention those terms. Keywords apply to all future extractions and are saved in your browser, so they persist across sessions on the same device.

The Keyword Filter shapes what the AI extracts. It does not filter Extracts that already exist.

To add a keyword: type it into the **Add keyword** field and press Enter or type a comma.
To remove a keyword: click the × on any keyword chip.

### Search
Search matches Feature names, descriptions, quote text, and speaker names as you type.

- On the **Search** tab, type into **Search feature names, descriptions, and quotes…** to search all your Extracts. Each result shows its quotes with their source badges, and **Add to Backlog** and **Delete** buttons.
- On the **All Extracts** tab, the **Search extracted features…** bar narrows the list in place, so you can act on a smaller batch without scrolling.

<video src="https://docs-media.lodestone.pm/extracts/extracts-06-v1.mp4" poster="https://docs-media.lodestone.pm/extracts/extracts-06-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="Typing receipt into the Search tab narrows the results to two extracts, each with its quotes, source badges, and Add to Backlog and Delete buttons."></video>

---

## Working with Trends

Trends group related Extracts into themes so you can see which problems come up across many conversations.

1. Open **Discovery > Extracts**. The **Trends** tab opens.
2. Select **Generate Trends**. You need at least three Extracts that are not yet in a trend. If you have fewer, the tab shows **Not enough data yet** with a link to **All Extracts**.
3. Expand a trend to see its Extracts and their quotes.
4. Select **+ Backlog** on any Extract inside a trend to add it to the Backlog. The trend name is added to the new Feature as a tag.

Extracts that do not belong to any trend appear in the **Ungrouped** panel, labeled "Not yet assigned to a trend." Select **Regenerate Trends** to cluster new Extracts and rebuild your trends.

### Insights Digest
Once trends exist, select **Insights** to generate an **Insights Digest**: an AI-written summary of your trends, how much evidence supports each one, and which goals they link to. Select **Dismiss** to close the digest.

---

## Aligning Trends to Goals

When your organization has goals in Goals & Objectives, you can link each trend to the goals it supports.

- **Manually:** Expand a trend. Under **Goals**, select a goal to link it. Linked goals show a checkmark. Select it again to unlink it.
- **With AI:** Select **Infer Goal Alignment** at the top of the Trends tab. The AI matches each trend to relevant strategic goals. Review the matches and adjust any that are wrong.

The summary bar shows how many goals are linked to your trends.

---

## Reviewing Extracts

Once a transcript has been analyzed, the generated Extracts appear in your review queue. Each Extract shows a suggested Feature Name, Description, and any associated quotes pulled from the conversation. A **source badge** indicates where the Extract came from (for example Gong, Fireflies, Manual, or Intel Report).

Each quote shows the name of the person who said it. To remove a quote from an Extract, select the **Remove quote** (trash) icon beside it. Removal is immediate and permanent.

For each Extract, you have two options:

### Add to Backlog
Promotes the Extract to a Backlog object. Clicking this option opens a confirmation dialog where you review each Extract before it is added.

**AI type suggestion:** If your organization has configured object types in Settings > Taxonomy, Lodestone's AI automatically suggests which type each Extract should become (e.g. Feature, Bug, Epic). The suggestion appears as "✦ AI suggests: [type name]" next to each Extract in the dialog. The suggested type is pre-selected in the type dropdown — you can accept it or choose a different type before confirming.

**AI goal match:** If the Extract's content semantically matches an existing Goal in your Goals & Objectives list, the dialog shows "✦ AI matched parent goal: [Goal name]" and pre-populates the goal selector. You can accept the match, choose a different goal, or leave it blank.

Both suggestions are optional and fully overridable. If no object types are configured, the type selection step does not appear.

The Extract is removed from the queue once added. The new Backlog object carries the Extract's name and description.

### Delete
Permanently deletes the Extract. There is no confirmation and no undo — once deleted, the Extract cannot be recovered. If an idea turns out to be important later, you'll need to create it manually as a Backlog item.

> **Tip:** It's fine to work through Extracts in batches rather than reviewing them immediately after each upload. Strong PMs often look for patterns across a set of Extracts from multiple sessions before deciding what to act on.

---

## Merging Duplicates

The Extracts module automatically detects when two or more Extracts have similar names. When it finds some, a yellow banner above the list on the **All Extracts** tab says how many groups it found.

To resolve duplicates:

1. Select **Review & Merge** on the banner.
2. Review the group of similar Extracts.
3. Select **Keep this** on the Extract whose name and description you want to keep. The others are merged into it, and their quotes move to it.
4. Select **Merge**. When there are more groups, select **Merge & Next** to continue to the next group, or **Merge This Group** to merge it and close the dialog.

Merging is irreversible — the other Extracts in the group are removed after merging. Review each group carefully before confirming.

---

## Merging an Extract into an Existing Backlog Feature

Sometimes an Extract describes a Feature that's already in your backlog. Instead of creating a duplicate, you can merge the Extract into that Feature.

When an Extract's name is similar to an existing backlog Feature's, a purple banner appears above the list on the **All Extracts** tab, for example "1 extracted feature matches existing backlog features."

1. Select **Review & Merge into Backlog** on the banner.
2. Compare the Extract with the matching backlog Feature.
3. Choose which name and description to keep: select **Use this name & description** under **Extract** or under **Backlog Feature**. The backlog Feature's is kept unless you choose otherwise.
4. Select **Merge into Backlog**, or **Skip** to leave this pair as it is. If several Extracts match, the dialog steps through each one.

The Extract's quotes are added to the backlog Feature's quote library (quotes it already has aren't added twice), and the Extract is removed. Merging can't be undone.

This is useful when a customer conversation reinforces evidence for something already on your roadmap rather than surfacing a net new idea.

![A purple banner in All Extracts: 1 extracted feature matches existing backlog features, with a Review & Merge into Backlog button.](https://docs-media.lodestone.pm/extracts/extracts-10-v1.png)

---

## Editing an Extract Before Promoting It

Extracts are not editable before promotion. The Feature Name and Description are generated by AI and carry over as-is when you add an Extract to the backlog. The **Add to Backlog** dialog doesn't change them either. To refine them, add the Extract to the backlog first, then edit the Feature on its Feature Detail page.

---

## Reviewing Extracts in Bulk

Bulk actions are available when reviewing Extracts. On the **All Extracts** tab, tick several Extracts (or use **Select All**), then select **Add Selected to Backlog** or **Delete Selected**. This is useful when reviewing a large batch of Extracts from a long transcript and want to quickly clear obvious noise or promote a cluster of related ideas.

---

## Finding the Right Transcripts to Upload

Extracts are most valuable when the source material is rich with customer signal. The best transcripts to run through the Extracts module are:

- **Customer interviews** — direct feedback on problems, needs, and priorities
- **Sales calls** — prospect objections, feature requests, competitive mentions
- **Support reviews** — recurring issues, frustrations, and workarounds
- **Stakeholder meetings** — internal priorities, strategic input, and alignment discussions

Internal planning meetings with no customer signal will produce fewer useful Extracts and more noise.

---

*Next: Advanced Features & Customization — working with integrations, managing transcript sources, and getting the most from the AI.*
