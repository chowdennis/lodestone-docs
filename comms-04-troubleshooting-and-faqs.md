# Comms — Troubleshooting & FAQs

---

## The artifact I want isn't showing up in the picker

The artifact picker only shows artifacts that already exist in Lodestone. A few things to check:

- **Roadmaps and releases** must be created in the Roadmaps or Releases module before they can be included.
- **Documents** appear in the picker as individual document objects (PRDs, Opportunity Canvases, etc.) associated with Backlog items — they must be generated on a Feature before they appear here.
- **Archived objects** do not appear in the picker. If a roadmap or release was recently archived, restore it first to include it.
- **Builders** see all releases plus only the artifacts they created. **Empty documents** and **business cases** aren't listed.

If the artifact exists but still doesn't appear, try refreshing the new package page. The artifact list is loaded when the page opens.

![Step 1 of Create Comms Package, with the Fernhill roadmap, the 5.2 release and the three-year strategy ticked in the artifact list.](https://docs-media.lodestone.pm/comms/comms-02-v1.png)

---

## Recipients aren't receiving the email

A few possible causes:

- **Check spam or promotions folders.** Automated email from Lodestone may be filtered by some email clients, especially on first receipt.
- **Verify the email addresses.** Typos in the recipient list result in silent delivery failures — the package status shows as sent, but the address doesn't receive it. Lodestone doesn't show a package's addresses after it's created, so if you suspect a typo, cancel the package and create it again.
- **Check whether the package was paused.** A paused package does not send. Resume it; if its send time has already passed, it sends straight away. If Lodestone paused it, the reason shows under the package name.
- **One-time package already sent.** A package with **Sent** status has delivered and will not send again. Create a new package for the next communication.
- **Only some recipients got it.** If the email can't be sent to one address, Lodestone still sends it to the others. The Comms Package Center doesn't show which addresses failed, so check the address with the person who's missing it.

---

## I sent the package to the wrong recipients

For a one-time package that has already been sent, there is no recall mechanism — the email has been delivered. If the content was sensitive, inform the recipients directly.

For a recurring package that hasn't sent yet, cancel or pause it, then create a new package with the correct recipient list.

---

## I want to see what was included in a previous send

The Comms Package Center list shows how many times each package has been sent, but not the dates or contents. The artifact links in the delivered email connect to permanent snapshots that remain accessible after the send.

If you need to review the exact content a recipient received, use the snapshot link from the original email — it reflects the artifact at the time of that send, not its current state.

---

## Can I edit a package after it's been created?

Packages cannot be edited after creation. If you need to change the artifact list, recipients, subject line, or cadence, cancel the existing package and create a new one with the updated configuration. The cancelled package stays in the list.

---

## The package status shows Scheduled but it hasn't sent yet

A Scheduled package is waiting for its send time. The time you typed is read in your own time zone, and the **Next run** column shows it in yours. Sends normally go out within a minute or two of that time. If a send fails, Lodestone pauses the package and shows the reason under its name. If the send was long overdue, it shows **Missed** with **Send now** and **Skip**. If none of these explains it, contact support.

---

## The Resume, Send now, Skip or Cancel button is greyed out

Only the person who created a package, or an Admin, can resume, send, skip or cancel it. On anyone else's package these buttons are disabled, and a note under them names the creator, for example "Only Pat (who created it) or an Admin can do this." Ask the creator or an Admin. Anyone can still **Pause** the package.

If the creator has left your workspace, an Admin can act on their packages.

---

## My immediate send failed and the package shows Paused

If a package set to send straight away couldn't reach any recipient, Lodestone keeps it as **Paused** with the reason under its name, starting "Send failed:". Click **Resume** to try the send again, or **Cancel** to stop it. Resuming asks you to confirm and says it will send straight away.

---

## Can recipients forward the snapshot links?

Yes. Snapshot links are not access-controlled — anyone with the link can view the snapshot. Keep this in mind when deciding what to include in packages shared with external stakeholders.

---

## How many artifacts can I include in one package?

There is no documented hard limit on artifact count. For readability, packages with a focused set of artifacts (three to five) tend to be clearer for recipients than exhaustive collections. If you find yourself including many artifacts, consider whether multiple targeted packages would serve different audiences better.
