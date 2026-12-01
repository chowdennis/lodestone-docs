# Settings — How-tos & Workflows
*Step-by-step guides for configuring your Lodestone workspace*

---

## Updating Organization Details

*Admin only.*

1. Go to Settings > Organization.
2. Update the **Organization Name**, **Description**, or **Logo** as needed.
3. Save changes.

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

*Any member can invite; role assignment requires Admin.*

1. Go to Settings > Team.
2. Enter the new member's email address.
3. Assign their role — **Admin** or **Builder**.
4. Send the invitation.

The invited member receives an email with a link to join the workspace. Once they accept, they have immediate access based on their assigned role.

---

## Changing a Member's Role

*Admin only.*

1. Go to Settings > Team.
2. Find the member whose role you want to change.
3. Update their role to Admin or Builder.

Role changes take effect immediately. Note that there must always be at least one Admin — you cannot demote the last Admin in a workspace.

---

## Removing a Team Member

1. Go to Settings > Team.
2. Find the member you want to remove.
3. Select Remove.

Removed members immediately lose access to the workspace. Their previously created content (Features, Documents, Roadmaps, etc.) remains in the workspace.

---

## Configuring Feature Status Stages

1. Go to Settings > Modules, then select the **Features** sub-tab.
2. To **rename** a stage, click its name and edit it directly.
3. To **add** a new stage, use the Add Stage option and enter a name.
4. To **delete** a stage, select the delete option next to it.

> **Important:** Deleting a stage moves all Features currently in that stage to the default stage. Review which Features are in the stage before deleting to avoid unexpected status changes.

Status stage changes apply immediately across the entire platform — the backlog, all Releases, and every view where Feature status appears.

![Settings, Modules, Features: the Statuses section with three status stages, Not Started, In Progress and Completed.](https://docs-media.lodestone.pm/backlog/backlog-19-v1.png)

---

## Configuring Feature Evaluation Criteria

1. Go to Settings > Modules, then select the **Features** sub-tab.
2. Select **Value / Effort** or **RICE**, or select **Custom** to build your own.
3. If creating a custom framework:
   - Define each input field and its data type
   - Define the calculation formula
4. Save. The new framework's fields appear in the Feature backlog and on Feature Detail pages.

Only one evaluation framework is active at a time. Previously entered scores for an inactive framework are preserved and reappear if you switch back.

![Settings, Modules, Features: the Feature Evaluation Criteria section, with Value / Effort selected and RICE and Custom as the other choices.](https://docs-media.lodestone.pm/backlog/backlog-18-v1.png)

---

## Setting the Strategy Default

*Admin only.*

1. Go to Settings > Modules and select the **Strategy** sub-tab.
2. Under **Strategy Model**, choose **Top Down** or **Bottom Up**. The change saves straight away.

Every new Strategy uses this setting, and it can't be chosen per Strategy. Changing it later doesn't change existing Strategies.

<img src="https://docs-media.lodestone.pm/settings/settings-07-v1.png" alt="Settings, Modules, Strategy: the Strategy Model setting, "How do you define strategy?", with Top Down selected and Bottom Up as the other choice." width="570" height="220">

---

## Configuring Object Types (Taxonomy)

*Admin only.*

The Taxonomy tab lets you define the object types available in your workspace — such as Epics, Bugs, or Tasks — in addition to the built-in Feature type.

![Settings, Taxonomy: the object types table with Goal marked Top tier, and the Top-tier Object Type setting showing Goal (GOAL).](https://docs-media.lodestone.pm/goals/goals-07-v1.png)

### Creating a new object type

1. Go to Settings > Taxonomy.
2. Click **Add Type**.
3. Enter a **Name** (e.g. "Epic") and a **Prefix** of 2–8 uppercase letters (e.g. "EPIC"). The prefix is used to generate typed IDs like EPIC-001.
4. Optionally configure **Allowed Parent Types** and **Allowed Child Types** to define valid hierarchy relationships for this type.
5. Save. The new type is immediately available for assignment in the Backlog.

> **Note:** The prefix cannot be changed after items have been assigned this type, as doing so would invalidate existing typed IDs. Choose prefixes deliberately.

### Renaming an object type

Type names can be updated at any time from Settings > Taxonomy without affecting typed IDs — the prefix and sequential counter remain stable regardless of the display name.

### Deleting an object type

Deleting a type requires reassigning all items currently using it. The delete dialog lists the number of items affected and prompts you to choose a replacement type. Items are reassigned before the type is removed.

### Setting the top-tier type

The top-tier type represents the highest level in your hierarchy. To change it:

1. Go to Settings > Taxonomy.
2. Use the **Top-Tier Type** selector to choose the type that should sit at the top of your object hierarchy.
3. Save.

---

## Managing Integrations

Integration setup and configuration is covered in detail in the Integrations module guide. To access integration settings:

1. Go to Settings > Integrations.
2. Find the integration you want to connect or configure.

Currently available: Fireflies, Gong, Fathom, Granola, tl;dv, Zendesk, Freshdesk, Salesforce, JIRA, Asana, Amplitude, PostHog, and the Lodestone API & MCP. Only Admins can connect, configure, or disconnect integrations; Builders can view their status.

---

## Setting Up Multi-Factor Authentication

Multi-factor authentication (MFA) is a personal account setting — it applies to your individual login, not to the organization. MFA is available to all users regardless of role.

To access MFA settings, navigate to **Account > Multi-Factor Authentication** (this is separate from org-level Settings).

### TOTP (Authenticator App)

1. Select **Authenticator App**.
2. Scan the QR code displayed on screen with your authenticator app (such as Google Authenticator, Authy, or 1Password).
3. Enter the verification code from your app to confirm setup.

Once set up, you will be prompted to enter a code from your authenticator app on each login.

### SMS

1. Select **SMS**.
2. Enter your mobile phone number.
3. Enter the verification code sent to your phone to confirm setup.

Once set up, you will receive a text message with a verification code on each login.

---

## Setting Up Passkeys

Passkeys are a personal account setting — they apply to your individual login and are available to all users regardless of role. A passkey lets you sign in using your device's biometric sensor (fingerprint, face), PIN, or a hardware security key — no password required.

To access passkey settings, navigate to **Account > Passkeys** (separate from org-level Settings).

### Registering a passkey

1. Go to **Account > Passkeys**.
2. Optionally enter a name for the passkey (e.g. "MacBook Touch ID") to identify it later.
3. Click **Add Passkey**.
4. Follow your device's prompt to complete registration using your fingerprint, face, or PIN.

Once registered, you can sign in to Lodestone using the passkey instead of your password. When you next sign in from the same device, a "Continue with Passkey" button appears on the login page.

### Setting up a passkey from the login prompt

After signing in, Lodestone may show a one-time prompt to set up a passkey. You can click **Set up passkey** to register immediately, **Maybe later** to be prompted again next time, or **Don't ask again** to permanently dismiss the prompt.

### Removing a passkey

1. Go to **Account > Passkeys**.
2. Click the delete icon next to the passkey you want to remove.

Removing a passkey does not affect your password or other sign-in methods.

---

*Next: Advanced Features & Customization — using Settings strategically, custom evaluation frameworks, and organizational configuration tips.*
