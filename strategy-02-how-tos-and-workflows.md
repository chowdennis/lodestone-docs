# Strategy — How-tos & Workflows
*Step-by-step guides for the most common Strategy workflows*

---

## Creating a Strategy

1. Navigate to the Strategy module from the left-hand navigation.
2. Click **New Strategy**, enter a name and click **Create Strategy**. Names can be changed at any time.
3. The Strategy uses your workspace's **Strategy Model** (**Top Down** or **Bottom Up**), which an Admin sets in Settings > Modules > Strategy. It can't be changed later, so check the setting first.
4. Name your three dimensions in the **X-Axis**, **Y-Axis** and **Z-Axis** boxes. The defaults are Products & Services, Customer Segments and Geographic Expansion — rename them to match your organization's priorities.
5. Set **Total Length** to the number of intervals, and name each interval in the Interval column (for example Y1 Q1).
6. The table has one row per interval and one column per dimension.

---

## Building a Top-Down Strategy

In a top-down strategy, you fill in the table manually with plain numbers representing relative investment emphasis.

1. Click into any cell in the strategy table.
2. Enter a number representing your relative investment in that dimension during that interval. Numbers are unitless — they represent emphasis, not headcount or budget.
3. Repeat for each cell across all intervals.

As you fill in values, the growth cube updates to reflect the allocation across your three dimensions at each point in time.

To clear a cell, delete its value: an empty cell counts as 0, and a 0 you type stays 0. Each cell saves on its own, so if someone else is editing the same Strategy in another tab, saving your cell doesn't overwrite their changes to other cells.

> **Tip:** Consistency matters more than precision. If you use a scale of 1–10, stick to it throughout. The numbers only mean something relative to each other — a 7 next to a 3 tells a story; a 7 in isolation doesn't.

---

## Building a Bottom-Up Strategy

In a bottom-up strategy, each cell is populated by selecting Features from your backlog that match the dimension's tag.

1. Each strategic dimension maps to a Feature tag — ensure your Features are tagged appropriately in the backlog before building your strategy.
2. Click into a cell in the strategy table.
3. Select Features from the backlog that belong to this dimension in this time interval.
4. Lodestone aggregates the selected Features' evaluation scores into a cell value.
5. Toggle between **Value** (or your workspace's evaluation score, such as RICE) and **Effort** to see the same strategy through two different lenses.

> **Tip:** The quality of a bottom-up strategy depends directly on the consistency of your Feature tagging. If Features aren't tagged, they won't surface when you're building your strategy table.

---

## Adding a Comment to a Time Interval

Each time interval has an optional Comment field. Comments appear in the Markdown export, and as slide text in the PPT export when **Text Descriptions** is turned off.

1. Click the Comment field for a time interval.
2. Enter a short note capturing the narrative context for that interval — what is the strategic focus, what is shifting, and why.
3. Click away from the box to save it.

The Comment box wraps long text over two lines and can be resized; hover over it to see the full comment. To remove a comment, clear the box. Interval names can be cleared the same way.

![The first eight quarters of the strategy table, with comments beside Y1 Q1, Y1 Q4 ('Capture is solid. Investment shifts to closing the books.') and Y2 Q4 ('Automation has matured. Enterprise controls catch up.').](https://docs-media.lodestone.pm/strategy/strategy-05-v1.png)

Comments are particularly valuable in exported presentations, where they give each slide a narrative anchor beyond the growth cube visual.

---

## Editing Axis Names

Strategic dimension names can be changed at any time, even after the strategy table has been populated.

1. Click the **X-Axis**, **Y-Axis** or **Z-Axis** box above the table.
2. Type the new name; it saves as you type.

![The X-Axis, Y-Axis and Z-Axis boxes set to Field Capture, Finance Automation and Enterprise Readiness.](https://docs-media.lodestone.pm/strategy/strategy-06-v1.png)

Renaming an axis does not affect any values in the table — it only changes the label. In a Bottom-Up Strategy, each axis is a Feature tag chosen from a list; changing an axis's tag clears that column's values.

---

## Adding or Removing Time Intervals

Time intervals (rows) can be added or removed after a strategy has been created.

<img src="https://docs-media.lodestone.pm/strategy/strategy-07-v1.png" alt="The Total Length setting showing 12." width="182" height="70">

Intervals are controlled by **Total Length**.

- To **add** intervals, increase it: new rows appear at the end with a blank name.
- To **remove** intervals, lower it: rows are removed from the end.

> **Note:** Removing an interval permanently deletes any values or Feature selections in that row. There is no undo.

---

## Viewing the Growth Cube

The growth cube visualization is available alongside the strategy table.

- Use the **play** button to animate through intervals automatically
- Use the **manual step** controls to move through intervals one at a time

<video src="https://docs-media.lodestone.pm/strategy/strategy-08-v1.mp4" poster="https://docs-media.lodestone.pm/strategy/strategy-08-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="Play is pressed and the growth cube builds up quarter by quarter from Y1 Q1 to Y3 Q4 as each table row is highlighted, then playback is paused."></video>

Stepping through manually is useful when presenting — it lets you pause at each interval and narrate the strategic shift before moving on.

---

## Comparing an Alternative Scenario

Click **Compare** to open a second table and growth cube beside your Strategy, starting from the same values. Use it to sketch an alternative scenario side by side; it has its own **Export** menu (PPT, Google Slides, Markdown).

---

## Renaming a Strategy

Strategy names can be edited at any time. Click the Strategy name to edit it directly.

---

## Archiving a Strategy

Strategies can't currently be archived or deleted; every Strategy stays on the Strategies list.

---

## Exporting a Strategy

Strategies can be exported as PPT, Google Slides or Markdown, or shared as an HTML link.

<img src="https://docs-media.lodestone.pm/strategy/strategy-09-v1.png" alt="The strategy's Export menu open, listing PPT, Google Slides, Markdown and Export as HTML." width="207" height="186">

### PPT export

1. Open the Strategy you want to export.
2. Click **Export** and choose **PPT**.
3. Choose your **Audience**:
   - **Leadership (internal)** — outcomes and the choices the strategy makes
   - **Whole team (internal)** — how the pieces fit together
   - **Customers and partners (external)** — what changes for them, with no internal language
4. Choose whether to include **Text Descriptions** and **Speaker Notes** (both AI-written and on by default), and whether to use **Dark Slides**.
5. Optionally, fill in **What do you want this audience to believe or do?** (up to 200 characters). The deck builds toward it and ends on it; left empty, the deck ends on what the strategy sets out to do. The field appears only when Text Descriptions or Speaker Notes is on, and Lodestone remembers what you typed for this Strategy in this browser.
6. Click **Export**. The dialog shows its progress while Lodestone draws the growth cube for each interval and writes the text, then the deck downloads.

The resulting PPT includes a title slide, then one slide per interval with its growth cube. Bottom-up strategies list each interval's Features on the slide when Text Descriptions is off.

With Text Descriptions or Speaker Notes on, the AI text tells the strategy as a story. The title slide carries a short overview of the strategy and its own speaker notes, interval slides in a bottom-up strategy name the Features behind each interval, and the deck ends on a closing **Where this takes us** slide that lands the whole arc. The text uses only what's in your Strategy and doesn't add placeholder notes such as "[Missing …]".

If something goes wrong, the dialog says so and you can click **Export** to try again. For example, the charts may not have loaded (check your connection), or the text descriptions and speaker notes couldn't be written; in that case the export stops rather than download a deck without them, and you can try again or turn them off.

#### After the download

When the export includes AI content, the dialog stays open and shows **Your deck is ready**, with **The story your deck tells** (the storyline in one sentence) and **Make it stronger**: up to five suggestions on what the Strategy is missing for this story, such as interval comments or a believe-or-do statement. Click **Edit and export again** to change the settings and export again, or **Close** to finish. After you close it (or straight after the download, when the export has no AI content), Lodestone offers **Run an ARC Simulation?** to see how your personas would react. Choose **Run Simulation** or **Maybe later**.

The dialog stays open while the deck is being made, even if you switch to another window.

**Google Slides** works the same way and needs a connected Google account.

### Markdown (.md) export

Click **Export** and choose **Markdown** to download the Strategy as a structured Markdown document. Each time interval and its values are represented as text, suitable for pasting into Notion, Confluence, GitHub, or any Markdown-friendly tool.

### HTML (shareable link)

Click **Export** and choose **Export as HTML** to generate a responsive, server-rendered HTML snapshot of your Strategy and receive a shareable `/share/...` URL. Once the link is ready, click **Copy last link** to copy it. Anyone with the link can view the Strategy in a browser without logging in to Lodestone. Each generation produces a new URL, and **Copy last link** always copies the most recent one for this Strategy.

---

## Copying or Moving a Strategy to Another Workspace

If you belong to more than one workspace, you can copy or move a Strategy into another one.

1. On the Strategies list, click **Copy or move…** on the Strategy's row.
2. Under **Action**, choose **Copy** (the original stays here) or **Move** (it leaves this workspace, with its history).
3. Under **To workspace**, choose where it should go.
4. Under **What to include**, choose **Just these items** (links to anything else are removed) or **Everything linked** (child items, and the backlog items on the Strategy).
5. Click **Copy** or **Move**. Documents, financial models and customer quotes always come along. Feature links that can't be carried over are removed and listed in the summary.

You need the Admin or Builder role in both workspaces. Admins can move any item; Builders can move only items they created.

---

*Next: Advanced Features & Customization — top-down vs bottom-up in depth, axis design, and getting the most from exports.*
