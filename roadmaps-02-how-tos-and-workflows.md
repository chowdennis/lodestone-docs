# Roadmaps — How-tos & Workflows
*Step-by-step guides for the most common Roadmap workflows*

---

## Creating a Roadmap

1. Navigate to the Roadmaps module from the left-hand navigation.
2. Create a new Roadmap and give it a name. Names can be changed at any time.
3. Begin adding items using the bulleted list entry field.

As you add items, they immediately appear in the sunburst visualization on the right. There's no separate "preview" step — the sunburst is live.

---

## Adding Items to a Roadmap

The item entry field works in two ways:

- **Type a new item** — creates a new entry and simultaneously adds it to your Feature backlog
- **Select an existing Feature** — the entry field doubles as a dropdown showing Features from your backlog; selecting one links it to the Roadmap without creating a duplicate

### Choosing the type of new items

If your workspace has more than one item type, a **New items are** picker appears under the entry field. It starts on your workspace's default type. Pick a different type before you type a new item, and the item is created as that type in the backlog, with that type's key prefix.

> **Tip:** You don't need to set up your backlog before building a Roadmap. You can type new items directly into the Roadmap and they'll be added to your backlog automatically.

---

## Deleting an Item from a Roadmap

1. Click the item's delete button in the list.
2. Click **Confirm** to delete it, or **Cancel** to keep it.

Deleting an item also removes everything nested beneath it from the Roadmap. The Features themselves stay in your backlog.

---

## Building Hierarchy with Drag and Drop

Hierarchy is the heart of a Lodestone Roadmap. It's created entirely through drag and drop.

1. Add your items to the list.
2. Drag an item beneath another item to make it a child.
3. Continue nesting to build out your hierarchy — up to five levels, counting top-level items as the first level. Lodestone doesn't accept a drop that would go deeper than that.
4. To reorder items within the same level, drag them up or down relative to their siblings.

The sunburst updates in real time as you nest and reorder, so you can see the structure forming as you work.

> **Note:** Drag-and-drop nesting is not immediately obvious the first time. If your sunburst looks flat (everything in one ring), check whether your items need to be nested beneath a parent item.

An item can't be nested beneath itself or beneath one of its own children or grandchildren. If you try, Lodestone leaves the hierarchy as it was and shows a message explaining why (see Troubleshooting & FAQs).

---

## Understanding Dynamic Object Behavior

When you nest an item beneath another, something important happens:

- The **parent item** disappears from the Feature backlog
- It becomes a **tag** applied to all its children
- All child Features inherit their parent (and grandparent) items as tags

This means your backlog stays focused on actionable Features, while the hierarchy context is preserved through tags. If you want a grouping label (like a Goal or Theme) that doesn't clutter your backlog, simply nest Features beneath it.

---

## Setting Colors

Each item in the Roadmap has a colored bullet. To set or change a color:

1. Click the colored bullet next to an item.
2. Choose a color from the picker.

Colors propagate from parent items to their children automatically. Setting a color on a parent applies it to the whole group in the sunburst.

---

## Activating Contextual Sizing and Coloring

To add Value or Effort context to the outermost ring of the sunburst:

1. Ensure your Features have Value and Effort scores entered in the Feature backlog — these controls are only active when scores exist.
2. Locate the **Size By** dropdown and **Color By Context** toggle above the sunburst.
3. Use **Size By** to resize Feature segments by Value/Impact or Effort.
4. Toggle **Color By Context** to color Feature segments by Value/Impact or Effort, using a customizable scale.

<video src="https://docs-media.lodestone.pm/roadmaps/roadmaps-10-v1.mp4" poster="https://docs-media.lodestone.pm/roadmaps/roadmaps-10-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="Size by Context is changed from Default to Value / Impact and the feature segments resize; then Color by Context is switched on and set to Effort, and the outer ring changes colour."></video>

You can activate both at the same time — for example, sizing by Value and coloring by Effort — to show leverage (large, green = high value, low effort) at a glance.

> **Note:** Contextual sizing and coloring only affect the outermost ring. Parent and grandparent color families remain intact.

---

## Renaming a Roadmap

Roadmap names can be changed at any time. Click the Roadmap name to edit it directly. The new name saves when you pause typing or click away.

---

## Archiving a Roadmap

When a Roadmap is no longer active:

1. Open the Roadmap settings or options menu.
2. Select Archive.

Archiving removes the Roadmap from your active list but preserves it for reference. All Features that were in the Roadmap remain in your backlog — archiving has no effect on them.

---

## Copying or Moving a Roadmap to Another Workspace

If you belong to more than one workspace, you can copy or move a Roadmap into another one.

1. On the Roadmaps list, open the ⋮ menu on the Roadmap's row and choose **Copy or move…**.
2. Under **Action**, choose **Copy** (the original stays here) or **Move** (it leaves this workspace, with its history).
3. Under **To workspace**, choose where it should go.
4. Under **What to include**, choose **Just these items** (links to anything else are removed) or **Everything linked** (child items, and the backlog items on the Roadmap).
5. Click **Copy** or **Move**. Documents, financial models and customer quotes always come along.

You need the Admin or Builder role in both workspaces. Admins can move any item; Builders can move only items they created.

---

## Exporting a Roadmap

Roadmaps can be exported six ways from the **Export** menu:

<img src="https://docs-media.lodestone.pm/roadmaps/roadmaps-12-v1.png" alt="The roadmap's Export menu open, listing PPT, Google Slides, Markdown (.md), Slide, PNG and Export as HTML." width="580" height="420">

### PNG
A static image of the full sunburst. Useful for dropping into emails, documents, or slides you're assembling manually.

### Slide
A single PowerPoint slide with the sunburst on the right, empty Title and Description boxes on the left for you to fill in, and your organization's logo if you've added one. Useful when you want to include the roadmap visualization in an existing presentation.

### PPT
A complete PowerPoint deck that walks through the entire plan. Lodestone generates a slide for every item at every level of the hierarchy, deconstructing the sunburst step by step. Opportunity Canvases for Features in the Roadmap are collected automatically and appended as an appendix.

The deck opens with an **Agenda** slide that lists the real slide numbers for each section, for example "Slides 3–6 and 14". The Appendix column appears only when the Roadmap has opportunities to include. As the sunburst builds ring by ring, each summary slide is named for the ring it adds ("Summary: Level 2", and so on), and the closing **Overall Summary** covers the whole Roadmap.

<video src="https://docs-media.lodestone.pm/roadmaps/roadmaps-13-v1.mp4" poster="https://docs-media.lodestone.pm/roadmaps/roadmaps-13-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="Slides from an exported full presentation: the sunburst builds up ring by ring, then the deck steps into the Field Capture goal, its Receipts theme and the Receipt OCR auto-fill feature."></video>

### Google Slides
The same full presentation as **PPT**, opened in Google Slides instead of downloaded. Lodestone asks you to sign in to Google, saves the presentation to your Google Drive, and opens it in a new tab.

### Markdown (.md)
A text file of the full Roadmap hierarchy, with each level as a heading and each item's description beneath it. Useful for pasting into Notion, Confluence, GitHub, or any other tool that accepts Markdown. The export reflects the current hierarchy exactly as structured in Lodestone.

### Export as HTML (shareable link)
This is the way to share a Roadmap by link. Roadmaps no longer have a **Make Shareable** button, and the live share links it created no longer work.

Generates a responsive, server-rendered HTML snapshot of your Roadmap and returns a shareable link. Unlike the other export formats, this does not download a file — it produces a `/share/...` URL you can copy and send to anyone. The recipient can view the Roadmap in a browser without logging in to Lodestone.

To generate an HTML export, open the **Export** menu and click **Export as HTML**. Once the link is ready, click **Copy last link** to copy it. **Export as HTML** stays available, so you can generate a new snapshot at any time — each generation produces a new URL, and **Copy last link** always copies the most recent one for this Roadmap. Previous links remain valid.

---

## Adding AI-Generated Content to Exports

When you export as **PPT** or **Google Slides**, you can optionally enable AI-generated content:

- **Text Descriptions** — a short text box per slide that states the slide's main point
- **Speaker Notes** — words to say aloud, which hand off from one slide to the next

With either one turned on, the deck tells a story: where things stand, what's in the way, what changes, and where it lands. The text uses only your Roadmap's names, descriptions, opportunities and hierarchy. It doesn't invent figures or add placeholder notes such as "[Missing …]"; when an item has no description, it says less about it.

To export with AI content:

1. Open the **Export** menu and choose **PPT** or **Google Slides**.
2. In the **Export Presentation Settings** dialog, choose an **Audience**. Each one changes the framing:
   - **Leadership (internal)** — outcomes and the choices the plan makes
   - **Whole team (internal)** — how the pieces fit together
   - **Customers and partners (external)** — what changes for them, with no internal language
3. Optionally, fill in **What do you want this audience to believe or do?** (up to 200 characters), for example "Approve two more engineers for self-serve in Q2." The deck builds toward it and ends on it. Leave it empty and the deck ends on what the plan delivers. The field appears only when Text Descriptions or Speaker Notes is on, and Lodestone remembers what you typed for this Roadmap in this browser.
4. Tick **Text Descriptions**, **Speaker Notes** and, if you want them, **Dark Slides**.
5. Click **Export**. A large Roadmap can take a minute or two. You can switch to another window while it works; the dialog stays open.

All AI-generated content is fully editable in PowerPoint or Google Slides after export.

If the text descriptions and speaker notes can't be written, the export stops and the dialog says so, rather than downloading a deck without them. Click **Export** to try again, or turn off **Text Descriptions** and **Speaker Notes** to export without them.

### After the download: the story your deck tells

When the export includes AI content, the dialog stays open after the download and shows **Your deck is ready**:

- **The story your deck tells** — the deck's storyline in one sentence, with where things stand, what's in the way, what changes and what you're asking.
- **Make it stronger** — up to five suggestions on what your Roadmap is missing for this story, such as a believe-or-do statement or descriptions for items that have none. Suggestions that name items include links that open those items in the backlog in a new tab.

Click **Edit and export again** to go back to the settings, or **Close** to finish. After you close it (or straight after the download, when the export has no AI content), Lodestone offers **Run an ARC Simulation?** so you can see how your personas would react before you present. Choose **Run Simulation** or **Maybe later**.

<img src="https://docs-media.lodestone.pm/roadmaps/roadmaps-16-v1.png" alt="The Export Presentation Settings dialog, with an Audience menu, Text Descriptions and Speaker Notes ticked, Dark Slides unticked, and Cancel and Export buttons." width="540" height="360">

---

*Next: Advanced Features & Customization — contextual visualization, hierarchy strategy, and presentation tips.*
