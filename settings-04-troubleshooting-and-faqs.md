# Settings — Troubleshooting & FAQs
*Common configuration issues and answers to frequent questions*

---

## Frequently Asked Questions

### Who can access Settings?

Both Admins and Builders can open Settings, but Builders can only view it. Only Admins can make changes there, such as the organization details, roles, status stages, evaluation criteria, the strategy default, Taxonomy and integrations.

### What's the difference between Admin and Builder?

Admins have full access to all platform features and Settings. Builders have full access to all planning modules (Features, Roadmaps, Releases, Strategy, Documents, Auctions, Extracts) but can only view Settings.

### Can I change a member's role after they've joined?

Yes. Admins can change any member's role at any time from Settings > Team. Changes take effect immediately.

### Is there always at least one Admin required?

Yes. Lodestone won't let the only Admin be changed to Builder or removed, including by themselves. Make another member an Admin first. Keeping at least two Admins also means someone can still manage the workspace if one of them leaves the company.

### Does removing a member ask for confirmation?

Yes. After you click **Remove Member**, Lodestone asks you to confirm. If you're removing yourself, it asks **Leave this workspace?** instead, and after you confirm it takes you to the home page.

### What happens when an organization is archived?

It disappears from the organization list for every member, Admins included. Nothing is deleted. To restore it, open **Archived Organizations** from the left-hand navigation and click **Unarchive**. Only Admins of the organization can unarchive it.

### Are Settings changes global or per-user?

Global. All Settings apply across the entire workspace. There are no per-user overrides for status stages, evaluation criteria, organization description, or other configuration.

### What happens to Features when I delete a status stage?

When you remove a stage, Lodestone asks which stage its Features should move to. Review which Features are in the stage before removing it to avoid unexpected status changes across your backlog and Release boards.

### Can I have more than one evaluation framework active at the same time?

No. Only one evaluation framework is active at a time. Switching frameworks changes which fields are displayed — previously entered scores for the inactive framework are preserved and reappear if you switch back.

### Is the Strategy Default setting a hard constraint or just a preference?

It decides the approach for every new Strategy and can't be overridden when you create one. Each Strategy keeps the approach it was created with, even if the setting changes later.

### Can Builders change the Financial Forecast defaults?

No. Builders can view them in Settings > Modules > Financial Forecast, but the form is read-only for them. Only Admins can save changes.

### Can Builders invite new team members?

No. Only Admins can invite new members and assign or change roles.

### Who can create and delete object types in Taxonomy?

Only Admins can create, rename, or delete object types in Settings > Taxonomy. All members can assign types to items and change an item's type from the Backlog.

### Can I rename an object type prefix after items have been assigned to it?

Yes. In Settings > Taxonomy, click **Edit** next to the type and use **Rename Prefix**. Every item of that type gets a new typed ID (for example, FEAT-001 becomes NEWFEAT-001), and the old IDs keep working, so existing references still resolve.

### What happens to items when I delete an object type?

You must reassign all items currently using the type before deletion is allowed. The delete dialog shows the count of affected items and asks you to select a replacement type. Items are moved to the replacement type, and the original type is then removed. The moved items get new IDs from the replacement type; their old IDs keep working.

### Can passkeys replace my password?

Passkeys are an additional sign-in option, not a replacement. Your password remains active. You can sign in with either method — use whichever is more convenient for your device and context.

### Can I set up a passkey on multiple devices?

Yes. You can register as many passkeys as you like from Account > Passkeys — one per device is the typical pattern. Each passkey is specific to the device it was created on.

---

## Common Issues

### AI-generated Documents feel generic and off-brand

The most common cause is a missing or vague Organization Description. Go to Settings > Organization and update it with specific details about your industry, business model, customer profile, and product positioning. See the Advanced section for guidance on what to include.

### A team member can't access certain Settings options

Check their role. In Settings, Builder restrictions are visually enforced — unavailable fields and sections appear greyed out and non-interactive, and an Admin-required notice is displayed. Builders can view Settings but can't change anything there, including the organization details, roles, Financial Forecast defaults and integrations. The Features sub-tab under Settings > Modules is hidden entirely for Builders.

If the team member needs these capabilities, an Admin can promote them to Admin from Settings > Team.

<img src="https://docs-media.lodestone.pm/settings/settings-01-v1.png" alt="Settings tabs Organization, Team, Taxonomy, Modules, Integrations and Clone settings, with Organization open and the Organization Name Fernhill." width="570" height="144">

### Features have moved to the wrong status after a Settings change

This happens when a status stage is removed — Features in that stage move to the stage chosen at the time. If this caused unexpected changes, manually update the affected Features to the correct stage. Going forward, review which Features are in a stage before deleting it.

### The evaluation scores have disappeared from the Feature backlog

You've likely switched evaluation frameworks. Previously entered scores aren't deleted — they're preserved for the inactive framework. Switch back to the previous framework in Settings > Modules > Features, under **Feature Evaluation Criteria**, to restore visibility of those scores.

### I can't change an Admin to Builder, or the Remove Member button is disabled

That member is the workspace's only Admin. The edit page explains this under the role and under **Remove from Organization**. Make another member an Admin first, then change or remove the original Admin.

### A Builder is trying to create or delete an object type in Taxonomy but can't

Creating, renaming, and deleting object types in Settings > Taxonomy is restricted to Admins. Builders can assign types to items and change an item's type from the Backlog, but they cannot modify the type list itself. Have an Admin make the change from Settings > Taxonomy.

### A Builder is trying to connect an integration but can't

Connecting, configuring, and disconnecting integrations is restricted to Admins. Builders see integration settings greyed out with an Admin-required notice, and the **Add Integration** button does not appear for them. Have an Admin connect the integration from Settings > Integrations. Once connected, Builders can use it — for example, the Gong import in the Extracts module.

### My organization disappeared from the organization list

It has probably been archived. Archived organizations are hidden from every member's organization list. To restore it, open **Archived Organizations** from the left-hand navigation and click **Unarchive**.

The **Archived Organizations** page only lists organizations you created, and unarchiving requires the Admin role in that organization. If you didn't create the organization, ask the person who did to unarchive it.

---

## Trial & Subscription Questions

### How long is the free trial?

Lodestone trials last 31 days from the date you sign up.

### Where can I see how many days are left in my trial?

The sidebar shows a **Trial account** card with a live countdown and a progress bar. The count is calculated from the exact moment your trial expires, not your sign-up date, so it is always accurate to the day.

### What happens when the trial expires?

If your trial expires without an active subscription, the app content blurs and a paywall appears. You can still access the upgrade flow and enter an access code from the paywall overlay. Your data is not deleted.

### Can I still access Lodestone if my trial has ended?

Only through the paywall — you can upgrade to a paid plan or apply an access code from that screen. Once payment is confirmed or a valid code is applied, full access is restored immediately.

### What does an access code do?

An access code extends your trial by a specified number of days from the time you apply it. If your trial has not yet expired, the extension starts from the current expiry date. If your trial has already expired, the extension starts from today.

---

## Common Trial Issues

### The sidebar shows the wrong number of days left

If the days-left count looks wrong, try a hard refresh (Cmd+Shift+R or Ctrl+Shift+R). The countdown is calculated server-side from your trial expiry date each time the page loads — it cannot drift or show stale data unless the page hasn't been refreshed.

### My trial should be active but the paywall appeared

Check whether your trial expiry date has passed. The paywall appears as soon as the trial expires with no active subscription. If you believe this is an error, contact support with your account email — an access code can extend your access immediately while the issue is investigated.

### I applied an access code but the paywall is still showing

After applying a code, the page redirects to your account page with a confirmation. If the paywall reappears after navigating away, try signing out and back in to refresh your session. If the issue persists, contact support — the code may not have been applied correctly.

*This is version 1 of the Settings documentation, based on the Lodestone knowledge base from early 2025, updated with confirmed platform behavior.*
