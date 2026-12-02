# Financial Forecast — How-tos & Workflows
*Step-by-step guides for the most common Financial Forecast workflows*

---

## Accessing Financial Forecast for a Feature

1. Open the Feature Detail page by clicking a Feature name in the backlog.
2. Click the **Financial Forecast** tab (the second tab on the Feature Detail page).
3. If no model exists yet, you'll see **No Financial Model Yet** with **New Financial Model** and **How To**.

<img src="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-03-v1.png" alt="The empty Financial Forecast tab: No Financial Model Yet, with the New Financial Model and How To buttons." width="470" height="235">

---

## Creating a Model: Guided Intake (Recommended)

Guided Intake is the recommended starting point for new models. It asks a short series of questions and builds the assumptions from your answers.

1. From the Financial Forecast tab, click **New Financial Model**.
2. Answer each question by clicking a suggested answer or typing your own. It asks how the Feature creates value, the amounts and timing, the Bull and Bear range, any cost changes, the engineering effort, infrastructure costs and churn. The assumptions appear on the right as you go.
3. Click **Generate model**. Lodestone saves the model and opens it. Until then nothing is saved; click **Back** to leave without a model.
4. Review and refine the generated assumptions as needed.

> **Tip:** Guided Intake is designed to lower the barrier to getting started. You don't need precise numbers — provide your best estimates and adjust them later as you learn more.

<video src="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-04-v1.mp4" poster="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-04-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="Building a model with Guided Intake: answering each question with a button or a typed value, then Generate model opens the finished model with its NPV, ROI and payback."></video>

---

## Building a Model by Hand

There's no separate blank-model button. Start with Guided Intake, giving rough answers, then click **Generate model** and adjust, add or delete assumptions in the table.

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

Each change saves as soon as you press Enter, click away, or pick from a dropdown, and the metrics update.

![The Assumptions table header with Sort and the Add button, the Bull, Base and Bear columns, and the first assumption.](https://docs-media.lodestone.pm/financial-forecast/financial-forecast-05-v1.png)

---

## Editing an Assumption

Click a cell to edit it, then press Enter or click away; Category, Ramp and Confidence save as soon as you choose. Metrics recalculate immediately.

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

## The Discount Rate

Each model uses the discount rate it was created with, taken from the org default. It can't be changed on an existing model. To change the default for new models, click **Settings** on the model (or go to Settings > Modules > Financial Forecast) and click **Save settings**.

---

## Linking Evidence to an Assumption

Linking customer quotes to assumptions isn't available yet. Each assumption's details panel (the speech-bubble icon next to its name) has an **Evidence** tab that will show linked quotes once this arrives.

---

## Switching Between Models

A Feature can have multiple models. To switch between them:

1. From the Financial Forecast tab, use the model dropdown at the top of the tab.
2. Select the model you want to view.

---

## Recording Your Reasoning

Models don't have a notes field. To record why an assumption has its values, click the speech-bubble icon at the end of its row and type in **Rationale & Notes**; it saves when you click away. To keep a record of the whole model at a point in time, click **Versions**, then **Save current snapshot**.

---

## Exporting a Model as Excel

1. On the model, click **Export**, then **Excel — Full Model (.xlsx)**.
2. The workbook downloads, with sheets for the assumptions, summary, monthly cash flows (with live formulas) and yearly summary. The same menu offers **PDF — Financial Summary** and **JSON data**.

<img src="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-08-v1.png" alt="The Export menu of a financial model: PDF — Financial Summary, Excel — Full Model (.xlsx) and JSON data." width="320" height="144">

---

## Deleting a Model

1. Open the model dropdown at the top of the tab.
2. Click the trash icon next to the model.
3. Confirm in the dialog. The model and all its assumptions are permanently deleted. This cannot be undone.

---

## Comparing Financial Forecasts Across Features

To see every Feature's financial case ranked by NPV in a single view:

1. Open any Feature that has a model and click **Compare**.
2. The table lists every Feature with its NPV, ROI, payback, IRR, project cost and average margin; Features without a model show dashes.
3. Click a metric's column heading to sort by it. Tick up to six Features to compare them side by side below the table.

![Compare Features: NetSuite two-way sync, Corporate card transaction matching and Policy rules engine listed by NPV, with ROI and payback; features without a model show dashes.](https://docs-media.lodestone.pm/financial-forecast/financial-forecast-02-v1.png)

---

*Next: Advanced Features & Customization — scenarios, evidence, org-level settings, and interpreting metrics.*
