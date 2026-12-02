# Financial Forecast — Troubleshooting & FAQs
*Common issues, edge cases, and answers to frequent questions*

---

## Frequently Asked Questions

### Who can create and edit financial models?

Any workspace member can create and edit financial models. There are no admin-only restrictions.

### Can a Feature have more than one financial model?

Yes. A Feature can have multiple models — useful for comparing a conservative and optimistic scenario, or modeling different approaches to building the Feature. Use the model selector dropdown on the Financial Forecast tab to switch between models.

### Can I rename a model?

No. Models are named `[Feature Name] Financial Forecast`, and the name can't be changed.

### Can I delete a model?

Yes. Open the model dropdown at the top of the tab and click the trash icon next to the model. Deletion is permanent — all assumptions and calculated metrics for that model are removed. This cannot be undone.

### What is the discount rate and what should I set it to?

The discount rate is used to calculate NPV. It represents your organization's cost of capital or the minimum acceptable return on investment. The default is 12%. Common choices:

- **8–10%** — lower-risk organizations, stable markets
- **12–15%** — typical for growth-stage SaaS companies
- **20%+** — high-uncertainty environments, early-stage companies

If you're unsure, check with your finance team. Using a consistent rate across all models is more important than the specific value you choose.

### Does changing the org-level default discount rate update existing models?

No. Changes to org-level defaults apply only to new models created after the change. Existing models keep the rate they were created with.

### Can I link quotes from other Features to my model?

Linking quotes to assumptions isn't available yet, from this Feature or any other.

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

- Make sure the assumption's **Base** value isn't 0, and that **Baseline** is above 0 when the change is a percentage
- Verify the **Category** is set correctly (Rev up, Rev down, Cost up, Cost down)
- Confirm the **Start Month** is set to 1 or later (not 0)

Metrics recalculate automatically when any assumption is saved — if something still looks wrong after checking these fields, try refreshing the page.

### NPV is negative even though revenue assumptions are positive

A negative NPV can occur when:
- Cost assumptions outweigh revenue assumptions over the modeled period
- The discount rate is high relative to the returns being modeled
- The payback period extends beyond the modeled horizon (meaning costs are paid upfront but revenue ramps slowly)

Review the assumption breakdown to identify which assumptions are contributing most to costs. If NPV is negative only in the base case but positive in the Bull case, that's a legitimate range to document and present.

### Bull/Bear metrics are the same as Base

The Bull and Bear cards always appear, but they match Base until an assumption has both a Bull and a Bear value. Check that you've filled in both (not just one) for your key assumptions.

### The Compare view shows dashes for my Feature

The Compare view lists every Feature. A Feature shows dashes until it has a model: open it from the backlog and create one on the Financial Forecast tab.

### The Export button isn't downloading anything

Try refreshing the page and attempting the export again. If the problem persists, check that your browser isn't blocking downloads from this site.

### I can't find the Financial Forecast tab on a Feature

The Financial Forecast tab is the second tab on the Feature Detail page. If you don't see it, confirm you're on the Feature Detail page (accessed by clicking the Feature name) rather than a Roadmap or Release view.

<img src="https://docs-media.lodestone.pm/financial-forecast/financial-forecast-12-v1.png" alt="The feature tab row: General, Financial Forecast (selected), Opportunity Canvas and Product Requirements Document." width="590" height="42">

---

*This is version 1 of the Financial Forecast documentation, documenting confirmed platform behavior.*
