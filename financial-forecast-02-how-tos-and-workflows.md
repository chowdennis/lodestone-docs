# Financial Forecast — How-tos & Workflows
*Step-by-step guides for the most common Financial Forecast workflows*

---

## Accessing Financial Forecast for a Feature

1. Open the Feature Detail page by clicking a Feature name in the backlog.
2. Click the **Financial Forecast** tab (the second tab on the Feature Detail page).
3. If no model exists yet, you'll see **No Financial Model Yet** with **New Financial Model**, **Blank model** and **How To**.

<img src="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-03-v1.png" alt="The empty Financial Forecast tab: No Financial Model Yet, with the New Financial Model and How To buttons." width="470" height="235">

---

## Creating a Model: Forecast Guide (Recommended)

The **Forecast Guide** is the recommended starting point for new models. It asks a short series of questions and builds the assumptions from your answers.

1. From the Financial Forecast tab, click **New Financial Model**.
2. Answer each question by clicking a suggested answer or typing your own. It asks how the Feature creates value, the amounts and timing, the Bull and Bear range, any cost changes, the engineering effort, infrastructure costs and churn. The assumptions appear on the right as you go.
3. Click **Generate model**. Lodestone saves the model and opens it, with every assumption's NPV impact already calculated. Until then nothing is saved; click **Back** to leave without a model.
4. Review and refine the generated assumptions as needed.

How the Forecast Guide reads your answers:

- You can type amounts as dollars ("$2,500", "-$2,500", "+$5k/mo"), and the replies repeat them as exact amounts ("$1,150,000").
- A negative revenue change ("-10%") lowers revenue.
- Less churn counts as revenue kept. If you give churn as a rate ("5.2%"), the Forecast Guide asks for the monthly recurring revenue it applies to, and values the drop against that.
- For costs, the Bull case is the lower cost (and for savings, the larger saving).
- The build cost is booked in the month you give.

> **Tip:** The Forecast Guide is designed to lower the barrier to getting started. You don't need precise numbers — provide your best estimates and adjust them later as you learn more.

<video src="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-04-v1.mp4" poster="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-04-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="Building a model with Guided Intake: answering each question with a button or a typed value, then Generate model opens the finished model with its NPV, ROI and payback."></video>

---

## Building a Model by Hand

1. On the Financial Forecast tab, click **Blank model** (or, if the Feature already has a model, open the model dropdown and click **Blank model**).
2. Lodestone creates an empty model named `[Feature Name] Financial Forecast`, using the org's default discount rate, and opens it.
3. Add your assumptions in the table (see below).

---

## Adding an Assumption

1. In the **Assumptions** table header, click **Add**. A new row called **New Assumption** appears straight away (category Rev up, no amounts).
2. Fill it in, in the row:
   - **Name** — a short description of what this assumption represents
   - **Category** — Rev up, Rev down, Cost up, or Cost down
   - **Baseline** — the current monthly value before the Feature ships (0 if there is none; a percentage change needs a baseline above 0)
   - **Base** — the change the Feature is expected to produce
   - **Start** — which month after launch this impact begins
   - **Ramp** — Linear, Step, S-curve, or Immediate (see Ramp Types Explained)
   - **Confidence** — High, Medium, or Low
3. Optionally fill in **Bull** and **Bear** (see below).

Each change saves as soon as you press Enter, click away, or pick from a dropdown, and the metrics update. If a value can't be saved, the cell keeps its previous value and a **Not saved** message says why (see Editing an Assumption).

![The Assumptions table header with Sort and the Add button, the Bull, Base and Bear columns, and the first assumption.](https://docs-media.lodestone.pm/financial-forecast/financial-forecast-05-v1.png)

---

## Editing an Assumption

Click a cell to edit it, then press Enter or click away; Category, Ramp and Confidence save as soon as you choose. Metrics recalculate immediately.

Name, Baseline, Base (the change) and Start are required. If you clear one of them, or type text where a number goes, the value stays as it was and a **Not saved** message says why, for example "Baseline can't be empty." or "Start month must be a whole number from 1 to 36." Bull, Bear and the notes can be cleared.

Two warnings can appear on an assumption's row:

- **Possible double-count with …** — this assumption and the one named change the same dollar baseline, in the same category, over overlapping months. Check you aren't counting the same money twice.
- **… needs a dollar baseline …** — a percentage or percentage-point change on a baseline that isn't in dollars (for example a churn rate or a user count) can't be valued, so the assumption adds $0. Give the change in dollars, or use a dollar baseline.

---

## Deleting an Assumption

Click the trash icon at the end of the row. The assumption is removed straight away, with no confirmation, and metrics are recalculated.

---

## Setting Bull and Bear Scenarios

For any assumption, you can add optimistic (Bull) and pessimistic (Bear) alternative values.

1. Find the assumption's row in the table.
2. Enter the optimistic value under **Bull** and the pessimistic value under **Bear**. Fill in both.
3. Each value saves when you press Enter or click away. The Bull and Bear cards now differ from Base.

This is particularly useful when you're uncertain about a key assumption and want to show a range of outcomes to stakeholders.

<img src="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-06-v1.png" alt="Scenario Comparison: Bull with NPV 335,053 dollars, Base with NPV 163,339 dollars and Bear with NPV 53,268 dollars, each with ROI and payback." width="527" height="352">

---

## Changing a Model's Settings

Each model has its own status and discount rate. A new model starts with the org's default discount rate.

1. On the model, click **Settings**. The **Forecast settings** dialog opens.
2. Set **Status** to **Draft** or **Final**, and enter the **Discount Rate (% / year)**, from 0 to 100.
3. Click **Save Settings**. The dialog closes, and every assumption's impact and the metrics update straight away.

To change the defaults for new models instead, click **Change organization defaults** in the dialog. This opens Settings > Modules > Financial Forecast, where only Admins can save changes.

---

## Linking Evidence to an Assumption

1. Click the speech-bubble icon at the end of the assumption's row to open its details panel.
2. Open the **Evidence** tab. **Attached quotes** lists the quotes already backing this assumption; **Quotes on this feature** lists the Feature's other customer quotes.
3. Click **+** next to a quote to attach it, or **×** next to an attached quote to remove it.

Only quotes on this Feature are offered. If the Feature has none yet, add quotes from Extracts first.

---

## Switching Between Models

A Feature can have multiple models. To switch between them:

1. From the Financial Forecast tab, use the model dropdown at the top of the tab.
2. Select the model you want to view.

---

## Renaming a Model

1. Open the model dropdown at the top of the tab.
2. Click the pencil icon next to the model.
3. Type the new name (up to 120 characters) and press Enter or click away to save. Press Escape to cancel.

---

## Recording Your Reasoning

Models don't have a notes field. To record why an assumption has its values, click the speech-bubble icon at the end of its row and type in **Rationale & Notes**; it saves when you click away. To keep a record of the whole model at a point in time, click **Versions**, then **Save current snapshot**. **Version history** lists each saved version with its date, NPV and ROI.

---

## Exporting a Model as Excel

1. On the model, click **Export**, then **Excel — Full Model (.xlsx)**.
2. The workbook downloads, with sheets for the assumptions, summary, monthly cash flows (with live formulas) and yearly summary. The same menu offers **PDF — Financial Summary** and **JSON data**.

The PDF and JSON exports use the scenario you have selected: click the **Bull**, **Base** or **Bear** card under **Scenario Comparison** before exporting. The PDF names the scenario in its header and each section ("Bull case", "Base case" or "Bear case"), and its Scenario Comparison table still shows all three. The JSON data says which scenario it holds.

<img src="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-08-v1.png" alt="The Export menu of a financial model: PDF — Financial Summary, Excel — Full Model (.xlsx) and JSON data." width="320" height="144">

---

## Deleting a Model

1. Open the model dropdown at the top of the tab.
2. Click the trash icon next to the model.
3. Confirm in the dialog. The model and all its assumptions are permanently deleted. This cannot be undone.

---

## Comparing Financial Forecasts Across Features

To compare the financial cases of the items you choose:

1. In the Backlog, select two or more items that have a forecast.
2. Click **Compare forecasts (N)**, where N is the number of selected items with a forecast. Selected items without a forecast are left out; hover over the button to see how many.
3. **Compare Forecasts** lists those items with their NPV, ROI, payback, IRR, project cost and average margin, sorted by NPV.
4. Click a metric's column heading to sort by it. Tick up to six items to compare them side by side.

To see every unarchived item that has a forecast, click **Compare** on any model instead.

![Compare Features: NetSuite two-way sync, Corporate card transaction matching and Policy rules engine listed by NPV, with ROI and payback; features without a model show dashes.](https://docs-media.lodestone.pm/financial-forecast/financial-forecast-02-v1.png)

---

*Next: Advanced Features & Customization — scenarios, evidence, org-level settings, and interpreting metrics.*
