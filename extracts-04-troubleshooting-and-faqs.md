# Extracts — Troubleshooting & FAQs
*Common issues, edge cases, and answers to frequent questions*

---

## Frequently Asked Questions

### What file format does my transcript need to be in?

Transcripts must be uploaded as files — there is no paste field. You can upload text (.txt), PDF, Word (.docx), CSV and JSON files, several at once. Audio and video files are not supported; these need to be transcribed first by a recording platform (such as Fireflies or Gong) before being brought into Lodestone. Competitive Intelligence reports can also be sent to Extracts with **From Competitor Reports** on the **All Extracts** tab — no file upload required for those.

### How long does analysis take after I upload a transcript?

Processing time varies depending on the length of the transcript; long transcripts can take a few minutes. Follow its progress in the **Recent analyses** list on the **All Extracts** tab, which shows each analysis as it runs (for example "Section 3 of 8") and how many Extracts it found when it finishes.

### Can I leave the page while a transcript is being analyzed?

Yes. Analysis runs in the background, so once it has started you can leave the page or close the tab, and its Extracts appear when it finishes. The page only needs to stay open for the moment it takes to read your files and start the analysis. If you try to leave during that step, Lodestone asks first (**Analysis still running**), because leaving then means the transcript isn't analyzed.

### Why does it say only part of my transcript was analyzed?

One analysis covers up to 500,000 characters (about 80,000 words). When a file, a set of files uploaded together, or an imported call is longer, only the first part is analyzed, and Lodestone says how much. Split the transcript and upload the remaining part separately to cover the rest.

### Can I edit an Extract before promoting it to my backlog?

No. Extracts are not editable before promotion. The AI-generated Feature Name and Description carry over as-is when you add an Extract to the backlog. If you want to refine them, add the Extract to the backlog first and then edit the Feature from the Feature Detail page.

### Can I recover a deleted Extract?

No. Lodestone asks you to confirm before deleting an Extract, but once deleted it is gone permanently — there is no undo, no recycle bin, and no recovery path. If the idea matters, you'll need to create it manually as a Feature in the backlog.

### Do Extracts automatically get added to my backlog?

No. Every Extract requires an explicit decision. Nothing moves to your backlog without you actively choosing to add it. This is intentional — it keeps your backlog clean and ensures every Feature in it has been consciously reviewed.

### What happens to the transcript after Extracts are generated?

The original transcript is not kept in Lodestone after the analysis finishes. Only the generated Extracts and their quotes are kept. If you need to refer back to the source transcript, you'll find it in the platform you uploaded or imported it from (e.g. Fireflies or Gong).

### Can multiple team members review the same set of Extracts?

Yes. Extracts are visible to all workspace members, not just the user who uploaded the transcript. Any member can add an Extract to the backlog or delete it. The **Recent analyses** list also shows analyses started by anyone in the workspace, with who started each one.

### Can I delete Extracts or quotes from an AI client connected through MCP?

No. Extracts and quotes can only be deleted in the Lodestone app. See [API & MCP](./api-01-overview-and-concepts) for what an MCP-connected AI client can do with Extracts.

### The AI surfaced a lot of irrelevant Extracts. Is something wrong?

No. The AI is designed to surface everything that might represent an opportunity — noise is expected and intentional. Its job is comprehensive signal capture, not pre-filtering. Your job is to review and decide what matters. Delete the irrelevant ones and keep what's useful.

---

## Common Issues

### I uploaded a transcript but no Extracts appeared

A few things to check:

- Make sure the transcript is in a supported file format
- Check that the transcript contains substantive content — very short or sparse transcripts may not produce Extracts
- Check the transcript's entry in **Recent analyses** — if it says **Waiting to start** or **Analyzing**, the analysis is still in progress. Its Extracts appear when it finishes.
- Check the **Keyword Filter** on the **All Extracts** tab. When keywords are set, the AI only extracts features that mention those terms. Remove keywords that are too narrow and try again.
- If the entry says **Failed** or **Partly done**, see the next section.
- If you left the page while Lodestone was still reading your files or starting the analysis, the transcript wasn't analyzed. Upload it again.

### What do the statuses in Recent analyses mean?

Each analysis in the **Recent analyses** list on the **All Extracts** tab shows one of these statuses:

| Status | What it means |
|---|---|
| **Waiting to start** / **Analyzing** | The analysis is queued or running. While it runs, the entry shows which section it's on, for example "Section 3 of 8". |
| **Done** | Analysis finished and says how many Extracts it found. Select **Review N extracts** to see just those. If it says "No extracts found in this transcript," the AI read the transcript but found no product ideas. Try a different file or check the content. If you use the Keyword Filter, check that your keywords are not too narrow. |
| **Partly done** | Long transcripts are analyzed in sections. Some sections could not be analyzed, but the Extracts found in the others are saved. The entry says how many sections failed and why. |
| **Failed** | No section could be analyzed. The entry gives the reason (see below). |

The list shows analyses from the last 3 days. Older ones drop off the list, but their Extracts stay.

Common reasons shown with **Partly done** or **Failed**:

| Reason | What to do |
|---|---|
| "The AI service is busy. Please wait a minute and try again." | Wait a minute, then upload the transcript again. |
| "The AI's answer was too long and got cut off. Please try again." | Try again. If it keeps happening, split the transcript into smaller files. |
| "The AI's reply couldn't be read as feature suggestions." | Try again. This is usually temporary. |
| "This part of the transcript is too long for the AI to read. Try a shorter file." | Split the transcript into smaller files. |
| "The analysis was interrupted several times and has stopped. Please upload the transcript again." | Upload or import the transcript again. |
| "The AI service has reached its usage limit. Please contact support." | Contact Lodestone support. Retrying does not help. |
| "The AI model used for extraction is unavailable. Please contact support." | Contact Lodestone support. |
| "The AI service rejected our credentials. Please contact support." | Contact Lodestone support. |
| "Something went wrong while analyzing the transcript." or "The AI service returned an error. Please try again." | Try again. If it persists, contact support. |

Lodestone retries temporary problems automatically before showing a message. Problems that retrying cannot fix, like a usage limit, stop the analysis straight away.

### The Add to Backlog dialog says "AI suggestions aren't available right now"

Lodestone couldn't load the AI's type and goal suggestions. The message gives the reason. You can still add the Extracts: choose a **Type** and, optionally, a **Parent goal** for each one yourself, then select **Add to Backlog**. If it says "Couldn't search for a matching goal," only the goal match failed; pick a goal yourself if the Extract belongs under one.

### Trends says "Not enough data yet"

Trends need at least three Extracts that aren't in a trend yet. The message says how many you have. Add more Extracts in **All Extracts**, then select **Generate Trends**.

### My Extracts don't reflect what was actually discussed in the meeting

This usually comes down to transcript quality. If the transcription itself contains errors, missing segments, or unclear speaker attribution, the Extracts will reflect those gaps. Try using a higher-quality transcript source if available.

It's also worth remembering that the AI surfaces ideas based on what appears in the text — if something important was said but didn't make it into the transcript clearly, it won't appear as an Extract.

### I accidentally deleted an Extract I wanted to keep

There is no recovery path. Deleted Extracts can't be recovered, even though Lodestone asks you to confirm each delete. **Delete Selected** on the **All Extracts** tab deletes without asking, so check your selection first. You'll need to create the Feature manually from the backlog. Going forward, take a moment to read each Extract carefully before deleting — the action is irreversible.

### I can't see Extracts in the navigation

Extracts now lives inside **Discovery**. Select **Discovery** in the left-hand navigation; the Extracts room opens first. There is no longer a separate Extracts item in the navigation.

If **Discovery** is missing from your navigation, Discovery is not enabled for your organization. Extracts, Competitive Intel, Usage Analytics, and Synthesis are all unavailable, and links to them show a "Not Found" page. Contact your Lodestone administrator if you expect access.

### Fireflies or Gong transcripts aren't appearing in the import list

If you can't see meetings when trying to import from Fireflies or Gong:

**Fireflies:**
- Confirm the Fireflies integration is connected in Settings > Integrations
- Check that the meeting exists in your Fireflies account and the transcript has been generated there first
- Try disconnecting and reconnecting the integration if the issue persists
- To pull in new meetings without waiting for Auto Sync, an Admin can select **Sync** on the Fireflies card in Settings > Integrations (the same works for Fathom, Granola and tl;dv). It imports the meetings and creates Extracts even when Auto Sync is off. Builders can't use **Sync** in Settings.

**Gong:**
- Confirm the Gong integration is connected in Settings > Integrations
- Check that the accounts you selected during initial setup include the user whose calls you're looking for — if a colleague's calls aren't visible, their account may not have been selected during setup
- To change which accounts are included, revisit the Gong integration settings

---

*This is version 1 of the Extracts documentation, based on the Lodestone knowledge base from early 2025, updated with confirmed platform behavior.*
