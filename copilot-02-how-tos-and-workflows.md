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

Copilot draws from the Lodestone knowledge base to answer accurately. If you get an incomplete answer, try rephrasing or asking a follow-up — Copilot maintains the context of your conversation within the session.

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

### Updating a Feature
> "Set the SSO feature to Completed"  
> "Update the description of FEAT-007 to say it handles OAuth 2.0 flows"

### Adding a Feature to a Roadmap
> "Add the SSO feature to the Q3 roadmap"

If Copilot needs to find the right feature or roadmap, it will search your workspace automatically. If several items match (for example, two features with similar names), it may list them, ask which one you mean, or pick one. Use the full name or the key to be sure.

Asking twice adds the feature to the roadmap twice.

### Generating Documents for a Feature
> "Generate a PRD for the SSO feature"  
> "Create user stories for FEAT-012"  
> "Write an Opportunity Canvas for the mobile app feature"

Copilot finds the feature and writes the document, which then appears on the feature's detail page. The feature needs a description first, and generating replaces any existing document of the same type.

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

Copilot can add and remove parent/child relationships between objects. It accepts keys exactly as they appear in Lodestone (like FEAT-012 or GOAL-002) and finds the object for you. It will confirm whether the relationship was added or removed and describe the resulting hierarchy.

### Archiving and Restoring Objects

> "Archive the SSO feature"  
> "Archive FEAT-033"  
> "Restore FEAT-042"

Archiving hides an object from the active Backlog without deleting it. The object is preserved and can be restored at any time. Copilot will confirm whether the operation changed the object's state.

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

If Copilot can't find the object you mean, it says so. If several objects match, it may list them, ask which one you mean, or pick one. If it can't complete an action due to a permission issue or missing data, it will tell you what's needed.

If the response doesn't seem right, try being more specific — including a feature key (like FEAT-007) or a full name is more reliable than a partial name when multiple similar items exist.

---

*Next: Advanced Features & Customization — getting the most from Copilot, rate limits, and using Copilot alongside other modules.*
