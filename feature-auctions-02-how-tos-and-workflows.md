# Buy-A-Feature — How-tos & Workflows
*Step-by-step guides for the most common Feature Auction workflows*

---

## Creating a Feature Auction

Any workspace member can create a Feature Auction. The creation flow has five steps.

### Step 1: Auction Details

1. Navigate to **Buy-A-Feature** from the left-hand navigation.
2. Click **New Auction**. The **Create New Feature Auction** page walks you through five steps: **Details**, **Features**, **Pricing**, **Buyers** and **Review**.
3. Enter the following:
   - **Auction Name** (required)
   - **Auction Description** (optional — shown to buyers on the auction page)
   - **Start Date and Time** (required)
   - **End Date and Time** (required)

   Start and end default to now and 24 hours from now. The times you pick are read in your own time zone.

![Step 1 of the Create Feature Auction wizard with the auction name Fernhill H1 priorities, a description, start and end times and a duration of 1 day.](https://docs-media.lodestone.pm/feature-auctions/feature-auctions-02-v1.png)

### Step 2: Select Features

4. Tick the Features you want to include. The list shows open Feature-type items from the Backlog (anything that isn't Completed or Archived). Goals, themes and other item types aren't listed. Only the Features you tick go into the auction.

![Step 2, Select Features for Auction, with Policy rules engine, Mileage tracking with GPS and Corporate card transaction matching ticked.](https://docs-media.lodestone.pm/feature-auctions/feature-auctions-03-v1.png)

> **Important:** You can't add or remove Features after the auction is created, so make sure your selection is final before proceeding.

### Step 3: Set Pricing

5. Type a price for each Feature. Prices represent relative weight — a higher-priced Feature costs buyers more of their budget to prioritize. To help you decide, the **Value/Effort** and **RICE** switch shows those scores next to each price; prices aren't set for you. A score that hasn't been set yet shows as "—", with a line above the table saying you can add Value, Effort and RICE scores in the Backlog. A score of 0 shows as 0.

If you untick a Feature on the Features step after pricing it, it's left out of the auction, the totals and the Review step. Tick it again and its price comes back.

![Step 3, setting a price for each of six features beside its value and effort, with a total of 450 dollars.](https://docs-media.lodestone.pm/feature-auctions/feature-auctions-04-v1.png)

There are no fixed rules for pricing. A common approach is to price Features proportionally to their perceived complexity or strategic weight, so that buyers feel the tradeoff between big bets and smaller wins.

### Step 4: Add Buyers

6. Type each buyer's email address and press Enter or a comma.
7. Each buyer starts with a $100 wallet; change it in the **Wallet ($)** column. Different buyers can receive different amounts — use this to weight stakeholder input as needed. A line below the table compares the total of all wallets with the total price of the Features.

![Step 4, Assign Buyers, with three buyers given wallets of 200, 150 and 150 dollars.](https://docs-media.lodestone.pm/feature-auctions/feature-auctions-05-v1.png)

> **Important:** After the auction is created, you can add more buyers from the Auctioneer Dashboard, but you can't remove a buyer or change a wallet. Confirm your list before proceeding.

### Step 5: Review and Create

8. Review all details — Features, prices, buyers, and wallet amounts. A line above the button says how many buyers will be emailed an invitation, and when.
9. Click **Create Auction**. Each buyer gets one invitation: straight away if the auction starts now, or at the start time if it starts later.

![Step 5, Review Auction, listing the name, dates, six priced features and three buyers before the auction is created.](https://docs-media.lodestone.pm/feature-auctions/feature-auctions-11-v1.png)

---

## Managing an Active Auction

Once an auction is running, you manage it from the Auctioneer Dashboard.

You can also manage a running auction from the Buy-A-Feature list: open the ⋮ menu on its row and choose **Manage Auction**. That window has the same **Update End Time**, **End Now** and **Cancel Auction** actions.

Each of these actions, and **Add Buyer(s)**, asks you to confirm first. The confirmation says who will be emailed.

### Monitoring participation

The dashboard shows live results per Feature — **# Purchased** and **Total $** — and a **Buyer Participation** list showing who has submitted purchases and who hasn't responded. Use **Refresh Data** to pull the latest numbers, and **Sort by Quantity** or **Sort by $ Spent** to rank the Features.

### Extending or shortening the auction

Click **Update Auction End Time** on the dashboard. Choose a new end date and time (read in your own time zone) and click **Update End Time**. The confirmation shows the new time and says how many buyers will be emailed it. Click **Update and email buyers**.

### Ending an auction now

In the same window, click **End Now**, then **End and email buyers**. Buyers can't change their purchases after this. Each buyer is emailed that the auction has ended, with a list of their own purchases, and the results are emailed to you and to the auction's creator. Reminders that hadn't gone out yet are skipped.

### Cancelling an auction

Click **Cancel Auction** on the dashboard (or in **Manage Auction**), then **Cancel auction** to confirm, or **Keep auction** to leave it running. Cancelling ends the auction at once, and it can't be restarted. Buyers are emailed that it was cancelled, no results email is sent, and no further reminders go out. The auction shows as **Cancelled** in the list, and buyers who open their link see that it was cancelled.

Use Cancel when the auction shouldn't count, for example if you picked the wrong Features. Use End Now when you want to keep the results so far.

### Adding buyers

Click **Add Buyer** on the dashboard, enter each new buyer's email and wallet, and click **Add Buyer(s)**. The confirmation says when they'll be invited: straight away if the auction is running, or when it starts if it hasn't started yet. Click **Add and invite**. An address that's already a buyer in the auction is refused. **Add Buyer** and **Update Auction End Time** are hidden once an auction has ended or been cancelled.

### If a buyer can't find their invitation

There's no way to resend an invitation from the app. Ask the buyer to check their spam folder for an email about the auction.

---

## The Buyer Experience

Buyers receive an email invitation with a unique link to the auction page. They do not need a Lodestone account.

On the auction page, buyers see:
- A grid of all available Features
- Their remaining wallet balance

Clicking a Feature opens a window with its name, price and Opportunity Canvas — giving buyers context for what they're spending on. If no canvas has been generated for that Feature, the canvas is empty.

Buyers can purchase multiple quantities of the same Feature, revise their purchases, and change their allocations at any time before the auction ends. Their wallet balance updates in real time as they spend.

Buyers only see their own activity — they cannot see other buyers' purchases or aggregate spend across the auction.

Buyers may also receive reminder emails before the auction closes: a day before the end for auctions longer than a day, a week before for auctions longer than a week, and reminders to buyers who still have a good part of their wallet left.

When the auction ends, on schedule or with **End Now**, each buyer is emailed that it has ended, with a list of their own purchases. Times in auction emails include the time zone. They use your workspace time zone. That's set the first time someone saves **Intelligence Settings** in Competitive Intel (it takes the time zone of their browser); until then, emails use UTC.

<video src="https://docs-media.lodestone.pm/feature-auctions/feature-auctions-06-v1.mp4" poster="https://docs-media.lodestone.pm/feature-auctions/feature-auctions-06-poster-v1.jpg" autoplay muted loop playsinline controls preload="metadata" aria-label="A buyer types a quantity of 1 for two features, bringing Current Spend to 200 dollars, and moves to Submit Purchases."></video>

---

## Interpreting and Sharing Results

When the auction ends, results are available in the Auctioneer Dashboard. Results show a ranked list of Features by:
- **Total dollars spent** — reflects how much overall budget was directed toward each Feature
- **Quantity purchased** — the total number bought across all buyers (a buyer can buy more than one of the same Feature)

When the auction ends, on schedule or with **End Now**, the auction's creator is emailed the results, with a link to the Auctioneer Dashboard. If you click **End Now** on someone else's auction, you get the results email too. A cancelled auction sends no results email.

Buyers never see the results; in Lodestone, any Admin or Builder can open the dashboard. To share them with buyers or other stakeholders, click **Export CSV** and distribute the file yourself.

<img src="https://docs-media.lodestone.pm/feature-auctions/feature-auctions-07-v1.png" alt="Auction results sorted by quantity: Policy rules engine bought twice for 160 dollars, then four features bought once and one not bought, with an Export CSV link." width="670" height="307">

### How to use the results

Auction results are a signal, not a decision. Common ways to use them:

- **Surface surprises** — are stakeholders prioritizing something you hadn't expected?
- **Validate assumptions** — does the auction confirm what your roadmap already reflects, or does it challenge it?
- **Fuel a conversation** — share the results in a roadmap review or strategy session to open up a discussion about priorities
- **Inform planning** — use the ranked output as one input alongside your own evaluation frameworks and strategic context

> **Reminder:** Results do not automatically update any Feature, Roadmap, or Strategy in Lodestone. Any changes to your plans based on auction results are made manually.

---

## Viewing Past Auctions

Completed auctions are saved and remain accessible after they end. You can return to any past auction to review results, export the CSV again, or reference the buyer participation summary.

---

*Next: Advanced Features & Customization — wallet strategy, pricing approaches, and getting the most from auction design.*
