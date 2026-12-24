# Buy-A-Feature — Troubleshooting & FAQs
*Common issues, edge cases, and answers to frequent questions*

---

## Frequently Asked Questions

### Who can create a Feature Auction?

Any workspace member can create a Feature Auction — it's not restricted to admins. Admins and Builders can also open any auction's dashboard and end, cancel or add buyers to it; there's no difference between the two roles here.

### Do buyers need a Lodestone account?

No. Buyers receive an email invitation with a unique link to the auction page. They can participate without creating a Lodestone account. This is by design — it removes friction and maximizes participation from stakeholders who aren't regular Lodestone users.

### Can I give different buyers different wallet amounts?

Yes. Wallet amounts are set individually for each buyer during auction setup. Use this to weight certain stakeholders' input more heavily — for example, giving larger customers a proportionally bigger wallet, or giving an executive sponsor more budget than other participants.

### Can buyers see what other buyers are spending?

No. Each buyer only sees their own wallet balance and their own purchases. Aggregate results and individual buyer activity are only visible in Lodestone, on the Auctioneer Dashboard.

### Can buyers leave comments or feedback when purchasing a Feature?

No. The auction is purchases only — there is no commentary or note field for buyers. If you want qualitative feedback alongside the auction, you'll need to gather it separately (e.g. via a follow-up survey or debrief conversation).

### Can I add buyers or Features after the auction has been created?

You can add buyers while the auction hasn't ended: click **Add Buyer** on the Auctioneer Dashboard, enter them, click **Add Buyer(s)** and confirm. If the auction is running, each new buyer is emailed an invitation straight away; if it hasn't started, they're invited when it starts. An email address that's already a buyer is refused. You can't add or remove Features, or remove buyers, after the auction is created.

### Can I change a buyer's wallet amount after the auction has started?

No. Wallet amounts are set at creation and cannot be modified once the auction is live.

### Can different buyers be given different wallet amounts?

Yes — wallet amounts are set individually per buyer during setup, so you have full control over how much budget each participant receives.

### Are buyers reminded before the auction closes?

Usually. Buyers get a reminder a day before the end of auctions longer than a day, and a week before the end of auctions longer than a week. Buyers who still have a good part of their wallet left also get reminders to spend it.

### What happens if a buyer loses their invitation email?

There's no way to resend an invitation from the app. Ask the buyer to check their spam folder for an email about the auction.

### When do buyers get emails?

| Email | When |
|---|---|
| Invitation | Once, when the auction starts (straight away if it starts now) |
| Reminders | Before the end, as described above |
| New end time | When you change the end time |
| Auction ended | When the auction ends, on schedule or with **End Now**. Lists only that buyer's own purchases. |
| Cancelled | When you cancel the auction. No reminders or ended email follow. |

Every action that emails buyers asks you to confirm first and says who will be emailed.

### Can I cancel an auction that's already running?

Yes. Click **Cancel Auction** on the Auctioneer Dashboard, or open the ⋮ menu on the auction in the Buy-A-Feature list and choose **Manage Auction**. Confirm with **Cancel auction**. The auction ends at once and can't be restarted, buyers are emailed that it was cancelled, and no results email is sent. You can then create a new auction with different settings. If you only forgot a buyer, add them with **Add Buyer** instead.

To close the auction early but keep its results, use **End Now** instead (under **Update Auction End Time**).

### Are results visible to buyers?

No. Buyers never see the results; in Lodestone, any Admin or Builder can open the dashboard. The auction's creator is emailed the results when it ends, with a link to the dashboard. Buyers' ended emails list only their own purchases. If you want to share results with buyers or other stakeholders, export the CSV from the dashboard and distribute it manually.

### Are past auctions saved?

Yes. Completed auctions remain accessible after they end. You can return to any past auction to review results, re-export the CSV, or reference participation data.

<img src="https://docs-media.lodestone.pm/feature-auctions/feature-auctions-09-v1.png" alt="The Buy-A-Feature page before any auctions, with a New Auction button and the message No auctions yet. Create one to get started." width="538" height="98">

### Do auction results update anything in Lodestone automatically?

No. Auction results do not write back to Features, Roadmaps, or Strategies. Any changes to your plans based on auction results are made manually. This is intentional — the auction is an input to your judgment, not a replacement for it.

---

## Common Issues

### A buyer says they didn't receive their invitation

Ask them to check their spam folder. There's no resend option in the app. If the auction starts later, invitations aren't sent until the start time.

### A buyer wants to change their purchases but the auction has ended

Once the auction end time has passed, buyers can no longer make changes. If participation was low and you want to extend the window, you can adjust the end date from the dashboard while the auction is still active. Once it's ended, there's no way to reopen it for additional purchases.

### I created the auction with the wrong Features or buyers

If a buyer is missing, add them with **Add Buyer** on the Auctioneer Dashboard. Features can't be changed after creation, so if the Features are wrong, click **Cancel Auction** (buyers are emailed that it was cancelled) and create a new one with the correct Features.

### I didn't get a results email

The results email goes to the auction's creator (shown as **Created by** in the Buy-A-Feature list) and to whoever clicked **End Now**. Some older auctions show **Created by —**; they have no creator on record, so nobody is emailed the results when they end on schedule. Open the dashboard to see them. Cancelled auctions never send results.

### The times in auction emails look wrong

Auction emails show times with their time zone, using your workspace time zone. If nobody has saved **Intelligence Settings** in Competitive Intel yet, that's UTC. Times you type in the app (start, end and **Update End Time**) are read in your own time zone.

### Results look skewed toward one or two buyers

This can happen when wallet amounts vary significantly across buyers — a buyer with a much larger wallet will naturally dominate total spend metrics. If this is a concern, sort by **Quantity** as well as by **$ Spent**. Quantity counts how many were bought rather than how much was spent, though one buyer can still buy several of the same Feature.

### The Opportunity Canvas isn't showing up in the buyer's Feature modal

The buyer's Feature window shows the Feature's current Opportunity Canvas, so a canvas generated after the auction was created appears too, the next time the buyer opens the page. If the window shows an empty canvas, none has been generated yet: open the Feature in the Backlog and generate one on its Opportunity Canvas tab.

---

*This is version 1 of the Feature Auctions documentation, based on the Lodestone knowledge base from early 2025, updated with confirmed platform behavior.*
