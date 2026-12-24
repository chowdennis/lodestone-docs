# Copilot — Advanced & Customization
*Getting the most from Copilot, rate limits, and workflow integration*

---

## How Intent Classification Works

Copilot automatically decides whether to treat your message as a question (Chatbot mode) or an action request (Agentic mode). You never need to switch modes manually.

An AI check reads your message and the last few messages before it, and decides whether answering needs your workspace data or an action (Agentic mode) or is a general question (Chatbot mode). A question about how to do something ("How do I create a goal?") is treated as a question even when it names an action, so Copilot explains rather than acts.

If a message is ambiguous, Copilot defaults to Chatbot mode and responds conversationally. You can always rephrase as an instruction if you wanted an action.

---

## Using Context Within a Conversation

Copilot maintains the context of your current conversation — everything in the open chat. This makes follow-up instructions natural:

- After searching for features, you can say "update the first one to In Progress" without re-specifying which feature
- After creating a feature, you can say "now add it to my Q3 roadmap" and Copilot knows what "it" refers to
- After listing a roadmap's features, you can ask "which of those are in the Trip expenses theme?" and Copilot answers from its previous reply

To keep Copilot on track during complex multi-step tasks, complete one logical sequence in one conversation before starting something entirely different.

<img src="https://docs-media.lodestone.pm/copilot/copilot-07-v1.png" alt="A follow-up question, Which of those are in the Trip expenses theme?, answered from the previous reply: Per diem calculation and Trip expense bundling." width="410" height="508">

---

## Giving Copilot Enough Context

Agentic mode is most reliable when your workspace objects have clear, descriptive names. If you have three features with similar names, Copilot may ask you to confirm which one you mean. Using the feature key (e.g. FEAT-012, or FEAT-12 without the leading zero) is always unambiguous.

**More reliable:**
> "Update FEAT-012 to Completed"  
> "Generate a PRD for the feature called Single Sign-On"

**Less reliable:**
> "Update the login feature" (if multiple features have "login" in the name)

---

## Rate Limits

Copilot shares a per-user rate limit with the other changes you make in Lodestone. If you hit it, Copilot replies that the rate limit was exceeded and how many seconds to wait. Wait a short time and then continue. There is no need to reload the page.

---

## What Copilot Knows About Your Workspace

In Agentic mode, Copilot can access:
- Your backlog items: name, key, status, description and tags
- Your configured object types (for example Feature, Epic, Bug)
- Parent and child relationships between objects
- Your goals: name, description, and the objects, roadmaps, releases, and strategies linked to them
- Your active roadmaps: name and the items on them
- Your releases: name and status
- Your strategies: name

It does not currently have access to:
- Customer quotes attached to features
- Evaluation scores or RICE/custom field values
- Financial Forecast models or assumptions
- Bento Grids or export history
- Discovery: Extracts, trends, Usage Analytics, Synthesis, or Competitive Intelligence reports

Copilot cannot regenerate Discovery trends or Synthesis. These actions are available to AI assistants connected through MCP. See the Lodestone API & MCP guide.

This means Copilot is best used for structural and workflow tasks — creating, organizing, and updating objects — rather than analytical tasks that depend on scores or evidence.

---

## Using Copilot Alongside Other Modules

Copilot works best as an accelerator for tasks you'd otherwise do manually. Common patterns:

**Rapid feature capture:** When you're in a meeting and ideas are coming fast, open Copilot and dictate features by name. "Create a feature called X, create a feature called Y..." — then organize and score them in the backlog afterward.

**Post-extract action:** After reviewing Extracts, instead of navigating to each feature to generate a PRD, ask Copilot: "Generate PRDs for all features related to onboarding." (Copilot finds features by words in their name or description and may not reach all of them in one message; check the list it reports.)

**Roadmap assembly:** Create a new Roadmap and add multiple features to it in a single conversation, then open the Roadmap to review and organize the hierarchy visually.

**Document generation in bulk:** Rather than opening each feature detail page to generate documents, ask Copilot to generate them for specific features by name or key. Copilot fills only the document types that are still empty, so it's safe to ask for a set of documents on features that already have some of them.

**Release planning:** Ask Copilot to add features to a release ("Add FEAT-012 and FEAT-015 to v2.1"), then open the release board to arrange them.

---

*Next: Troubleshooting & FAQs — what to do when Copilot doesn't behave as expected.*
