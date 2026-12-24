# Copilot — Overview & Concepts
*What it is, how it works, and what it can do for you*

---

## What Is Copilot?

Copilot is Lodestone's built-in AI assistant. It's accessible from anywhere in the platform through the **Copilot** button in the left-hand navigation, or the round Copilot button in the bottom-right corner of every page. It helps you in two ways: answering questions about Lodestone and product management, and taking actions directly in your workspace — creating features, building roadmaps, generating documents — on your behalf.

Copilot is not a general-purpose chatbot. It knows your workspace, understands Lodestone's modules, and can act on your data. The difference from a typical AI chat tool is that Copilot is wired into the platform — it can see your features, your roadmaps, your releases, and it can make changes when you ask it to.

---

## How to Access Copilot

Click **Copilot** in the left-hand navigation. A chat panel opens on top of the current page. You can close it at any time with the **×** in its header and return to whatever you were doing — the panel is non-destructive and doesn't navigate away from your current view.

Type your question, or click the microphone to speak it.

Copilot is available from every module in Lodestone. You don't need to navigate to a special page to use it.

![The Lodestone Copilot panel open over the Backlog, with the greeting How can I help you with Lodestone? and an empty message box.](https://docs-media.lodestone.pm/copilot/copilot-01-v1.png)

---

## Two Modes

Copilot automatically detects what kind of help you need and routes your message to the appropriate mode. You don't choose the mode manually.

### Chatbot Mode
Used when you ask a question or want to learn something.

- "How does the RICE scoring framework work?"
- "What's the difference between a Roadmap and a Strategy?"
- "How do I connect Gong to Lodestone?"
- "What should I include in a PRD?"

In Chatbot mode, Copilot draws from Lodestone's help pages (the pages on this site, docs.lodestone.pm) and product management best practices (RICE, user stories, frameworks, templates) plus a few matching items from your workspace, to give you contextual answers. When an answer comes from a help page, Copilot ends it with a link to that page.

A question about how to do something is answered in Chatbot mode, even when it names an action. "How do I create a goal?" gets an explanation, not a new goal.

<video src="https://docs-media.lodestone.pm/copilot/copilot-02-v1.mp4" poster="https://docs-media.lodestone.pm/copilot/copilot-02-poster-v1.jpg" width="410" height="508" autoplay muted loop playsinline controls preload="metadata" aria-label="Asking Copilot what the difference is between Actual and Forecast on a release board; after a short wait it explains that Actual shows real progress and Forecast lets you try out moves that are not saved."></video>

### Agentic Mode
Used when you ask Copilot to do something.

- "Create a feature called Single Sign-On"
- "Add that feature to my Q3 Roadmap"
- "Generate a PRD for the SSO feature"
- "Show me all features that are In Progress"
- "Create a release called v2.1"

In Agentic mode, Copilot uses tools connected to your workspace to carry out the requested action. It replies with a summary of what it did, formatted with bold text, lists and links. All actions respect your current role and permissions — Copilot cannot do things you couldn't do yourself.

Copilot carries out most actions straight away, including creating items, changing a status and filling in an empty field, so check your wording before you send an instruction that changes things. Three actions are not carried out straight away: archiving an item, unlinking an item from a parent, and replacing a name, description or notes that already have text.

If something goes wrong while Copilot is acting, it tries another way (for example, looking the item up by name) or tells you what failed. It doesn't reply "Done" when nothing was done.

<video src="https://docs-media.lodestone.pm/copilot/copilot-03-v1.mp4" poster="https://docs-media.lodestone.pm/copilot/copilot-03-poster-v1.jpg" width="410" height="508" autoplay muted loop playsinline controls preload="metadata" aria-label="Asking Copilot which features are on the Fernhill Next-Phase Roadmap; Copilot lists the eight features with their IDs, grouped by theme."></video>

---

## What Copilot Can Do

### Questions and guidance (Chatbot mode)
- Explain any Lodestone feature or concept
- Answer product management questions (frameworks, best practices, templates)
- Help you understand the difference between modules or decide which to use

### Actions on your workspace (Agentic mode)
| Action | Example |
|---|---|
| List backlog items | "Show me all features with status In Progress" |
| Create a feature | "Create a feature called Offline Mode" |
| Update a feature | "Set the SSO feature to In Progress" |
| Create a Roadmap | "Create a roadmap called Q4 2026" |
| Add a feature to a Roadmap | "Add SSO to the Q4 roadmap" |
| Add a feature to a Release | "Add FEAT-12 to the v2.1 release" |
| Find backlog items by tag | "List features tagged mobile" |
| List Roadmaps | "What roadmaps do I have?" |
| Create a Release | "Create a release called v2.1" |
| List Releases | "What releases do I have?" |
| Create a Strategy | "Create a strategy called Platform 2027" |
| List Strategies | "Show me my strategies" |
| Generate documents | "Generate a PRD for the SSO feature" |
| List or create Goals | "List my goals" / "Create a goal called Platform Stability" |
| Update a Goal | "Update the description of GOAL-003 to say it covers EMEA expansion" |
| View Goal downstream impact | "What's connected to GOAL-001?" |
| Add or remove a parent link | "Make FEAT-012 a child of GOAL-002" / "Remove GOAL-001 as a parent of FEAT-005" |
| Archive an object | "Archive the SSO feature" |
| Restore an archived object | "Restore FEAT-042" |

---

## What Copilot Cannot Do

Copilot works within the same permissions you have. It cannot:

- Access data in other organizations you are not a member of
- **Permanently delete** features, roadmaps, or other objects — it can **archive** them (reversible), but not delete them outright
- Act directly in JIRA, Gong, or other external tools (when JIRA two-way sync is on, items it creates or edits reach JIRA the same way Backlog items do; see the Troubleshooting page)
- Access or reference quotes, evaluation scores, or financial models in responses (it reads backlog items and planning objects, not all sub-objects)
- Replace a document that already has content (regenerate it yourself on the Documents page)

---

## Conversation Persistence

Copilot remembers the context of your current conversation as you chat — you can refer back to things earlier in the exchange ("do that again", "now add it to the roadmap we just created") and Copilot will understand. Conversations are kept in this browser, separately for each workspace, so they're still there after a page reload. When you switch workspace, Copilot shows that workspace's chats. See the Troubleshooting page for how long they last.

---

*Next: How-tos & Workflows — using Copilot effectively for common tasks.*
