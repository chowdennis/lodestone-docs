# Copilot — Troubleshooting & FAQs
*Common questions and what to do when things don't work as expected*

---

## Who can use Copilot?

All workspace members — both Admins and Builders — have access to Copilot. It is available from every page in Lodestone.

---

## Copilot created the wrong feature / took the wrong action. What do I do?

Copilot respects the same permissions as your account but does not have an undo button. If it creates something incorrectly, you can:
- Ask it to fix it: "Update that feature name to X" or "Change the status to Not Started"
- Navigate to the object directly and edit it manually in the normal UI

For anything Copilot cannot undo (like a mistaken creation you want removed), delete the object from the standard backlog or roadmap UI.

---

## Copilot isn't finding the right feature when I ask it to act on one.

Copilot searches by the words you use, in any order, and understands keys with or without leading zeros (FEAT-7 finds FEAT-007). If several features could match, it lists them with their keys and asks which one you mean. The most reliable way to reference a specific feature is to use its feature key (e.g. FEAT-007) instead of a partial name.

You can ask Copilot to list features first: "List features with 'auth' in the name" — then use the key from the results in your next instruction.

---

## Copilot answered my question incorrectly or gave outdated information.

Copilot's answers about Lodestone come from the help pages on docs.lodestone.pm, which Copilot rereads daily. When it answers from a help page, it ends with a link to that page. If you receive incorrect information about Lodestone:

- Try rephrasing the question
- Open the linked help page and check the details there
- If a feature changed very recently, Copilot may pick up the updated help page a day later

For questions about your own workspace data (features, roadmaps, etc.), Copilot reads live from your workspace when it acts or looks things up, so that information is current.

---

## I asked Copilot to do something but it just answered my question instead.

Copilot classifies intent based on your message. If your request reads more like a question than an instruction, it defaults to Chatbot mode. A how-to question such as "How do I create a goal?" always gets an explanation rather than the action; Copilot may offer to do it for you.

Try rephrasing as a clear instruction:

- Instead of: "Can you make a feature called SSO?"
- Try: "Create a feature called SSO"

- Instead of: "Is there a way to add this to my roadmap?"
- Try: "Add this feature to my Q3 Roadmap"

---

## Copilot is returning a rate limit error.

Copilot shares a per-user rate limit with the other changes you make in Lodestone. Wait the number of seconds it gives and try again. This resolves automatically — no page reload is needed.

---

## I lost my conversation history. What happened?

Conversations are stored in your browser, not on Lodestone's servers, separately for each workspace. When you switch workspace, Copilot shows that workspace's chats; switch back to see the others again. Each one is kept for 24 hours after its last message, and you can keep up to three at a time in each workspace (one per tab in the panel). Closing a chat's tab deletes it straight away, and signing out clears the chats of every workspace. Chats saved before Copilot kept them per workspace were cleared once, because they couldn't be matched to a workspace. Once a conversation expires, it is gone — it is not recoverable from the server. Starting a fresh conversation is the only option.

This is intentional: conversation history is session context, not a permanent record. Use Copilot for in-the-moment tasks, not as a log of past actions.

<img src="https://docs-media.lodestone.pm/copilot/copilot-08-v1.png" alt="The Copilot panel reopened after a page reload, still showing the earlier question about Actual and Forecast and its answer." width="410" height="508">

---

## Can Copilot access my quotes, evaluation scores, or financial models?

Not currently. Copilot's workspace access is limited to backlog items (name, key, status, description and tags), object types and parent links, goals, roadmaps, releases and strategies. It does not have access to customer quotes, RICE scores, custom evaluation fields, or Financial Forecast data.

If you need to act on those objects, use the relevant module directly.

---

## Can Copilot take actions in JIRA or other external tools?

Not directly. Copilot operates within Lodestone and does not use external tools, even if you have integrations connected (JIRA, Gong, Fireflies, etc.).

With JIRA two-way sync (webhooks) turned on, though, Copilot's changes reach JIRA the same way Backlog changes do:

- An item Copilot creates becomes a JIRA issue if its type has **Send new items to Jira** turned on in `Settings > Taxonomy`.
- Copilot's edits to an item that's linked to a JIRA issue update that issue.

Without webhooks, nothing Copilot does is sent to JIRA. See [Integrations — How-tos & Workflows](./integrations-02-how-tos-and-workflows) for setting up JIRA.

---

## Copilot said it couldn't complete an action.

When an action fails, Copilot first tries another way, for example by looking the item up by name. If it still can't finish, it tells you what failed and gives a request ID. Check the item and your wording, then try again. If the problem continues, send the request ID to support.

---

## I asked Copilot to generate a document, but my existing document didn't change.

Copilot only fills document types that are empty, and never replaces a document that already has content. To refresh an existing document, open it on the feature and regenerate it there (see [Regenerating a Document](./documents-02-how-tos-and-workflows#regenerating-a-document)).

---

## Copilot didn't archive, unlink or rewrite something straight away.

Archiving an item, unlinking it from a parent, and replacing a name, description or notes that already have text are not done straight away, so that nothing you already have is changed by mistake. Everything else, including creating items, changing a status and filling in an empty field, happens immediately.

---

## Does Copilot delete things?

Copilot cannot delete features, roadmaps, releases, or any other objects. If you ask it to delete something, it may offer to archive it instead. Delete it yourself from the Backlog if you need to.

---

## Is there a limit to what I can create through Copilot?

No separate limit applies to objects created through Copilot. The same workspace limits that apply to your account apply regardless of how objects are created.

---
