# Competitive Intelligence — How-tos & Workflows
*Step-by-step guides for the most common Competitive Intelligence workflows*

---

## Adding a Competitor

Competitors can be added manually or suggested by AI.

### Option A: Add manually

1. Select **Discovery** in the left-hand navigation, then select the **Competitive Intel** tab.
2. Click **Add**.
3. Enter the **Company name** (required) and **Website** (optional).
4. Click **Add Competitor**. The competitor appears in your competitor list.

<video src="https://docs-media.lodestone.pm/competitive-intel/competitive-intel-02-v1.mp4" poster="https://docs-media.lodestone.pm/competitive-intel/competitive-intel-02-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="In the Add Competitor dialog, Roamledger is typed as the company name and Add Competitor adds it to the Competitors list."></video>

### Option B: Use AI suggestions

If you're not sure who your main competitors are, or want to make sure you haven't missed anyone:

1. Open **Discovery > Competitive Intel**.
2. Click **Suggest**. The button is available once an industry description has been saved in **Intelligence Settings**. Saving the settings also turns on automatic reports, unless you set **Report frequency** to **Off** (see *Configuring the Report Schedule*).
3. Lodestone uses your industry description to generate a list of likely competitors.
4. Review the suggestions. Select the ones you want to track.
5. Click **Add Selected**. The selected competitors are added to your list.

> **Note:** AI suggestions are based on your industry description. If suggestions feel off-target, update your industry description in the Competitive Intelligence settings first.

---

## Removing a Competitor

1. Open **Discovery > Competitive Intel**.
2. Find the competitor you want to remove in the competitor list.
3. Click the delete icon next to their name. A confirmation says the competitor will no longer be tracked or included in new reports. Click **Remove competitor**.

Removing a competitor does not delete any previously generated reports. Existing reports remain accessible; future reports will simply not include the removed competitor.

To delete a report, click the delete icon on its row in the reports list, then **Delete report** to confirm. The report is deleted for everyone in the workspace and can't be restored.

---

## Copying or Moving a Competitor to Another Workspace

Click **Copy or move** on the competitor's row. You need the Admin or Builder role in both workspaces. Builders can move only the competitors they added; any competitor can be copied.

---

## Generating a Report

You can generate a report at any time, regardless of your automatic schedule.

1. Open **Discovery > Competitive Intel**.
2. Next to **Generate Report**, leave **Email me when it's ready** ticked to get an email when the report is done, or untick it to skip the email. It's ticked by default.
3. Click **Generate Report**.
4. A **Generate Report** window shows while the AI writes the report. Once started, generation can't be stopped.
5. When it's done, the report appears at the top of your reports list with a **Completed** status and can be opened.

> **Note:** Report generation requires at least one competitor to be in your list. If the competitor list is empty, the Generate Report button is disabled.

<video src="https://docs-media.lodestone.pm/competitive-intel/competitive-intel-04-v1.mp4" poster="https://docs-media.lodestone.pm/competitive-intel/competitive-intel-04-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="Clicking Generate Report: a progress window shows while the AI writes, then the report appears in the list as Completed."></video>

---

## Reading a Report

1. Open **Discovery > Competitive Intel**.
2. Click on any completed report in the reports list.
3. The full report opens, displaying the AI-generated analysis as formatted text.
4. Use the back link to return to the reports list.

### Filtering reports by competitor

Above the reports list, a row of filter chips shows **All** plus the name of every competitor that appears in at least one report. Select a competitor's name to show only the reports that cover them. Select **All** to show every report again. If no report covers the selected competitor, the list shows "No reports for" that competitor.

### Getting notified when a report is ready

When a report finishes, Lodestone sends a "report ready" email titled "Your Competitive Intelligence Report is ready" with a **View Report** link. This happens for both manual and scheduled reports. The email goes to whoever clicked **Generate Report**, unless they unticked **Email me when it's ready**, plus any members ticked under **Also send to** in **Intelligence Settings**. Scheduled reports go to whoever last changed the schedule, plus the **Also send to** list; if nobody else is set to receive them, they go to the workspace's Admins. New reports also appear at the top of the reports list.

Each email ends with why you received it and how to stop:

| Why you got it | How to stop |
|---|---|
| You generated the report | Untick **Email me when it's ready** next time |
| You're on the **Also send to** list | Click **Remove me from report emails** at the top of Competitive Intel |
| You last changed the report schedule | Scheduled reports follow whoever changes the schedule next; set **Report frequency** to **Off** to stop them for everyone |
| You're an Admin and nobody else is set to receive scheduled reports | Add members under **Also send to**, or set **Report frequency** to **Off** |

---

## Downloading a Report as PDF

1. Open a completed report.
2. Click **Download PDF**.
3. The report downloads as a PDF file, ready to share or archive.

> **Note:** PDF download is only available for completed reports. Reports with a Generating or Failed status cannot be downloaded.

---

## Extracting Features from a Report

Once a report is completed, you can send it to the Extracts module to surface product ideas from the competitive analysis.

1. Open **Discovery > Extracts** and select the **All Extracts** tab.
2. Select **From Competitor Reports**, then choose a completed report.
3. Click **Extract Features**. The AI analyzes the report and adds the feature opportunities it finds as Extracts, grouped as a trend. Extracting the same report again adds nothing new.
4. Review the extracts as you would any other extract — add ideas to your backlog or delete them.

Extracts sourced from a competitive intelligence report carry an **Intel Report** badge, distinguishing them from transcript-sourced ideas.

<video src="https://docs-media.lodestone.pm/competitive-intel/competitive-intel-06-v1.mp4" poster="https://docs-media.lodestone.pm/competitive-intel/competitive-intel-06-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="Picking the competitor report under From Competitor Reports and clicking Extract Features adds a new trend of five extracts."></video>

---

## Configuring the Report Schedule

1. Open **Discovery > Competitive Intel**.
2. Click **Settings** (the gear icon) to open **Intelligence Settings**.
3. Set your preferred **Report frequency**: Weekly, Every 2 weeks, or **Off (no scheduled reports)**.
4. Set the **Report day** when reports should be generated.
5. Update your **Industry Description** (see below).
6. Click **Save Settings**. Reports will now be generated automatically on your schedule.

<img src="https://docs-media.lodestone.pm/competitive-intel/competitive-intel-07-v1.png" alt="The Intelligence Settings dialog with an empty Industry / Product type box, Report frequency set to Weekly and Report day set to Monday." width="460" height="306">

Automatic reports start only after you save these settings. Even if the default Weekly and Monday values look right, click **Save Settings** to turn on the schedule. To stop automatic reports, set **Report frequency** to **Off (no scheduled reports)** and click **Save Settings**; manual reports still work. Each automatic report sends a "report ready" email. The report day follows your workspace time zone, which is taken from the browser of whoever first saves these settings.

The reports list shows a **Next scheduled:** date only when an automatic report will actually run: the settings have been saved, there's at least one competitor, and the frequency isn't Off.

---

## Writing Your Industry Description

The industry description is the context the AI uses when analyzing your competitors. It is distinct from the Organization Description used elsewhere in Lodestone.

A strong industry description should cover:
- The market or industry you compete in
- The type of product you make
- Who your customers are
- Any context that defines the competitive landscape

> **Example:** "We build product management software for B2B SaaS product teams. Our competitors include both dedicated PM tools and broader project management platforms that have added PM features."

---

*Next: Advanced Features & Customization — report scheduling strategy, AI suggestion tips, and connecting reports to your planning workflow.*
