# Integrations — Troubleshooting & FAQs
*Common connection issues, sync problems, and answers to frequent questions*

---

## Frequently Asked Questions

### Who can connect and manage integrations?

Only Admins can connect and configure integrations. Builders can open the
Integrations tab and view integration status, but cannot change anything there.

### Which integrations are currently live?

Live integrations include Fireflies, Gong, Fathom, Granola, tl;dv, Zendesk, Freshdesk, Salesforce, JIRA, Asana, Amplitude, PostHog, and the Lodestone API and MCP. Transcript integrations and Zendesk support configurable auto-sync. Freshdesk syncs on demand.

![The Add Integration dialog listing JIRA and Asana, five transcript tools, PostHog and Amplitude, Salesforce, Zendesk and Freshdesk, and API and MCP.](https://docs-media.lodestone.pm/integrations/integrations-06-v1.png)

### Why is Usage Analytics still locked after connecting PostHog?

Usage Analytics unlocks only while the PostHog card in Settings > Integrations
shows **Connected**. If it shows **Needs attention**, select **Check
connection** to see the provider error, then **Reconnect** if the key was
revoked, its scopes changed, or the project is no longer available.

Connecting Amplitude does not unlock Usage Analytics. Only a connected PostHog
project does.

### Why can't Lodestone connect to PostHog?

Confirm that you entered a Personal API Key beginning with `phx_`, not a
project API key. The key must include the `project:read` and `insight:read`
scopes. Also confirm that you selected the correct PostHog Cloud URL:
`https://us.posthog.com` for US Cloud or `https://eu.posthog.com` for EU Cloud.

If PostHog shows **Needs attention**, select **Check connection** to see the
latest provider error. Reconnect PostHog if the Personal API Key was revoked,
its scopes changed, or the selected project is no longer available.

### Does the JIRA integration support JIRA Server?

No. The JIRA integration currently supports JIRA Cloud only. JIRA Server is not supported.

### Can I connect multiple JIRA projects?

No. Each workspace connects to one JIRA project, with one status mapping.

### Do Fireflies and Gong sync any data back to those platforms?

No. Both are discovery-only integrations — they bring transcripts into Lodestone's Extracts module. Nothing flows back to Fireflies or Gong from Lodestone.

### Can I manually link an existing JIRA issue to a Lodestone Feature?

No. Lodestone links an item to a JIRA issue when you push it with **Push to JIRA** or when a sync imports the issue; there's no option to link an existing issue by hand.

### Can I unlink a Feature from a JIRA issue?

No. There's no unlink option. If the JIRA issue is deleted, Lodestone clears the link the next time it pushes the item.

### What happens to my data if I disconnect an integration?

Disconnecting stops future syncing but preserves all existing data in Lodestone. Features, status history, and any previously imported transcripts are not removed.

### Does Zendesk analyze every ticket on every sync?

No. Each ticket is analyzed once. Later syncs skip tickets Lodestone has already analyzed and report them as skipped. Only public support conversations are analyzed.

### Does Zendesk sync anything back to Zendesk?

No. Lodestone only reads tickets. Feature suggestions stay in Extract until you review them and add them to the Backlog.

### Does Freshdesk sync automatically?

No. Select **Sync Tickets** on the Freshdesk card in Settings > Integrations whenever you want new Extracts. Each sync checks tickets updated in the last 30 days and skips tickets that haven't changed since they were last analyzed.

### Why did a Freshdesk ticket produce no Extracts?

Lodestone only creates Extracts from actionable customer feature asks in public ticket conversations. The sync summary counts tickets like this as "without eligible feature asks". Private notes are not analyzed.

### Does Salesforce sync on a schedule?

Salesforce has no sync settings. Once connected, the Salesforce card shows **Connected** and the connection date.

### Should I use Automatic Sync, Webhooks, or both for JIRA?

Use webhooks for live updates in both directions. Turn on **Automatic Sync** as well to catch anything a webhook missed: it brings in the issues changed in JIRA since the last sync, every 1, 4, 8, 12 or 24 hours or every 7 days. If an item changed in both places, JIRA's version wins. Select **Sync** on the JIRA card when you need to catch up straight away.

### Why does JIRA Automatic Sync show Disabled?

Automatic Sync runs only after an Admin turns it on. If your workspace had never saved the setting, it shows **Disabled**. Select **Settings** on the JIRA card and tick **Enable automatic sync**.

### Where did the 15-minute and 30-minute JIRA sync options go?

The shortest interval is now 1 hour. A saved 15-minute, 30-minute or 2-hour setting is now 1 hour. For changes to appear straight away, turn on webhooks.

### Which new items become JIRA issues?

With webhooks (two-way sync) on, a new item becomes a JIRA issue only if its type has **Send new items to Jira** on in Settings > Taxonomy. This applies however the item is created: in the Backlog, by CSV import, by Copilot, or through the API or MCP. Workspaces that already existed have every type on; new workspaces start with only Feature on. Only Admins can change the switches.

### What default issue type should I choose?

It depends on how your team structures JIRA. Epic and Story are the most common. Use Epic if each Feature is a large initiative with delivery tasks beneath it; use Story if Features map to individual user-facing capabilities.

### Will changing the status mapping affect existing Features?

The next **Sync** re-reads every issue in the project and applies the new mapping, so items stuck at the wrong status update then.

---

## Common Issues

### JIRA features aren't syncing to Lodestone

Check the following in order:

1. Confirm the JIRA integration is connected in Settings > Integrations
2. Select **Sync** on the JIRA card, or check that **Automatic Sync** shows **Enabled** or webhooks are on
3. Review the status mapping — a JIRA status Lodestone doesn't recognise sets the item to Not Started
4. If webhooks are configured, verify they're still active in your JIRA webhook settings
5. Confirm the Feature is linked to a JIRA issue — unlinked Features don't receive sync updates

### A Feature's status isn't updating even though JIRA shows it as done

This is almost always a status mapping issue. Check Settings > Integrations > JIRA and confirm that the "Done" status (or whatever your JIRA workflow uses) is mapped to the Lodestone "Completed" stage. If your JIRA project uses a custom status name like "Released", it needs to be mapped. ("Done" and "Closed" are mapped by default.)

### I'm seeing duplicate Features after connecting JIRA

This happens when a sync, or the issue-created webhook, imports JIRA issues that already exist as items in Lodestone: every issue in the connected project is imported. Remove the duplicates, and avoid creating the same item in both places. To send an existing Lodestone item to JIRA, use **Push to JIRA** rather than creating the issue in JIRA first.

### New items aren't being created in JIRA, or too many are

Check the **Send new items to Jira** switch for the item's type in Settings > Taxonomy: only types with it on are sent. Items without a type follow the default type. New items go to JIRA only while webhooks (two-way sync) are on; Automatic Sync only brings changes in from JIRA.

### Fireflies or Gong meetings aren't appearing in the Extracts import list

For Fireflies:
- Confirm the Fireflies integration is connected in Settings > Integrations
- Check that the transcript has been generated in Fireflies — meetings without completed transcripts won't appear
- Try disconnecting and reconnecting if the list appears stale

For Gong:
- Confirm the Gong integration is connected in Settings > Integrations
- Check the **Team Members** filter in **Configure Gong Sync**. It limits automatic imports; the Extracts import list shows all calls.
- To change the filter, select **Configure** on the Gong card in Settings > Integrations

### JIRA webhooks stopped working and JIRA shows rejected deliveries

Each organization now has its own JIRA webhook URL, and Lodestone rejects deliveries that aren't signed with your organization's webhook secret. Webhooks set up with the older shared Lodestone URL, or without a secret, no longer deliver updates. To fix this, go to Settings > Integrations, select **Disable Webhooks** under the JIRA integration's **Real-time Webhooks**, then select **Enable Webhooks**. If Lodestone asks for manual setup, update the webhook in JIRA under **⚙ Settings → System → WebHooks** with the new URL and secret it shows.

### I lost the JIRA webhook secret

Lodestone shows the secret only once. Select **Disable Webhooks** and then **Enable Webhooks** to get a new secret, then paste it into the webhook's **Secret** field in JIRA.

### Webhooks stopped working after a JIRA configuration change

JIRA webhooks can become inactive if the JIRA project configuration changes — for example, if the project is renamed, moved, or if webhook permissions are updated. Check your JIRA webhook settings to confirm the webhook is still active and pointing to the correct Lodestone endpoint. Reconnecting the integration from Settings > Integrations often resolves this.

### Zendesk didn't connect after I signed in

After the sign-in, Settings > Integrations shows "Zendesk wasn't connected:" followed by the reason. Check that the subdomain, Client ID, and Client Secret match your Zendesk OAuth client, and that the client's redirect URL is registered in Zendesk. Then select **Add Integration** and connect Zendesk again. If you were updating a working connection, it keeps working until a new sign-in succeeds.

### Freshdesk won't connect

Lodestone shows the reason under the connection form:

| Message | What to do |
|---|---|
| "Freshdesk rejected the API key." | Copy the API key again from your Freshdesk profile settings and re-enter it. |
| "Enter a Freshdesk subdomain or HTTPS Freshdesk domain without ports, paths, or credentials." | Enter just the subdomain (`company`) or the domain (`company.freshdesk.com`). |
| "The Freshdesk account does not permit this operation." | Use an API key from a Freshdesk user who can view tickets. |
| "Unable to complete the Freshdesk request. Check the domain and try again." | Check the domain for typos. |
| "Freshdesk rate limit reached. Try again later." | Wait a few minutes, then try again. |

### A Freshdesk sync stopped partway

If the sync is interrupted — for example, because you left the page — Lodestone shows "Sync stopped. N Extracts created so far. Retry Sync Tickets; unchanged tickets will be skipped." Select **Sync Tickets** again and keep the page open until it finishes. Extracts already created are kept, and unchanged tickets are skipped.

### Salesforce didn't connect after I signed in

Settings > Integrations shows "Salesforce wasn't connected:" followed by the reason, for example that the sign-in was cancelled or that Salesforce didn't accept the client ID and secret. Check that the Client ID and Client Secret match the Consumer Key and Consumer Secret of your Connected App, and that the Connected App has the required OAuth scopes and callback URL. Then select **Add Integration** and connect Salesforce again. If you see "Client ID and Client Secret are required", fill in both fields before selecting **Connect**.

### Some Zendesk tickets failed during sync

Lodestone lists the failed tickets after the sync. Select **Sync** on the Zendesk card to retry them; tickets that were already analyzed are skipped.

### Status updates are appearing in Lodestone with a delay

If webhooks are configured, updates should be near-instant. A delay usually means the webhook isn't firing correctly — check JIRA's webhook delivery log for errors. With **Automatic Sync**, changes arrive at the next scheduled sync; with manual syncs, the next time you select **Sync**. To reduce delay, turn on webhooks.

---

*This is version 1 of the Integrations documentation, based on the Lodestone knowledge base from early 2025, updated with confirmed platform behavior.*
