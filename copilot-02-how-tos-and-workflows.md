# Copilot — How-tos & Workflows
*Step-by-step guides for using Copilot effectively*

---

## Opening Copilot

1. Click **Copilot** in the left-hand navigation bar.
2. The Copilot chat panel opens over your current page.
3. Type your message and press Enter (or click the send button). Press Shift+Enter for a new line.

To close Copilot, click the **×** in the panel's header, or the round Copilot button in the bottom-right corner. Your current page is unaffected.

---

## Asking Questions About Lodestone

Use plain language. You don't need to use special commands.

**Examples:**
- "How do I set up the Gong integration?"
- "What's the difference between Actual and Forecast mode in a Release?"
- "When should I use Top-Down vs Bottom-Up Strategy?"

Copilot answers from Lodestone's help pages, the same pages you're reading on docs.lodestone.pm, and ends a how-to answer with a link to the page it used (up to two pages). If you get an incomplete answer, try rephrasing or asking a follow-up — Copilot maintains the context of your conversation within the session.

Asking how to do something doesn't make Copilot do it. "How do I create a goal?" gets an explanation of the steps, and Copilot may offer to do it for you. To have Copilot act, phrase it as an instruction (see below).

---

## Asking Questions About Product Management

Copilot also knows product management frameworks and best practices. Ask it anything you'd ask a senior PM or a PM handbook.

**Examples:**
- "Explain the RICE prioritization framework"
- "What should a good PRD include?"
- "How do I run a Buy-a-Feature workshop?"
- "What's the difference between an OKR and a strategic initiative?"

---

## Taking Actions in Your Workspace

When you want Copilot to do something for you, phrase it as an instruction.

### Creating a Feature
> "Create a feature called API Rate Limiting"

Copilot creates the feature in your backlog and confirms its name and key. It's a Feature with status Not Started; set its value, effort and tags in the Backlog.

<video src="https://docs-media.lodestone.pm/copilot/copilot-04-v1.mp4" poster="https://docs-media.lodestone.pm/copilot/copilot-04-poster-v1.jpg" width="410" height="508" autoplay muted loop playsinline controls preload="metadata" aria-label="Asking Copilot to create a feature called Recurring expense templates with a description; Copilot confirms it created FEAT-046, Not Started."></video>

![The Backlog after Copilot created the feature: FEAT-046 Recurring expense templates, a Feature, Not Started, created 2026-12-01, listed above FEAT-045 Reimbursement Payment Tracker.](https://docs-media.lodestone.pm/copilot/copilot-04b-v1.png)

### Finding Features
> "Show me all In Progress features"  
> "List features with 'auth' in the name"  
> "List features tagged mobile"

Copilot searches by the words you use, in any order, and lists the best matches first. Keys work with or without leading zeros: FEAT-3 finds FEAT-003. Tags match in any capitalization.

### Updating a Feature
> "Set the SSO feature to Completed"  
> "Update the description of FEAT-007 to say it handles OAuth 2.0 flows"

Status changes, and filling in a description or notes that are empty, happen straight away. Replacing a name, description or notes that already have text is not done straight away (see [Agentic Mode](./copilot-01-overview-and-concepts#agentic-mode)).

### Adding a Feature to a Roadmap
> "Add the SSO feature to the Q3 roadmap"

If Copilot needs to find the right feature or roadmap, it will search your workspace automatically. If several items match (for example, two features with similar names), it lists them with their keys and asks which one you mean before changing anything.

If the feature is already on the roadmap, Copilot tells you so instead of adding it a second time.

### Adding a Feature to a Release
> "Add FEAT-012 to the v2.1 release"

Copilot finds the feature and the release and adds the feature to the release plan. If the feature is already in that release, Copilot tells you so instead of adding it again. Open the release board to move it where you want it.

### Generating Documents for a Feature
> "Generate a PRD for the SSO feature"  
> "Create user stories for FEAT-012"  
> "Write an Opportunity Canvas for the mobile app feature"

Copilot finds the feature and writes the document, which then appears in the feature's Documents. The feature needs a description first.

Copilot only fills document types that are empty. It never replaces a document that already has content: if you ask for one that exists, Copilot leaves it as it is. To refresh an existing document, regenerate it yourself (see [Regenerating a Document](./documents-02-how-tos-and-workflows#regenerating-a-document)).

### Creating Roadmaps, Releases, and Strategies
> "Create a roadmap called 2027 Vision"  
> "Create a release called v3.0"  
> "Create a strategy named Platform Expansion"

Copilot creates the object and confirms its name.

### Managing Goals

> "List my goals"  
> "Create a goal called Platform Reliability"  
> "Update GOAL-003's description to say it focuses on EMEA expansion"  
> "What's connected to GOAL-001?"

Copilot can list, create, and update Goals. The downstream query ("What's connected to…") shows which objects, roadmaps, releases, and strategies are linked to a Goal — useful for quickly understanding a Goal's scope without navigating to the Goals module.

### Managing Object Hierarchy

> "Make FEAT-012 a child of GOAL-002"  
> "Add EPIC-004 as a parent of FEAT-007"  
> "Remove GOAL-001 as a parent of FEAT-005"

Copilot can add and remove parent/child relationships between objects. It accepts keys as they appear in Lodestone (like FEAT-012 or GOAL-002), or without the leading zeros (FEAT-12), and finds the object for you. Adding a parent happens straight away, and Copilot describes the resulting hierarchy. Removing a parent is not done straight away (see [Agentic Mode](./copilot-01-overview-and-concepts#agentic-mode)).

### Archiving and Restoring Objects

> "Archive the SSO feature"  
> "Archive FEAT-033"  
> "Restore FEAT-042"

Archiving hides an object from the active Backlog, roadmaps and releases without deleting it. The object is preserved and can be restored at any time. Restoring happens straight away. Archiving is not done straight away (see [Agentic Mode](./copilot-01-overview-and-concepts#agentic-mode)).

Copilot can't delete objects. If you ask it to delete something, it may offer to archive it instead; delete it yourself from the Backlog if you need to.

### Regenerating Discovery Trends and Synthesis

The in-app Copilot cannot regenerate Discovery trends or Synthesis. To do this
from an AI assistant, connect it to Lodestone through MCP, which can regenerate
trends and Synthesis for your organization. See the Lodestone API & MCP guide
for setup and the available actions.

To regenerate them inside Lodestone, open **Discovery > Extracts** and select
**Regenerate Trends**, or open **Discovery > Synthesis** and select
**Generate Synthesis**.

---

## Chaining Actions in One Conversation

Because Copilot remembers the context of your conversation, you can chain actions without repeating yourself.

**Example sequence:**
1. "Create a feature called Dark Mode with the description: Let users switch Lodestone to a dark colour scheme."
2. "Add it to the Q4 roadmap"
3. "Generate an Opportunity Canvas for it"
4. "Now set its status to In Progress"

Each follow-up builds on the conversation so far, so you don't need to name the feature again. If Copilot picks the wrong item, name it in full or use its key.

---

## What Happens When Copilot Isn't Sure

If Copilot can't find the object you mean, it says so. If several objects match, it lists them with their keys and asks which one you mean. If an action fails, Copilot tries another way (for example, looking the item up by name) or tells you what failed, with a request ID you can give support. If it can't complete an action due to a permission issue or missing data, it will tell you what's needed.

If the response doesn't seem right, try being more specific — including a feature key (like FEAT-007) or a full name is more reliable than a partial name when multiple similar items exist.

---

*Next: Advanced Features & Customization — getting the most from Copilot, rate limits, and using Copilot alongside other modules.*
