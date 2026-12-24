# Integrations — How-tos & Workflows
*Step-by-step guides for connecting and configuring Lodestone integrations*

---

## Connecting PostHog

The PostHog integration establishes a secure connection between one Lodestone
workspace and one PostHog project. Usage Analytics in Discovery imports its
funnels through this connection.

1. In PostHog, create a Personal API Key with the `project:read` and
   `insight:read` scopes.
2. In Lodestone, go to Settings > Integrations.
3. Select **Add Integration**, then select **PostHog**.
4. Enter the Personal API Key.
5. Keep the US Cloud URL, or enter `https://eu.posthog.com` for EU Cloud.
6. Select **Test connection**.
7. Choose one of the projects available to the key, then select **Connect
   PostHog**.

Lodestone displays the selected project and cloud URL after the connection is
saved. Select **Check connection** to verify that the key can still access the
selected project. To change the key or project, select **Reconnect**. To remove
the connection, select **Disconnect**.

Only Admins can connect, reconnect, or disconnect PostHog. Builders can view
the connection status.

<img src="https://docs-media.lodestone.pm/integrations/integrations-03-v1.png" alt="The Connect PostHog dialog with boxes for a personal API key and the PostHog Cloud URL." width="458" height="400">

---

## Connecting Amplitude

The Amplitude integration connects one Amplitude project to your Lodestone
workspace.

1. In Amplitude, find your API Key and Secret Key under Organization settings
   > Projects > your project.
2. In Lodestone, go to Settings > Integrations.
3. Select **Add Integration**, then select **Amplitude** under **Product
   Analytics**.
4. Enter the **API Key** and **Secret Key**. **Project ID** is optional.
5. Select **Connect**.

Lodestone checks the keys before saving them. If Amplitude rejects them, you
see an error and nothing is saved. Once connected, Amplitude appears in your
connected integrations with a **Connected** status. Select **Disconnect** to
remove it.

What connecting Amplitude does today:

- **Synthesis:** when Synthesis includes usage data, it uses your Amplitude
  project's active user count for the last 30 days. Synthesis includes usage
  data only once you have synced at least one funnel in Usage Analytics.
- **Usage Analytics:** connecting Amplitude does not unlock Usage Analytics and
  does not import Amplitude funnels. Usage Analytics works with PostHog only.
  See [Connecting Usage Analytics](#connecting-usage-analytics).

Only Admins can connect or disconnect Amplitude.

---

## Connecting Fireflies

The Fireflies integration allows meeting transcripts to be imported directly into the Extracts module, without manual file upload.

1. Go to Settings > Integrations.
2. Select **Add Integration**, then select **Fireflies** under **Transcripts**.
3. Enter your **Fireflies API Key** (from your Fireflies account settings) and select **Connect**. Lodestone checks the key, then saves it.
4. Once connected, the Fireflies import option becomes available in the Extracts module.

Once connected, any meeting in your Fireflies instance is available for import into Extracts. See the Extracts module guide for how to use this in practice.

<img src="https://docs-media.lodestone.pm/integrations/integrations-07-v1.png" alt="The Connect Fireflies dialog with a box for the Fireflies API key." width="400" height="380">

### Configuring Fireflies auto-sync

After connecting, you can configure Lodestone to pull new Fireflies transcripts automatically:

1. On the Fireflies card in Settings › Integrations, select **Settings**.
2. Turn on **Auto Sync**.
3. Choose how often under **Sync every**: 12 hours, 24 hours, or 7 days. Changes save straight away.
4. Lodestone then pulls transcripts from about the past week on that schedule and queues them for analysis in Extracts.

> **Tip:** A 24-hour interval is a good default for most teams.

To import straight away, select **Sync** on the Fireflies card. It runs the same import as the schedule and creates Extracts, even when Auto Sync is off, then shows how many meetings it imported and how many Extracts it created.

---

## Connecting Fathom

The Fathom integration imports meeting transcripts and AI-generated meeting notes directly into the Extracts module.

1. Go to Settings > Integrations.
2. Select **Add Integration**, then select **Fathom** under **Transcripts**.
3. Enter your Fathom API key. You can generate an API key from your Fathom account settings.
4. Lodestone verifies the connection. Once confirmed, it is saved automatically.

### Configuring Fathom auto-sync

After connecting, you can configure Lodestone to pull new Fathom transcripts automatically:

1. On the Fathom card in Settings › Integrations, select **Settings**.
2. Turn on **Auto Sync**.
3. Choose how often under **Sync every**: 12 hours, 24 hours, or 7 days. Changes save straight away.
4. Lodestone then pulls transcripts from about the past week on that schedule and queues them for analysis in Extracts.

To import straight away, select **Sync** on the Fathom card. It runs the same import as the schedule and creates Extracts, even when Auto Sync is off, then shows how many meetings it imported and how many Extracts it created.

---

## Connecting Granola

The Granola integration imports your Granola meeting notes into the Extracts module for AI analysis.

1. Go to Settings > Integrations.
2. Select **Add Integration**, then select **Granola** under **Transcripts**.
3. Enter your Granola API key. You can find your API key in your Granola account settings.
4. Lodestone verifies the connection and saves it automatically.

### Configuring Granola auto-sync

After connecting:

1. On the Granola card in Settings › Integrations, select **Settings**.
2. Turn on **Auto Sync**.
3. Choose how often under **Sync every**: 12 hours, 24 hours, or 7 days. Changes save straight away.
4. Lodestone then pulls transcripts from about the past week on that schedule and queues them for analysis in Extracts.

To import straight away, select **Sync** on the Granola card. It runs the same import as the schedule and creates Extracts, even when Auto Sync is off, then shows how many meetings it imported and how many Extracts it created.

---

## Connecting tl;dv

The tl;dv integration imports recorded meeting transcripts from tl;dv into the Extracts module.

1. Go to Settings > Integrations.
2. Select **Add Integration**, then select **tl;dv** under **Transcripts**.
3. Enter your tl;dv API key.
4. Lodestone verifies the connection and saves it automatically.

### Configuring tl;dv auto-sync

After connecting:

1. On the tl;dv card in Settings › Integrations, select **Settings**.
2. Turn on **Auto Sync**.
3. Choose how often under **Sync every**: 12 hours, 24 hours, or 7 days. Changes save straight away.
4. Lodestone then pulls transcripts from about the past week on that schedule and queues them for analysis in Extracts.

To import straight away, select **Sync** on the tl;dv card. It runs the same import as the schedule and creates Extracts, even when Auto Sync is off, then shows how many meetings it imported and how many Extracts it created.

---

## Connecting Gong

The Gong integration works similarly to Fireflies — it brings call transcripts into the Extracts module for AI analysis.

1. Go to Settings > Integrations.
2. Select **Add Integration**, then select **Gong** under **Transcripts**.
3. Enter your **Gong API Key (Access Key)** and **Gong API Secret (Access Key Secret)**, then select **Test Connection**. Lodestone saves the connection when the test passes.
4. Optionally, select **Configure** on the Gong card to open **Configure Gong Sync**. There you can limit automatic imports to chosen **Team Members** — typically AEs, CSMs and SDRs — and choose how far back to import.
5. Once connected, the Gong import option becomes available in the Extracts module.

> **Tip:** Be deliberate about which team members you include. Selecting too broadly brings in calls with low product signal. The filter applies to automatic sync; the import list on the Extracts page shows all calls.

To change the filter later, select **Configure** on the Gong card.

<img src="https://docs-media.lodestone.pm/integrations/integrations-08-v1.png" alt="The Connect Gong dialog asking for the Gong access key and access key secret." width="400" height="548">

### Configuring Gong auto-sync

In **Configure Gong Sync**, choose a **Sync Schedule** (every 12 hours, every day, or every week) and how far back to import under **Import History**, then select **Save Settings**. **Sync Now** runs an import straight away.

---

## Connecting Zendesk

The Zendesk integration analyzes public support conversations in your Zendesk tickets and turns them into feature suggestions in Extract. You review each suggestion in Extract before adding it to the Backlog. Lodestone only reads tickets — it never changes anything in Zendesk.

Before you start, a Zendesk admin creates an OAuth client in Zendesk Admin Center:

- Set the redirect URL to `https://app.lodestone.pm/integrations/zendesk/callback`.
- Keep the client's identifier and secret on hand.

When you connect, Lodestone asks Zendesk for read-only access to tickets (the `tickets:read` scope).

1. In Lodestone, go to Settings > Integrations.
2. Select **Add Integration**, then select **Zendesk** under **Customer Support**.
3. Enter your **Zendesk Subdomain**. For `your-company.zendesk.com`, enter `your-company`.
4. Enter the **Zendesk Client ID** and **Zendesk Client Secret** from your OAuth client.
5. Select **Connect**, then sign in to Zendesk and approve read access to tickets.

After you approve access, Lodestone brings you back to Settings > Integrations, with a message saying whether Zendesk connected. If you cancel the sign-in or it fails, the message gives the reason (for example, "Zendesk wasn't connected: the sign-in was cancelled.") and no card is left behind; select **Add Integration** to try again.

<img src="https://docs-media.lodestone.pm/integrations/integrations-10-v1.png" alt="The Connect Zendesk dialog asking for the Zendesk subdomain, client ID and client secret." width="400" height="428">

### Syncing Zendesk tickets

Select **Sync** on the Zendesk card to analyze tickets now. When the sync finishes, Lodestone shows how many tickets it analyzed, how many suggestions it added to Extract, and how many previously analyzed tickets it skipped. Each ticket is analyzed only once. Select **Review suggestions in Extract** to review the results.

If some tickets fail, Lodestone lists the errors. Select **Sync** again to retry them.

### Configuring Zendesk auto-sync

1. On the Zendesk card, select **Settings**.
2. Turn on **Auto Sync**.
3. Choose how often to sync under **Sync every**: 1 hour, 4 hours, 8 hours, 12 hours, 24 hours, or 7 days. The default is 24 hours.

The card shows when Zendesk last synced and when the next sync is due. To change the subdomain or OAuth client, select **Update connection** in the card's settings. Your existing connection keeps working until the new sign-in succeeds; if you cancel it, nothing changes.

Disconnecting Zendesk does not delete tickets in Zendesk or suggestions already in Extract.

Only Admins can connect, configure, or disconnect Zendesk.

---

## Connecting Freshdesk

The Freshdesk integration turns customer support conversations in your Freshdesk tickets into Extracts. Lodestone only reads tickets — it never changes anything in Freshdesk.

Before you start, copy your API key from your Freshdesk profile settings.

1. In Lodestone, go to Settings > Integrations.
2. Select **Add Integration**, then select **Freshdesk** under **Customer Support**.
3. Enter your **Freshdesk domain** — your subdomain or full domain, such as `company.freshdesk.com`.
4. Enter your **API key**.
5. Select **Test Connection** to check the details. Lodestone shows "Connection test passed." when they work.
6. Select **Save**. Lodestone checks the connection again before saving.

The API key is not displayed again after you save. The Freshdesk card shows **Connected** and your Freshdesk domain.

### Syncing Freshdesk tickets

Freshdesk syncs on demand. There is no automatic sync schedule.

1. On the Freshdesk card, select **Sync Tickets**.
2. Keep the page open until the sync finishes. Lodestone checks tickets updated in the last 30 days.
3. Lodestone shows a running summary: Extracts created, tickets unchanged, tickets without eligible feature asks, and tickets that failed.
4. Select **View Extracts** to review the results in Extract.

Only public ticket conversations are analyzed. Tickets that haven't changed since the last sync are skipped, so you can sync again at any time without creating duplicates.

### Disconnecting Freshdesk

Select **Disconnect** on the Freshdesk card. Lodestone removes the saved connection and stops syncing. Extracts already created from Freshdesk tickets stay in Lodestone, and nothing in Freshdesk changes.

Only Admins can connect, sync, or disconnect Freshdesk.

---

## Connecting Salesforce

The Salesforce integration connects your Salesforce org to Lodestone through a Salesforce Connected App.

Before you start, a Salesforce admin sets up the Connected App:

1. Log in to Salesforce and open **Setup**.
2. Create or open the Connected App used for Lodestone.
3. Enable OAuth settings and set the callback URL to `https://app.lodestone.pm/integrations/salesforce/callback`.
4. Add the OAuth scopes **Manage user data via APIs (api)** and **Perform requests at any time (refresh_token, offline_access)**.
5. Copy the **Consumer Key** and **Consumer Secret**.

Then connect in Lodestone:

1. Go to Settings > Integrations.
2. Select **Add Integration**, then select **Salesforce** under **CRM**.
3. Enter the Consumer Key as the **Salesforce Client ID** and the Consumer Secret as the **Salesforce Client Secret**.
4. Select **Connect**, then sign in to Salesforce and approve access.

After you approve access, Lodestone brings you back to Settings > Integrations, with a message saying whether Salesforce connected. The Salesforce card shows **Connected** and the date you connected. Salesforce has no sync settings to configure, and importing Accounts and Contacts isn't available yet.

If you cancel the sign-in or it fails, the message gives the reason and no card is left behind. If Salesforce was already connected and you connect again with new details, the existing connection keeps working until the new sign-in succeeds.

<img src="https://docs-media.lodestone.pm/integrations/integrations-11-v1.png" alt="The Connect Salesforce dialog asking for a client ID and client secret." width="400" height="522">

### Disconnecting Salesforce

Select **Disconnect** on the Salesforce card, then confirm. Lodestone removes the saved connection. Nothing in Salesforce changes.

Only Admins can connect or disconnect Salesforce.

---

## Connecting JIRA

The JIRA integration keeps Features and delivery status in sync between Lodestone and JIRA Cloud. It operates at the Feature level — each Backlog item can be linked to one JIRA issue.

### Step 1: Activate the integration

1. Go to Settings > Integrations.
2. Select **Add Integration**, then select **JIRA** under **Project Management**.
3. Enter your **JIRA Site URL**, the **Email Address** of your Atlassian account and an **API Token**, then select **Test Connection**.
4. Choose the **JIRA Project** to sync with and a **Default Issue Type** for issues Lodestone creates (for example Task, Story, Epic or Bug), then select **Save Integration**.

> **Note:** The JIRA integration supports JIRA Cloud only. JIRA Server is not currently supported.

<img src="https://docs-media.lodestone.pm/integrations/integrations-02-v1.png" alt="The Connect to JIRA dialog asking for the JIRA site URL, email address and API token." width="598" height="672">

### Step 2: Configure sync behavior

After activating, configure how data flows between systems using three controls:

**Automatic Sync**
Pulls changes from JIRA into your Backlog on a schedule. Select **Settings** on the JIRA card, tick **Enable automatic sync**, then choose how often under **Sync every**: 1 hour (recommended), 4 hours, 8 hours, 12 hours, 24 hours, or 7 days. Changes save straight away.

Each scheduled sync brings in the issues that changed in JIRA since the last sync. The first one reads every issue in the project, as **Sync** does. If an item changed in both places, JIRA's version wins. The card shows **Auto Sync: Enabled** or **Disabled** and the last sync time.

Automatic Sync is off until an Admin turns it on. If your workspace had never saved the setting, the card shows **Disabled**; turn it on to start syncing. The 15-minute and 30-minute options are gone, and a saved 15-minute, 30-minute or 2-hour setting is now 1 hour.

**Webhooks**
Enables real-time updates in both directions. Edits to linked items in Lodestone update JIRA, and changes in JIRA update Lodestone. While webhooks are on, a new item is also created as a JIRA issue if its type has **Send new items to Jira** on in Settings > Taxonomy (see [Choosing which types are sent to JIRA](./settings-02-how-tos-and-workflows#choosing-which-types-are-sent-to-jira)). This applies to items created in the Backlog, by CSV import, by Copilot, and through the API or MCP, and edits from any of these update the linked JIRA issue. Recommended for teams that need immediate status accuracy. See *Setting up JIRA webhooks* below.

**Status Mapping**
Defines how JIRA issue statuses correspond to Lodestone Feature status stages. Lodestone applies a default mapping (below), and any JIRA status it doesn't recognise sets the item to Not Started, so add mappings for the other statuses your workflow uses. Defaults:

| JIRA status | Lodestone status stage |
|---|---|
| To Do, Backlog, Open | Not Started |
| In Progress, In Development, In Review, Code Review, Testing, QA | In Progress |
| Done, Closed, Resolved, Cancelled, Won't Do | Completed |

Status mappings can be edited at any time. Getting this right is critical — incorrect mapping means Release boards and Roadmaps will reflect inaccurate delivery progress.

### Setting up JIRA webhooks

Each Lodestone organization has its own webhook URL, and Lodestone accepts only webhook deliveries signed with your organization's webhook secret.

1. In Settings > Integrations, find **Real-time Webhooks** on the JIRA integration.
2. Select **Enable Webhooks**.

If your JIRA account has admin access, Lodestone registers the webhook in JIRA for you. If not, Lodestone shows **Manual webhook setup required** with a webhook URL and a secret. A JIRA admin then completes the setup in JIRA:

1. In JIRA, go to **⚙ Settings → System → WebHooks** and create a webhook.
2. Paste the webhook URL Lodestone showed.
3. Paste the secret into the webhook's **Secret** field.
4. Select the **Issue: Created** and **Issue: Updated** events, then save.

> **Note:** Lodestone shows the secret only once. If you lose it, select **Disable Webhooks** and then **Enable Webhooks** again to get a new secret, and update the webhook's **Secret** field in JIRA.

### Step 3: One JIRA project per workspace

Each workspace connects to one JIRA project. To sync with a different project, disconnect and connect again with the new project.

---

## Linking a Feature to JIRA

Lodestone links a Backlog item to a JIRA issue in two ways: when you select **Push to JIRA** on the item, or when a sync imports the issue. There's no option to link an existing issue by hand or to unlink one. If the linked issue is deleted in JIRA, Lodestone clears the link the next time it pushes the item.

---

## Triggering a Manual Sync

To bring changes in from JIRA, select **Sync** on the JIRA card in Settings > Integrations, or open the Backlog and choose **Sync › Sync from JIRA**.

To send items to JIRA, open an item and select **Push to JIRA**, or choose **Sync › Sync to JIRA** in the Backlog. **Sync to JIRA** sends every item and creates a JIRA issue for each one that isn't linked yet, so use it with care.

---

## Connecting Asana

The Asana integration lets you push Backlog items to Asana as tasks, and brings tasks and their status in from one Asana project.

### Step 1: Generate a Personal Access Token in Asana

1. Sign in to your Asana account.
2. Go to your Asana profile settings and navigate to the **Apps** or **Developer** section.
3. Create a new **Personal Access Token**. Give it a name like "Lodestone Integration".
4. Copy the token — you'll need it in the next step.

### Step 2: Connect the integration

1. Go to Settings > Integrations in Lodestone.
2. Select **Add Integration**, then select **Asana** under **Project Management**.
3. Paste your Personal Access Token into **API Token** and select **Test Connection**.
4. Lodestone validates the token and fetches your accessible Asana projects.
5. Select the Asana project you want to sync Backlog items to.
6. Select **Save Integration**. The integration is now active.

<img src="https://docs-media.lodestone.pm/integrations/integrations-09-v1.png" alt="The Connect to Asana dialog with a box for a personal access token." width="598" height="473">

### Step 3: Push a Backlog item to Asana

Once connected, a **Push to Asana** button appears on each Backlog item detail page.

1. Open any Backlog item by clicking its name.
2. Click **Push to Asana**.
3. Lodestone creates a new task in your connected Asana project.

If the item has already been pushed, the button becomes **Update Asana Task** and updates that task instead of creating a new one.

> **Note:** Pushing to Asana creates a task from the Backlog item's name and description. Status comes back from Asana when you select **Sync** on the Asana card, or on a schedule once **Auto Sync** is on. Each sync imports every task in the connected project, creating Backlog items for tasks Lodestone hasn't seen.

---

## Disconnecting an Integration

To disconnect any integration:

1. Go to Settings > Integrations.
2. Find the integration and select Disconnect.

Lodestone asks you to confirm before disconnecting any integration. Disconnecting removes the saved credentials, so reconnecting means entering them again. Disconnecting JIRA or Asana also removes their sync settings and status mapping, so set those up again after reconnecting.

Disconnecting stops all future syncing but preserves existing data in Lodestone. Features, status updates, and any other data already in Lodestone are not removed.

---

## Connecting Usage Analytics

Usage Analytics in Discovery reads saved funnels from your PostHog project.
There is no separate Usage Analytics setting: you connect it by connecting
PostHog. Connecting Amplitude does not unlock Usage Analytics.

1. Connect PostHog as described in [Connecting PostHog](#connecting-posthog):
   **Settings > Integrations**, **Add Integration**, then **PostHog** under
   **Product Analytics**.
2. Check that the PostHog card shows **Connected**. If it shows **Needs
   attention**, select **Check connection** or **Reconnect**.
3. Open **Discovery > Usage Analytics**. The room unlocks once the connection
   is **Connected**.
4. Select **Import funnels** and choose the saved PostHog funnels you want to
   track.

The Personal API Key is stored securely and is never displayed again after
connection. If you disconnect PostHog, or the connection needs attention, the
Usage Analytics room locks again until PostHog is reconnected.

Only Admins can connect PostHog. See the Discovery guide for reviewing funnel
drop-offs once funnels are imported.

---

*Next: Advanced Features & Customization — sync strategy, status mapping best practices, and one JIRA project per workspace.*
