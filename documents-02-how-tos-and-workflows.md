# Documents — How-tos & Workflows
*Step-by-step guides for the most common Document workflows*

---

## Generating a Document with AI

AI generation is the fastest way to produce a Document. Lodestone uses the Feature Name, Feature Description, and your Organization Description from Settings to produce a structured first draft.

1. Open the Feature Detail page by clicking a Feature name in the backlog.
2. Click the tab for the document type you want, for example **Product Requirements Document**, **Opportunity Canvas** or **User Stories**. Emails, blog posts and social posts are on the **Announcements** tab.
3. Click **Generate Draft**.
4. Review the output — all content is fully editable from this point forward.

> **Tip:** The richness of your Feature Description has a direct impact on output quality. A one-sentence description produces a generic draft. A well-written paragraph that explains the problem, the user, and the intended outcome produces a significantly more useful starting point.

---

## Writing a Document Manually

If you prefer to write from scratch rather than generate with AI, you can do that too.

1. Open the Feature Detail page.
2. Click the tab for the document type.
3. Click into the empty editor, which shows a placeholder such as "User Stories for this feature", and start typing. It saves as you type.

![An empty User Stories document with the formatting toolbar and the placeholder 'User Stories for this feature'.](https://docs-media.lodestone.pm/documents/documents-05-v1.png)

Manual and AI-generated documents are identical once created — both are fully editable going forward.

---

## Editing a Document

All Documents are editable at any time, regardless of how they were created.

1. Open the Feature Detail page.
2. Click the Document's tab.
3. Click into the text.
4. Use the formatting toolbar to apply bold, italic, headings, lists, and other formatting.
5. Edit content directly in the editor.

There is no publish or approval step — edits are saved as you work. Opening a Document, or switching from one Document tab to another, doesn't save anything; a Document is saved only when you change it.

> **Important:** Don't navigate away while a Document is still generating. Lodestone saves the Document as soon as generation completes, but if you leave the page mid-generation, you'll return to a blank document as if the generation never happened. Wait for generation to finish before navigating elsewhere.

---

## Regenerating a Document

If you've updated a Feature Description and want to refresh a Document's content, you can regenerate it.

> **Warning:** Regenerating a Document immediately overwrites the existing content with no warning prompt and no way to recover the previous version. If you've made edits you want to keep, copy them elsewhere before regenerating. To change only part of a Document, use **Regenerate Selection** (below).

---

## Regenerating a Selected Passage

When only part of a Document needs work — a weak paragraph, a vague list of requirements, an off-tone sentence — you can regenerate just that part and keep everything else.

1. Open the Document in the editor.
2. Select the text you want to rewrite.
3. Click **Regenerate Selection** in the action bar at the bottom of the editor, next to **Generate Draft**.
4. Wait while the button shows **Regenerating...**. The editor is read-only until the new text is in place.

Lodestone rewrites the selected passage to fit the text around it, keeps its formatting (headings, lists, bold), and saves the Document right away. The rest of the Document doesn't change.

**Regenerate Selection** is available only while text is selected. It works on every Document type except the announcements on the **Announcements** tab.

> **Tip:** The rewrite is a substantial rework, not a light rephrase. If you only want a small wording change, edit the text directly.

If the rewrite fails, Lodestone shows "Could not regenerate the selected text. Please try again." and leaves your Document unchanged.

---

## Exporting a Document

Each Document except the Prototype has an **Export** button with three format options: PDF, Markdown, and Export as HTML. The Opportunity Canvas adds PowerPoint and Google Slides; the Prototype tab has links to Lovable, v0, Replit and Bolt instead. Use whichever format fits your destination.

<img src="https://docs-media.lodestone.pm/documents/documents-07-v1.png" alt="A document's Export menu open, listing PDF, Markdown and Export as HTML." width="204" height="144">

### PDF

1. Open the Feature Detail page.
2. Click the Document's tab.
3. Click the **Export** button and select **PDF**.
4. The PDF downloads immediately, ready to share.

### Markdown

1. Open the Feature Detail page.
2. Click the Document's tab.
3. Click the **Export** button and select **Markdown**.
4. A `.md` file downloads, containing the document content in Markdown format.

Markdown exports are useful for pasting into Notion, Confluence, GitHub, or any other Markdown-friendly tool.

### HTML (shareable link)

1. Open the Feature Detail page.
2. Click the Document's tab.
3. Click the **Export** button and select **Export as HTML**.
4. Lodestone generates a responsive HTML snapshot and creates a shareable `/share/...` link.
5. Click **Copy last link** to copy the link, then share it with anyone — the recipient can view the document in a browser without logging in to Lodestone.

Unlike PDF and Markdown, the HTML export does not download a file — it produces a URL. **Export as HTML** is always available: each time you click it, Lodestone generates a new snapshot with a new URL, and **Copy last link** copies the most recent one for that Document. Previous links remain valid.

---

## Exporting an Opportunity Canvas as PowerPoint

The Opportunity Canvas has an additional export option beyond PDF.

1. Open the Feature Detail page.
2. Click the **Opportunity Canvas** tab.
3. Click **Export** and select **PPT**. **Google Slides** is also available, with a connected Google account.
4. The slide downloads as a single .pptx file.

This is especially useful when you want to include the canvas in a presentation without rebuilding it manually.

---

## Using Documents Across Different Audiences

Different document types are suited to different audiences. A few common patterns:

- **Aligning leadership or stakeholders** → Opportunity Canvas (exported as PDF or PPT)
- **Handing off to engineering** → PRD + User Stories
- **Preparing for QA** → UAT Test Plan
- **Announcing to customers** → Email or Blog (Announcements tab)
- **Supporting a launch** → Social posts (Announcements tab: LinkedIn, Twitter, Instagram)

There's no requirement to produce all document types for every Feature — generate what's useful for where the Feature is in its lifecycle.

---

## Documents per Feature

Each Feature supports one Document per type — for example, one PRD, one Opportunity Canvas, one Customer Email, and so on. You cannot create two Customer Emails for the same Feature.

If you need variations of the same document type, the recommended approach is to edit and iterate within the single document rather than maintaining separate copies.

---

*Next: Advanced Features & Customization — prompt customization, the Opportunity Canvas appendix, and tips for getting the most from AI generation.*
