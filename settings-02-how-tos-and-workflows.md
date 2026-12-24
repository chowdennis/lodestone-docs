# Settings — How-tos & Workflows
*Step-by-step guides for configuring your Lodestone workspace*

---

## Updating Organization Details

*Admin only.*

1. Go to Settings > Organization.
2. Edit the **Organization Name** or **Organization Description**, then click **Update**.
3. To change the logo, click it and choose a JPEG or PNG file. The new logo is saved as soon as it uploads.

### Writing a strong Organization Description
The Organization Description is used as context for all AI-generated Documents across the platform. The more specific and accurate it is, the more relevant the AI output will be.

A strong description covers:
- What your company does
- Your industry and business model
- Who your customers are
- Any domain-specific context that would help an AI write on your behalf

> **Example:** "We build project management software for mid-market construction firms. Our customers are project managers and site supervisors who need to coordinate complex multi-site builds. We sell primarily through a direct sales motion into companies with 100–500 employees."

That level of specificity produces meaningfully better Document output than "We build software for businesses."

![Settings, Organization: the Organization Name Fernhill and the Organization Description, with the Update button.](https://docs-media.lodestone.pm/documents/documents-09-v1.png)

---

## Archiving and Unarchiving Your Organization

*Admin only.*

Archiving an organization takes it out of everyday use. An archived organization no longer appears in the organization list for any member — Admins included. Its data is kept, and it can be restored at any time.

### To archive
1. Go to Settings > Organization.
2. Click **Archive Organization**.
3. Confirm. Lodestone archives the organization and takes you to the **Archived Organizations** page.

### Archived Organizations

**Archived Organizations** is in the lower section of the left-hand navigation, below the main modules. It lists the archived organizations you created, with each one's name and description. Click an organization's name to open it.

### To unarchive
1. Open **Archived Organizations** from the left-hand navigation.
2. Click **Unarchive** next to the organization.

The organization reappears in every member's organization list, and Lodestone opens its Roadmaps page. You need the Admin role in the organization to unarchive it.

> **Use case:** Archiving is useful when a workspace needs to be set aside — for example, after a product line is retired or during a team restructure — without deleting its history.

---

## Inviting Team Members

*Admin only.*

1. Go to Settings > Team.
2. Click **Add member**.
3. Enter the new member's email address.
4. Choose their role: **Admin** or **Builder**.
5. Click **Send Invitation**.

Lodestone emails them. Someone who already has a Lodestone account is added straight away; anyone else gets an invitation link and has access once they accept.

---

## Changing a Member's Role

*Admin only.*

1. Go to Settings > Team.
2. Find the member whose role you want to change.
3. Click **Edit** next to them.
4. Under **Change Role**, choose Admin or Builder and click **Save Role**.

Role changes take effect immediately. If the member is the workspace's only Admin, the Builder option is disabled, with a note to make another member an Admin first. This applies to your own role too.

---

## Removing a Team Member

*Admin only.*

1. Go to Settings > Team.
2. Click **Edit** next to the member.
3. Under **Remove from Organization**, click **Remove Member**.
4. Lodestone asks you to confirm. Click **Remove member**, or **Cancel** to keep them.

Removed members immediately lose access to the workspace. To give them access again, add them again. Their previously created content (Features, Documents, Roadmaps, etc.) remains in the workspace.

The only Admin can't be removed: **Remove Member** is disabled for them until you make another member an Admin.

To leave a workspace yourself, open **Edit** next to your own name and click **Remove Member**. Lodestone asks **Leave this workspace?**; click **Leave workspace** to confirm. You lose access straight away, only an Admin can add you back, and Lodestone takes you to the home page.

---

## Configuring Feature Status Stages

1. Go to Settings > Modules, then select the **Features** sub-tab.
2. To **rename** a stage, type the new name in its box under **Statuses**. It saves when you click away or press Enter.
3. To **add** a stage, click **+** next to the number of status stages, then rename the new stage.
4. To **remove** a stage, click **−**. Lodestone removes the stage just before the last one and asks where its Features should go: choose a stage and click **Confirm**.

> **Important:** Removing a stage moves all Features in it to the stage you choose. Review which Features are in the stage before you remove it to avoid unexpected status changes.

Status stage changes apply immediately across the entire platform — the backlog, all Releases, and every view where Feature status appears.

![Settings, Modules, Features: the Statuses section with three status stages, Not Started, In Progress and Completed.](https://docs-media.lodestone.pm/backlog/backlog-19-v1.png)

---

## Configuring Feature Evaluation Criteria

1. Go to Settings > Modules, then select the **Features** sub-tab.
2. Under **Feature Evaluation Criteria**, select **Value / Effort**, **RICE** or **Custom**. Your choice saves straight away.
3. For **Custom**, click **Configure** (or **Edit Configuration**), then:
   - Define each input field and its data type
   - Define the calculation formula
4. Click **Save Configuration**. The new framework's fields appear in the Feature backlog and on Feature Detail pages.

Only one evaluation framework is active at a time. Previously entered scores for an inactive framework are preserved and reappear if you switch back.

![Settings, Modules, Features: the Feature Evaluation Criteria section, with Value / Effort selected and RICE and Custom as the other choices.](https://docs-media.lodestone.pm/backlog/backlog-18-v1.png)

---

## Setting Up Process Rules

*Admin only.*

Process rules flag Features that are missing documents your team expects. For example: when a Feature's RICE Score is 50 or more, it needs a PRD.

1. Go to Settings > Modules, then select the **Features** sub-tab.
2. Under **Process Rules**, click **+ Add Rule**.
3. Choose a score under **When**, a comparison under **Is** and a **Value**, then tick the **Required document types**.
4. Click **Create Rule**.

On every Feature that meets a rule, each required document that isn't finished is marked on the Feature's Documents card as required by a process rule. Rules are advisory: they never block work. To remove a rule, click **Delete** next to it.

---

## Setting the Strategy Default

*Admin only.*

1. Go to Settings > Modules and select the **Strategy** sub-tab.
2. Under **Strategy Model**, choose **Top Down** or **Bottom Up**. The change saves straight away.

Every new Strategy uses this setting, and it can't be chosen per Strategy. Changing it later doesn't change existing Strategies.

<img src="https://docs-media.lodestone.pm/settings/settings-07-v1.png" alt="Settings, Modules, Strategy: the Strategy Model setting, 'How do you define strategy?', with Top Down selected and Bottom Up as the other choice." width="570" height="220">

---

## Configuring Object Types (Taxonomy)

*Admin only.*

The Taxonomy tab lets you define the object types available in your workspace — such as Epics, Bugs, or Tasks — in addition to the built-in Feature type.

![Settings, Taxonomy: the object types table with Goal marked Top tier, and the Top-tier Object Type setting showing Goal (GOAL).](https://docs-media.lodestone.pm/goals/goals-07-v1.png)

### Creating a new object type

1. Go to Settings > Taxonomy.
2. Click **New Type**.
3. Enter a **Name** (e.g. "Epic") and a short **Prefix** of uppercase letters or digits (e.g. "EPIC"). The prefix is used to generate typed IDs like EPIC-001.
4. Optionally configure **Allowed Parent Types** and **Allowed Child Types** to define valid hierarchy relationships for this type.
5. Click **Create**. The new type is immediately available for assignment in the Backlog.

> **Note:** You can change a prefix later, but it rewrites the typed ID of every item of that type. Choose prefixes deliberately.

### Renaming an object type

Type names can be updated at any time from Settings > Taxonomy (click **Edit** next to the type) without affecting typed IDs — the prefix and sequential counter remain stable regardless of the display name.

### Changing a prefix

1. Go to Settings > Taxonomy and click **Edit** next to the type.
2. Under **Rename Prefix**, enter the new prefix and click **Save and rename IDs**.

Every item of that type gets a new typed ID (for example, EPIC-004 becomes INIT-004). The old IDs keep working, so existing references still find the item.

### Deleting an object type

To delete a type, click **Delete** next to it. If items use the type, choose where they go under **Reassign to**, then click **Reassign and Delete**. The moved items get new IDs from their new type, and their old IDs keep working. Default types can't be deleted, only renamed.

### Choosing which types are sent to JIRA

When JIRA is connected, Settings > Taxonomy has a **Send new items to Jira** switch for each type. With JIRA two-way sync (webhooks) on, a new item becomes a JIRA issue only if its type's switch is on, whether it's created in the Backlog, by CSV import, by Copilot, or through the API or MCP. Items without a type follow the default type's switch.

- Workspaces that already existed keep every type on.
- New workspaces start with only Feature on.
- A type you create later starts off.

Only Admins can change the switches; Builders see them disabled. Copying settings to another workspace copies the switches too.

### Setting the top-tier type

The top-tier type represents the highest level in your hierarchy. To change it:

1. Go to Settings > Taxonomy.
2. Under **Top-tier Object Type**, choose the type that should sit at the top of your object hierarchy. The change saves straight away.

---

## Managing Integrations

Integration setup and configuration is covered in detail in the Integrations module guide. To access integration settings:

1. Go to Settings > Integrations.
2. Find the integration you want to connect or configure.

Currently available: Fireflies, Gong, Fathom, Granola, tl;dv, Zendesk, Freshdesk, Salesforce, JIRA, Asana, Amplitude, PostHog, and the Lodestone API & MCP. Only Admins can connect, configure, or disconnect integrations; Builders can view their status.

---

## Copying Settings to Another Workspace

You need the Admin role in the workspace you copy into.

1. Go to Settings > Clone settings.
2. Under **Target workspace**, choose the workspace to copy into.
3. Under **Tabs to clone**, tick what to copy: Organization (description and logo), Taxonomy, Modules > Strategy, Modules > Features (evaluation method, custom fields and formula, status stages and process rules) and Modules > Financial Forecast.
4. Check any warnings that appear, then click **Clone settings**.

Team members and integrations are never copied. Where the other workspace already has its own settings, Lodestone keeps them and merges what overlaps. The copy either completes in full or not at all.

---

## Setting Up Multi-Factor Authentication

Multi-factor authentication (MFA) is a personal account setting — it applies to your individual login, not to the organization. MFA is available to all users regardless of role.

To open MFA settings, click your name at the bottom of the left-hand navigation, then **Multi-Factor Authentication** (this is separate from org-level Settings).

### TOTP (Authenticator App)

1. Click **Enable via Authenticator**.
2. Scan the QR code displayed on screen with your authenticator app (such as Google Authenticator, Authy, or 1Password).
3. Enter the verification code from your app to confirm setup.

Once set up, you will be prompted to enter a code from your authenticator app on each login.

### SMS

1. Click **Enable via SMS**.
2. Enter your mobile phone number, including the country code, and click **Send SMS**.
3. Enter the verification code sent to your phone to confirm setup.

Once set up, you will receive a text message with a verification code on each login.

If MFA is already on, the same buttons switch you to the other method.

---

## Setting Up Passkeys

Passkeys are a personal account setting — they apply to your individual login and are available to all users regardless of role. A passkey lets you sign in using your device's biometric sensor (fingerprint, face), PIN, or a hardware security key — no password required.

To open passkey settings, click your name at the bottom of the left-hand navigation, then **Passkeys** (separate from org-level Settings).

### Registering a passkey

1. Go to **Account > Passkeys**.
2. Optionally enter a name for the passkey (e.g. "MacBook Touch ID") to identify it later.
3. Click **Create passkey**.
4. Follow your device's prompt to complete registration using your fingerprint, face, or PIN.

Once registered, you can sign in to Lodestone using the passkey instead of your password. When you next sign in from the same device, a "Continue with Passkey" button appears on the login page.

### Setting up a passkey from the login prompt

After signing in, Lodestone may show a one-time prompt to set up a passkey. You can click **Set up passkey** to register immediately, **Maybe later** to be prompted again next time, or **Don't ask again** to stop the prompt in that browser.

### Removing a passkey

1. Go to **Account > Passkeys**.
2. Click the delete icon next to the passkey you want to remove.

Removing a passkey does not affect your password or other sign-in methods.

---

*Next: Advanced Features & Customization — using Settings strategically, custom evaluation frameworks, and organizational configuration tips.*
