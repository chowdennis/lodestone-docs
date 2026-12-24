# Financial Forecast — Overview & Concepts
*What it is, why it matters, and how it fits into Lodestone*

---

## What Is Financial Forecast?

Financial Forecast is a module within Lodestone that lets product managers model the financial impact of building a Feature — before the Feature is built. It produces standard financial metrics (NPV, ROI, IRR, payback period) from structured assumptions about what the Feature will cost and what it will generate.

It lives on the **Feature Detail page**, under a dedicated Financial Forecast tab. Every Feature can have one or more financial models. A model is built from a set of **assumptions** — individual estimates about revenue, costs, and their timing — that Lodestone aggregates into a complete financial picture.

---

## Why Financial Forecast Exists

Product decisions are typically framed in terms of customer value, strategic fit, and engineering effort. Financial impact — the actual expected return on a feature investment — is often missing from the conversation, or present only as rough intuition.

Financial Forecast changes this. It gives PMs a structured way to say: "Based on what we believe about this Feature, here is what it is likely to cost and return over time, and here is what we're uncertain about." That kind of analysis changes how prioritization conversations happen — especially with finance, executive, and board audiences.

The module is designed to be useful without requiring a finance background. You don't need a spreadsheet or a financial model template — you work directly in Lodestone, using the same Feature context you've already built.

---

## Key Concepts

### Financial Model
A financial model is the container for a Feature's forecast. It has a name, a status (**Draft** or **Final**), a discount rate (for NPV calculation) and a collection of assumptions. A Feature can have multiple models — for example, a conservative model and an optimistic model.

New models are named `[Feature Name] Financial Forecast`. You can rename a model from the model dropdown.

![A financial model for Corporate card transaction matching: NPV 163,339 dollars, ROI 181% and discounted payback in month 18.6, above its four assumptions: Upsell revenue, Support tickets, Engineering build cost and Infrastructure cost.](https://docs-media.lodestone.pm/financial-forecast/financial-forecast-01-v1.png)

### Assumptions
Assumptions are the individual estimates that make up a model. Each assumption represents one driver of financial impact — a revenue increase, a cost reduction, a new expense, or a cost savings. Assumptions have:

| Field | What it captures |
|---|---|
| Name | What this assumption represents (e.g. "New subscription revenue") |
| Category | The type of impact: Rev up, Rev down, Cost up, or Cost down |
| Baseline | The current state before this Feature ships (in the relevant unit) |
| Delta | The change this Feature is expected to produce: a percentage of the baseline, or an amount |
| Start Month | Which month the impact begins (month 1 = launch) |
| Ramp Type | How the impact builds over time: Linear, Step, S-curve, or Immediate |
| Confidence | The reliability of this estimate: High, Medium, or Low |

### Scenarios
Each assumption can have **Bull** and **Bear** scenario values — alternative estimates for optimistic and pessimistic cases. Lodestone always shows Base, Bull and Bear results side by side. An assumption uses its Bull and Bear values only when both are filled in; otherwise its base value is used in all three.

### Financial Metrics
Lodestone calculates the following metrics from the model's assumptions:

| Metric | What it measures |
|---|---|
| NPV | Net Present Value — the present-day value of all future cash flows, discounted by your rate |
| ROI | Return on investment over the forecast period, using discounted values |
| IRR | Internal rate of return |
| Payback Period | How many months until cumulative returns exceed cumulative costs. It shows simple (undiscounted) payback everywhere by default; on the model's summary you can switch to discounted payback. |

Metrics are recalculated automatically whenever assumptions are added or changed.

### Discount Rate
The discount rate is used to calculate NPV. It represents the minimum acceptable return on investment (or cost of capital). The default rate is 12%. A new model starts with the org-wide default from Settings > Modules > Financial Forecast. After that, each model keeps its own rate, which you can change in the model's **Settings**; every assumption's impact updates straight away.

---

## The Compare View

Beyond individual Feature models, Lodestone provides a **Compare Forecasts** page. To open it for the items you choose, select two or more items with a forecast in the Backlog and click **Compare forecasts**. The **Compare** button on any model opens it for every unarchived item that has a forecast. It lists only items with a forecast, sorted by NPV by default, and lets you compare their financial cases side-by-side to inform prioritization decisions.

![Compare Features: NetSuite two-way sync, Corporate card transaction matching and Policy rules engine listed by NPV, with ROI and payback; features without a model show dashes.](https://docs-media.lodestone.pm/financial-forecast/financial-forecast-02-v1.png)

---

## Evidence Linking

You can back an assumption with the customer quotes on its Feature. Each assumption's details panel has an **Evidence** tab: it lists the quotes attached to the assumption, which you can remove, and the Feature's other quotes, which you can attach.

---

## Forecast Guide

The **Forecast Guide** builds a model for you: click **New Financial Model** and answer a short series of questions, by clicking a suggested answer or typing your own. The assumptions build up as you go, and nothing is saved until you click **Generate model**. Every assumption's NPV impact shows as soon as the model is created.

The Forecast Guide produces a pre-populated model that you can refine. To start from a blank slate instead, click **Blank model**.

---

## Export

Models can be exported from the **Export** menu as an **Excel** workbook (assumptions, summary, monthly cash flows and yearly summary), a **PDF** summary, or **JSON** data. The PDF and JSON exports use the scenario you have selected (Bull, Base or Bear) and say which one it is. This is useful for sharing with finance teams, including in business cases, or maintaining records outside Lodestone.

---

## Roles

| Role | What they can do |
|---|---|
| Admin | Create, edit, rename and delete models; change a model's settings; change the Financial Forecast defaults in Settings > Modules > Financial Forecast |
| Builder | Everything an Admin can do on models; sees the Financial Forecast defaults read-only |

---

## How Financial Forecast Relates to the Rest of Lodestone

| Object | Relationship |
|---|---|
| Features | Each model belongs to one Feature and is named after it. |
| Backlog | Select two or more items with a forecast and click **Compare forecasts** to compare them. |
| Extracts / Quotes | A Feature's customer quotes can be attached to its assumptions as evidence. |
| Settings | Org-level defaults for discount rate, labor rate, fiscal year start, and launch date are set in Settings > Modules > Financial Forecast. *Admin only:* only Admins can change them; Builders can view them. |

---

*Next: How-tos & Workflows — step-by-step guides for creating models, entering assumptions, and exporting forecasts.*
