# Roadmaps — Troubleshooting & FAQs
*Common issues, edge cases, and answers to frequent questions*

---

## Frequently Asked Questions

### Who can create a Roadmap?

Any workspace member can create a Roadmap — it's not restricted to admins.

### Can I have more than one Roadmap?

Yes. A workspace can have as many Roadmaps as you need. Common uses include separate roadmaps for different time horizons (annual vs quarterly), different audiences, or different product areas.

### Can the same Feature appear in multiple Roadmaps?

Yes. A Feature is a shared object — it can be added to as many Roadmaps as needed. Updates to the Feature (name, description, status) are reflected everywhere it appears.

### Is there a limit to how many levels I can nest in the sunburst?

Yes. A Roadmap supports up to five levels, counting top-level items as the first level — so the sunburst can have up to five rings. If you drop an item onto a parent that is already at the deepest level, nothing happens. In practice, three levels is the most common structure; more than four can make the chart harder to read.

### Can I reorder items within the same hierarchy level?

Yes. Drag items up or down within their level to reorder them. The sunburst updates in real time as you do.

### What happens to my Features if I archive a Roadmap?

Nothing — Features are unaffected by archiving. They remain in your Feature backlog exactly as before. Archiving only removes the Roadmap from your active list; it doesn't touch the Features within it.

### Can I copy or move a Roadmap to another workspace?

Yes, if you're an Admin or Builder in both workspaces. Use **Copy or move…** in the ⋮ menu on the Roadmaps list. Copy leaves the original in place; Move takes it, with its history, to the other workspace. See the How-tos page for the steps.

### Can I rename a Roadmap after creating it?

Yes. Roadmap names can be edited at any time. The new name saves when you pause typing or click away.

### What's the difference between the export options?

- **PNG** — a static image of the sunburst, for embedding in emails or documents
- **Slide** — a single PowerPoint slide with the sunburst and empty Title and Description boxes, for adding to an existing deck
- **PPT** — a complete deck with a slide for every item at every level, plus an Opportunity Canvas appendix
- **Google Slides** — the same deck as **PPT**, saved to your Google Drive and opened in Google Slides
- **Markdown (.md)** — a text export of the full hierarchy, for pasting into Notion, Confluence, GitHub, or any Markdown-friendly tool
- **Export as HTML (shareable link)** — a server-rendered, responsive snapshot published to a `/share/...` URL; no login required to view

### What happened to Make Shareable?

Roadmaps no longer have a **Make Shareable** button. Live share links created with it have stopped working. To share a Roadmap by link, use **Export** > **Export as HTML**; those links are unchanged.

### Does the PPT or Google Slides export include every level of the hierarchy?

Yes. Every item at every level gets its own slide. The presentation walks through the sunburst step by step, deconstructing the plan from the center outward.

### Can I add AI-generated content to my export?

Yes. When you export as **PPT** or **Google Slides**, you can optionally enable AI-generated text descriptions per slide and AI-generated speaker notes tuned for **Leadership (internal)**, **Whole team (internal)** or **Customers and partners (external)**. You can also say what you want the audience to believe or do, and the deck builds toward it. All generated content is fully editable in PowerPoint or Google Slides after export.

### Where does the "Make it stronger" list come from?

After an export with AI content, Lodestone looks at what your Roadmap gave the story to work with and lists up to five gaps, such as items without descriptions or no believe-or-do statement. Links open the items it names. If nothing important is missing, it says so.

### Why aren't the contextual sizing and coloring controls active?

These controls only activate when Features in the Roadmap have Value and Effort scores entered in the Feature backlog. If the controls are greyed out, check that your Features have evaluation scores populated.

<img src="https://docs-media.lodestone.pm/roadmaps/roadmaps-22-v1.png" alt="The Size by Context dropdown, set to Default, and the Color by Context switch, as they appear above the sunburst." width="422" height="50">

---

## Common Issues

### My sunburst looks flat — everything is in one ring

This means your items haven't been nested yet. Every item starts as a top-level entry until you drag it beneath a parent. To create hierarchy:

1. Add your grouping items (Goals, Themes, etc.) first
2. Drag Feature items beneath them
3. The sunburst will add rings as you nest

If drag-and-drop isn't working as expected, try dragging slowly and watching for the indent indicator before releasing.

### I dragged an item to nest it but it moved to the wrong place

Drag-and-drop nesting can take a moment to get used to. A few tips:
- Drag slowly — the target position highlights before you release
- Watch for the indent indicator that shows where the item will land
- If it goes to the wrong level, simply drag it again to reposition
- Items can be reordered and renested as many times as needed

### I see "Couldn't nest this item" or "Couldn't move this item"

Lodestone shows one of these messages when a drag-and-drop would break the Roadmap's hierarchy. Your Roadmap stays exactly as it was before the drop.

| Message | What it means |
|---|---|
| "Parent cannot become a child of itself or any of its children." | You dropped an item onto one of its own children or grandchildren (or into the gap just below one of them). An item can't sit beneath itself. Move the child out first, then nest the items the way you want. |
| "Roadmap items can only be nested under items in the same roadmap." | The item you dropped onto belongs to a different Roadmap. Refresh the page and try again. |
| "This roadmap's hierarchy contains a loop, so items can't be moved until it is repaired." | Some items in this Roadmap were nested beneath their own descendants before Lodestone started blocking this. Contact Lodestone support to have the Roadmap repaired. |

### Nesting or moving an item used to fail with an error

In some workspaces, nesting or moving items near items that had been deleted in the past failed with an error. This is fixed, and you don't need to do anything. If you still see an error, refresh the page and try again, then contact Lodestone support.

### I clicked Cancel when deleting an item

Cancel keeps the item. Only **Confirm** deletes it.

### A parent item disappeared from my Feature backlog

This is expected behavior, not a bug. When an item has something nested beneath it, it becomes a grouping label and is removed from the backlog. It's now a tag on its children. If you want it back in the backlog, unnest all items beneath it.

### The Opportunity Canvas appendix is missing from my PPT export

Opportunity Canvases only appear in the appendix if they've been generated for Features that are in the Roadmap. Check that:
- The Feature is included in the Roadmap
- An Opportunity Canvas has been generated for that Feature on its Feature Detail page

If both are true, try re-running the export.

### The contextual colors aren't showing on parent items — only on the outer ring

This is correct behavior. Contextual coloring only applies to the outermost ring (Features). Parent and grandparent items retain their hierarchy color families. This is intentional — mixing contextual colors into the hierarchy would make the chart harder to read.

### My AI-generated speaker notes don't match the audience I selected

Double-check the audience setting in the export options before generating. If the notes were generated with the wrong audience, click **Edit and export again** (or export again) with the correct setting selected. All content is editable in PowerPoint, so you can also adjust the tone manually after export.

### The export stopped and said it couldn't write the text descriptions and speaker notes

Lodestone stops the export rather than download a deck without the AI text. Click **Export** to try again. If it keeps failing, turn off **Text Descriptions** and **Speaker Notes** to export the deck without them.

### The export dialog disappeared before my deck downloaded

This no longer happens: the dialog stays open if you switch to another window or your browser asks about the download, and the **Run an ARC Simulation?** prompt appears after you close it. If an export still seems stuck, refresh the page and export again.

### Some segments in the sunburst have no label

A segment too narrow to fit its label shows none, so labels don't overlap their neighbours. The item is still in the list beside the sunburst and still gets its own slide in the PPT and Google Slides exports.

---

*This is version 1 of the Roadmaps documentation, based on the Lodestone knowledge base from early 2025, updated with confirmed platform behavior.*
