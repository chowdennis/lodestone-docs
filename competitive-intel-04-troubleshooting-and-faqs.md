# Competitive Intelligence — Troubleshooting & FAQs
*Common issues, edge cases, and answers to frequent questions*

---

## Frequently Asked Questions

### Who can use Competitive Intelligence?

Any workspace member can view reports, add and remove competitors, generate reports on demand, and configure settings. There are no admin-only restrictions in this module. The one role difference is in report emails: if a scheduled report has nobody else to go to, it's emailed to the workspace's Admins.

### How long does report generation take?

It varies with the number of competitors. A **Generate Report** window shows while the report is being written, and generation can't be stopped once started. When it's done, the report appears in the list as **Completed**, and you get a "report ready" email unless you unticked **Email me when it's ready**.

### Can I generate more than one report at a time?

You can trigger a new generation at any time, but multiple simultaneous generations are not recommended — wait for one to complete before generating another.

### Does removing a competitor affect previous reports?

No. Removing a competitor removes them from future report generation but does not alter any existing reports. All previously generated reports remain accessible exactly as they were.

### Can I edit the content of a generated report?

No. Report content is read-only. If a report doesn't reflect what you were looking for, improve the industry description and generate a fresh report.

### How do I turn a report into Extracts?

In **Discovery > Extracts**, on the **All Extracts** tab, select **From Competitor Reports**, choose a completed report and click **Extract Features**. The AI analyzes the report and adds the feature opportunities it finds as Extracts, grouped as a trend. These extracts carry an **Intel Report** source badge. From there you review and decide which ideas to add to your backlog.

### Can I schedule reports less frequently than every two weeks?

Not currently. The available scheduling options are Weekly and Every 2 weeks. For less frequent monitoring, set **Report frequency** to **Off (no scheduled reports)** in **Intelligence Settings** and generate reports manually as needed.

### How do I stop scheduled reports?

Open **Intelligence Settings**, set **Report frequency** to **Off (no scheduled reports)** and click **Save Settings**. No more automatic reports are generated, the **Next scheduled:** date disappears, and you can still click **Generate Report** at any time.

### Is the industry description the same as the Organization Description in Settings?

No. These are separate inputs. The Organization Description (in Settings > Organization) is used by the Documents module for AI-generated artifacts like PRDs and Opportunity Canvases. The Industry Description in Competitive Intelligence is used only for competitor analysis reports.

### Can reports be shared with people outside Lodestone?

Reports can be downloaded as PDFs, which can then be shared by any means (email, Slack, etc.). There is no shareable link or in-app sharing option.

### Will I be notified when a report is ready?

Yes. Each time a report finishes — manual or scheduled — Lodestone sends a "Your Competitive Intelligence Report is ready" email with a link to the report. It goes to whoever generated the report (unless they unticked **Email me when it's ready**) and to the members ticked under **Also send to** in **Intelligence Settings**. Scheduled reports go to whoever last changed the schedule and the **Also send to** list, or to the workspace's Admins if there's nobody else. You can also check the reports list for new reports at any time.

### How do I stop getting report emails?

The end of each email says why you got it and what stops it:

- **You generated the report:** untick **Email me when it's ready** next to **Generate Report** next time.
- **You're on the Also send to list:** click **Remove me from report emails** at the top of Competitive Intel.
- **You last changed the schedule:** scheduled reports go to whoever changes the schedule next. To stop them for everyone, set **Report frequency** to **Off**.
- **You're an Admin and nobody else receives scheduled reports:** add members under **Also send to**, or set **Report frequency** to **Off**.

### I dismissed the "Feature extraction has moved" banner, but a colleague still sees it

That's expected. Dismissing the banner hides it only for you, in that browser. Each person dismisses it for themselves, and it can reappear if you use another browser or clear your browser data.

### Can I copy or move a competitor to another workspace?

Yes, if you're an Admin or Builder in both workspaces. Click **Copy or move** on the competitor's row. Builders can move only the competitors they added.

### Where did Intel go in the navigation?

Competitive Intelligence is now the **Competitive Intel** room inside **Discovery**. Select **Discovery** in the left-hand navigation, then select the **Competitive Intel** tab. If **Discovery** is missing from your navigation, Discovery is not enabled for your organization, and links to Competitive Intel show a "Not Found" page. Contact your Lodestone administrator if you expect access.

---

## Common Issues

### The Generate Report button is disabled

This means your competitor list is empty. Add at least one competitor before attempting to generate a report.

![Competitive Intelligence with no competitors: the Generate Report button is greyed out and the Competitors list says no competitors have been added yet.](https://docs-media.lodestone.pm/competitive-intel/competitive-intel-09-v1.png)

### A report shows "Failed" status

Generation failure can happen if the AI encountered an error during analysis. Failed reports can't be opened and don't show error details. Generate a new report from the reports list. If the issue persists, check that your industry description is filled in and that your competitor list is not empty.

### AI competitor suggestions feel irrelevant

This is almost always caused by a vague or generic industry description. Update your industry description in the Competitive Intelligence settings to be more specific about your market category, customer type, and competitive context. Click **Suggest** again after saving the updated description.

### No Extracts appear after extracting from a report

A few things to check:

- Confirm the report has a **Completed** status before extracting — only completed reports can be analyzed
- If extraction ran but produced no extracts, the report content may not contain enough clear product signals. This can happen with reports covering markets with limited public competitor activity.
- If you've already extracted from this report, doing it again adds nothing new; look for its trend in the **Trends** view

### Automatic reports aren't being generated

Check that:
- Someone has clicked **Save Settings** in **Intelligence Settings**. Automatic reports start only after the settings are saved, even if the default Weekly and Monday values are what you want. If there's no **Next scheduled:** date above the reports list, no automatic report is set to run.
- **Report frequency** isn't set to **Off (no scheduled reports)**, and a report day is set
- Your competitor list is not empty
- The report day you selected has actually passed since the schedule was set — if you set a Wednesday schedule on a Thursday, the first automatic report won't generate until next Wednesday

---

*This is version 1 of the Competitive Intelligence documentation, documenting confirmed platform behavior.*
