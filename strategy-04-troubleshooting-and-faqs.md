# Strategy — Troubleshooting & FAQs
*Common issues, misconceptions, and answers to frequent questions*

---

## Frequently Asked Questions

### Who can create a Strategy?

Any workspace member can create a Strategy — it's not restricted to admins.

### Can a workspace have more than one Strategy?

Yes. There is no limit on the number of Strategies in a workspace. A common pattern is to maintain both a top-down strategy for executive alignment and a bottom-up strategy grounded in the Feature backlog.

### Can I change from top-down to bottom-up (or vice versa) after creating a Strategy?

No. Each Strategy keeps the approach it was created with. New Strategies use the workspace's **Strategy Model** setting (Settings > Modules > Strategy, Admin only); to use the other approach, change the setting and create a new Strategy.

### Can I rename a Strategy after creating it?

Yes. Strategy names can be edited at any time.

### Can I rename the three strategic dimensions after the Strategy has been created?

Yes. Axis names can be edited at any time, even after the table has been populated. Renaming an axis does not affect the values in the table. In a Bottom-Up Strategy, changing an axis's tag clears that column's values.

### Can I add or remove time intervals after the Strategy has been created?

Yes, with **Total Length**. Raising it adds rows at the end; lowering it removes rows from the end, with their values and Feature selections. There is no undo.

### What format do the values take in a top-down strategy?

Values are plain numbers with no unit. They represent relative emphasis across dimensions within and across intervals — a higher number means more investment in that dimension during that interval. The numbers only mean something relative to each other, so consistency of scale within a strategy matters more than the absolute values.

### Can I toggle between value and effort in a top-down strategy?

No. The value/effort toggle is only available in bottom-up strategies, where cell values are derived from Feature evaluation scores. In top-down strategies, values are manually entered and don't have a value/effort distinction.

### What export formats are available for Strategy?

Strategy exports as PPT, Google Slides, Markdown (.md), or HTML (shareable link). The PPT export produces one slide per time interval with a growth cube snapshot; bottom-up strategies also list each interval's Features when Text Descriptions is off. The Markdown export produces a structured text version of the strategy, suitable for Notion, Confluence, GitHub, or any Markdown-friendly tool. The HTML export generates a responsive snapshot published to a `/share/...` URL that anyone can view in a browser without logging in.

### Can I set a cell back to 0 or clear it?

Yes. Delete the value to clear a cell (it counts as 0), or type 0. Interval names and comments can be cleared too.

### Two of us are editing the same Strategy. Will we overwrite each other?

Not cell by cell. Saving a cell writes only that cell, so changes someone else made to other cells in another tab are kept. Changing **Total Length** still rebuilds the whole table from what's on your screen, so refresh the page before you change it if someone else is editing.

### What happens to Features if I archive a Strategy?

Strategies can't currently be archived or deleted. A Strategy never changes your Features.

### Can I copy or move a Strategy to another workspace?

Yes, if you're an Admin or Builder in both workspaces. Use **Copy or move…** on the Strategy's row in the Strategies list. Copy leaves the original in place; Move takes it, with its history, to the other workspace. See the How-tos page for the steps.

### Does the growth cube animate automatically?

Both options are available. You can let it play through automatically or step through intervals manually. Stepping manually is useful when presenting live — it lets you pause and narrate each interval before advancing.

<img src="https://docs-media.lodestone.pm/strategy/strategy-12-v1.png" alt="The growth cube's step back, play and step forward buttons." width="130" height="46">

---

## Common Issues

### The Strategy module feels unfamiliar compared to other strategy tools

This is the most common reaction to the Strategy module — it's intentionally different from conventional strategy artifacts like OKR spreadsheets or strategy decks. The growth cube and the three-dimension constraint are designed to force tradeoffs, not to replicate familiar formats.

If it feels uncomfortable, that discomfort is often a signal that real tradeoffs are being surfaced. The question to sit with is: if you had to pick only three dimensions, what would they be — and what would you be leaving out?

### My bottom-up strategy cells are empty even though I have Features

The most likely cause is that your Features aren't tagged, or the tags don't match the dimension mapping. Check that:
- Features in your backlog have tags applied
- The tags match what you've mapped to each strategic dimension
- You're selecting the right tag for each dimension in the strategy setup

### The growth cube looks the same across all intervals

The cube shows running totals, so it grows at every interval with values. If its shape barely changes, your allocation across the three dimensions is about the same in every interval. Strategy becomes most interesting when the allocation *shifts* over time — if your cube isn't changing, consider whether your strategy is actually articulating a route or just a steady state.

### I can't find a Strategy I previously created

Strategies can't be archived, so every Strategy is on the Strategies list. If one is missing, it may have been moved to another workspace with **Copy or move…**.

### The PPT export slides don't have narrative text

Narrative text on slides comes from two sources:
- **AI-written Text Descriptions** — turned on in the export settings (on by default)
- **Comment fields** — used as slide text when Text Descriptions is off; fill them in for each time interval before exporting

If both are empty, the slides will show the growth cube visual only. Add interval comments and/or enable AI generation in the export options to populate the narrative layer.

### The export stopped with a message in the dialog

The export dialog shows what went wrong instead of downloading an incomplete deck:
- **The chart library didn't load** — check your connection, then click **Export** again.
- **We couldn't draw the charts for this strategy** — click **Export** again.
- **We couldn't write the text descriptions and speaker notes** — click **Export** again, or turn off **Text Descriptions** and **Speaker Notes** to export without them.

### My comments are cut off in the table

Comments wrap over two lines and the box can be resized. Hover over a comment to see all of it.

### My bottom-up strategy shows very different numbers when I toggle between value and effort

This is expected — and informative. A large gap between value and effort for the same dimension in the same interval means you're planning to get a lot of value from relatively little effort (or vice versa). These gaps are worth examining: are they realistic? Are they the result of missing evaluation scores on some Features?

---

*This is version 1 of the Strategy documentation, based on the Lodestone knowledge base from early 2025, updated with confirmed platform behavior.*
