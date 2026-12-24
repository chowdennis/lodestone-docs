# Financial Forecast — Advanced Features & Customization
*Scenarios, evidence, org-level settings, and interpreting metrics*

---

## Configuring Org-Level Defaults

*Admin only.* Organization-wide defaults for new models are set in Settings > Modules, on the **Financial Forecast** sub-tab. Click **Save settings** after changing them. Builders can view the defaults there but can't change them.

| Setting | What it controls |
|---|---|
| Default discount rate | Default rate used for NPV calculations in new models (default: 12%) |
| Blended engineering labor rate | Monthly cost per engineer; the Forecast Guide multiplies it by the engineer-months you give |
| Fiscal year start | Which month your fiscal year begins; used to label the yearly summaries |
| Default project launch | The month and year that month 1 stands for in the yearly summaries |

A new default discount rate applies only to models created afterwards; to change an existing model's rate, use the model's **Settings**. The other three settings apply to every model straight away. Models can't override them.

<img src="https://docs-media.lodestone.pm/settings/settings-10-v1.png" alt="Settings, Modules, Financial Forecast: Financial Forecast Defaults with a default discount rate of 12%, a blended engineering labor rate of 15000 dollars a month, fiscal year start January, default project launch January 2026, and the Save settings button." width="570" height="586">

---

## Using Bull / Bear Scenarios Effectively

Scenarios are the most powerful feature of Financial Forecast for stakeholder communication. When you enter Bull and Bear values for your assumptions, Lodestone calculates three complete sets of metrics — one for each scenario.

### When to use scenarios

- When a key assumption has meaningful uncertainty (e.g. a pricing change where you're unsure about churn impact)
- When you're presenting to an audience that will want to understand the range of outcomes
- When you need to show that the Feature is financially justified even in the pessimistic case

### How to use them well

- **Base case** = your best estimate, not an average of Bull and Bear. It should be your most likely outcome.
- **Bull case** = what happens if key assumptions outperform. Typically 20–40% above base.
- **Bear case** = what happens if key assumptions underperform. Typically 20–40% below base.

The most compelling financial case for a Feature is one where the Bear NPV is still positive — the Feature pays back even if things go worse than expected.

---

## Linking Evidence to Assumptions

Attach the customer quotes that support an assumption on the **Evidence** tab of its details panel (the speech-bubble icon at the end of its row). Only quotes on the same Feature can be attached. Record anything else about where a number comes from in the assumption's **Rationale & Notes**.

---

## Interpreting the Key Metrics

![The key metrics: NPV 163,339 dollars, ROI 181%, payback in month 18.6 (discounted), IRR 101% and a 12% discount rate.](https://docs-media.lodestone.pm/financial-forecast/financial-forecast-11-v1.png)

### NPV (Net Present Value)
NPV is the present-day value of all future cash flows from the Feature, discounted by your rate. A positive NPV means the Feature is expected to generate more value than it costs (in today's dollars). A negative NPV means it costs more than it returns, at least over the modeled period.

NPV is most useful for comparing Features against each other — the Compare view ranks by NPV by default.

### ROI (Return on Investment)
ROI is the total return as a percentage of total cost over the forecast period, using the same discounted values as NPV. It is intuitive and easy to communicate.

### IRR (Internal Rate of Return)
IRR is the discount rate at which the NPV equals zero — in other words, the implied return rate of the investment. If your IRR is higher than your cost of capital (discount rate), the Feature is a financially sound investment.

### Payback Period
Payback is the number of months until cumulative returns exceed cumulative costs. Shorter payback periods are generally better, especially in high-uncertainty environments where you want to see returns quickly. The model's summary, the scenario cards, Compare and the PDF all show simple payback by default. On the summary, click **(simple)** to switch to discounted payback, which is a little longer because later returns count for less.

### When metrics are incomplete
If assumptions are missing, incomplete, or have zero values, metrics may not calculate correctly. An assumption with a percentage change on a baseline that isn't in dollars adds $0 and says so on its row. Review a model's assumptions before using its metrics for decisions.

Amounts show in whole dollars, and negative amounts read "-$1,235".

---

## The Compare View

The **Compare Forecasts** page is designed for portfolio-level financial review — not just "should we build this Feature" but "given all the Features we're considering, which ones have the strongest financial cases?"

**How to use the Compare view:**

- Sort by NPV to see the highest-value Features first
- Sort by Payback to identify Features with quick returns
- Look at ROI alongside NPV — a Feature with moderate NPV but very high ROI may be a better bet than one with high NPV but massive cost

Only items with a forecast appear. Open it from a Backlog selection (**Compare forecasts**) to compare a chosen set, or with **Compare** on a model to see every unarchived item with a forecast. Average gross margin is the same figure the forecast page shows.

---

## Multiple Models per Feature

A Feature can have multiple models. This is useful for:

- **Conservative vs optimistic planning** — one model for your realistic case, one for an upside scenario
- **Scenario comparison** — two different approaches to building the Feature with different cost and revenue structures
- **Before/after updates** — keeping the original model when assumptions change significantly, so you can see how your thinking evolved

Models are listed in the model selector dropdown on the Financial Forecast tab. The most recently created model is shown by default.

> **Note:** The Compare view always uses the most recently created model for each Feature.

---

## Ramp Types Explained

The ramp type controls how an assumption's impact builds over time after the start month.

| Ramp Type | Shape | Use when |
|---|---|---|
| Immediate | Full impact from the start month; as Cost up, a one-time cost booked in its start month (upfront, before month 1, when the start month is 1) | One-time costs such as the build, instant savings |
| Linear | Grows evenly to full impact over a year | Gradual adoption, sales ramp, incremental cost increase |
| Step | Full impact from the start month | Ongoing costs or savings that start on a known date |
| S-curve | Slow start, fast middle, levelling off over about a year | Adoption that takes off after early users |

Choosing the wrong ramp type can significantly distort NPV and payback calculations. When uncertain, Linear is the most defensible default.

---

*Next: Troubleshooting & FAQs — common issues with calculations, model setup, and exporting.*
