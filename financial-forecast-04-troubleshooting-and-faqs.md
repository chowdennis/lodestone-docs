# Financial Forecast — Troubleshooting & FAQs
*Common issues, edge cases, and answers to frequent questions*

---

## Frequently Asked Questions

### Who can create and edit financial models?

Admins and Builders can create, edit, rename and delete financial models, and change a model's status and discount rate in its **Settings**.

*Admin only:* the organization-wide defaults in Settings > Modules > Financial Forecast. Builders see them read-only, with a banner saying only Admins can change them.

### Can a Feature have more than one financial model?

Yes. A Feature can have multiple models — useful for comparing a conservative and optimistic scenario, or modeling different approaches to building the Feature. Use the model selector dropdown on the Financial Forecast tab to switch between models.

### Can I rename a model?

Yes. Open the model dropdown at the top of the tab, click the pencil icon next to the model, type the new name (up to 120 characters) and press Enter.

### Can I delete a model?

Yes. Open the model dropdown at the top of the tab and click the trash icon next to the model. Deletion is permanent — all assumptions and calculated metrics for that model are removed. This cannot be undone.

### What is the discount rate and what should I set it to?

The discount rate is used to calculate NPV. It represents your organization's cost of capital or the minimum acceptable return on investment. The default is 12%. Common choices:

- **8–10%** — lower-risk organizations, stable markets
- **12–15%** — typical for growth-stage SaaS companies
- **20%+** — high-uncertainty environments, early-stage companies

If you're unsure, check with your finance team. Using a consistent rate across all models is more important than the specific value you choose.

### Does changing the org-level default discount rate update existing models?

No. The default discount rate applies only to new models created after the change. To change an existing model's rate, click **Settings** on the model; every assumption's impact updates straight away.

### Can I start a model without the Forecast Guide?

Yes. Click **Blank model** on the Financial Forecast tab, or in the model dropdown, to create an empty model and add assumptions yourself.

### Can I link quotes from other Features to my model?

No. The **Evidence** tab offers only the customer quotes on the same Feature. To use a quote, add it to this Feature first.

### Which scenario does an export show?

The PDF and JSON exports use the scenario selected in **Scenario Comparison** (Bull, Base or Bear) and say which one. Select the scenario card before exporting.

### Does the Compare view show how complete a model is?

No. Open the model and review its assumptions before relying on its metrics.

### Can the Excel export be imported back into Lodestone?

No. The Excel export is a read-only output for sharing and archiving purposes. It cannot be used to import data back into Lodestone. It does contain live formulas, so you can change values in Excel and see the results there.

### Does Financial Forecast affect RICE scores or other Feature evaluation fields?

No. Financial Forecast is a separate module and its calculated metrics (NPV, ROI, IRR, payback) do not feed into RICE scores or any other evaluation field. They are displayed in the Financial Forecast tab and the Compare view only.

---

## Common Issues

### Metrics show as 0 or blank after adding assumptions

Check the following:

- Make sure the assumption's **Base** value isn't 0, and that **Baseline** is a dollar amount above 0 when the change is a percentage (the row says "needs a dollar baseline" otherwise)
- Verify the **Category** is set correctly (Rev up, Rev down, Cost up, Cost down)
- Confirm the **Start Month** is set to 1 or later (not 0)

Metrics recalculate automatically when any assumption is saved — if something still looks wrong after checking these fields, try refreshing the page.

### NPV is negative even though revenue assumptions are positive

A negative NPV can occur when:
- Cost assumptions outweigh revenue assumptions over the modeled period
- The discount rate is high relative to the returns being modeled
- The payback period extends beyond the modeled horizon (meaning costs are paid upfront but revenue ramps slowly)

Review the assumption breakdown to identify which assumptions are contributing most to costs. If NPV is negative only in the base case but positive in the Bull case, that's a legitimate range to document and present.

### A cell says "Not saved"

The value you entered wasn't saved, and the cell kept its previous value. The message says why. Name, Baseline, Base and Start can't be empty, number cells need a number, and Start must be a whole number from 1 to 36. Bull, Bear and notes can be left empty.

### An assumption says "Possible double-count"

Another assumption, named in the warning, changes the same dollar baseline in the same category over overlapping months. If both describe the same money, delete one or change its baseline. If they are genuinely separate, you can leave both.

### Guided Intake is missing

It is now called the **Forecast Guide**. Click **New Financial Model** to open it.

### Bull/Bear metrics are the same as Base

The Bull and Bear cards always appear, but they match Base until an assumption has both a Bull and a Bear value. Check that you've filled in both (not just one) for your key assumptions.

### My Feature isn't on Compare Forecasts

Compare Forecasts lists only items that have a forecast. Open the Feature from the backlog and create a model on the Financial Forecast tab.

### I can't find Compare Forecasts in the menu

It isn't in the left navigation. Select two or more items with a forecast in the Backlog and click **Compare forecasts**, or click **Compare** on any model.

### I can't change the Financial Forecast defaults

*Admin only.* Only Admins can change the defaults in Settings > Modules > Financial Forecast; Builders see them read-only. A Builder can still change a single model's discount rate in its **Settings**.

### The Export button isn't downloading anything

Try refreshing the page and attempting the export again. If the problem persists, check that your browser isn't blocking downloads from this site.

### I can't find the Financial Forecast tab on a Feature

The Financial Forecast tab is the second tab on the Feature Detail page. If you don't see it, confirm you're on the Feature Detail page (accessed by clicking the Feature name) rather than a Roadmap or Release view.

<img src="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-12-v1.png" alt="The feature tab row: General, Financial Forecast (selected), Opportunity Canvas and Product Requirements Document." width="590" height="42">

---

*This is version 1 of the Financial Forecast documentation, documenting confirmed platform behavior.*
