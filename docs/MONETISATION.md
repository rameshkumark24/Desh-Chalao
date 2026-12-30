# Desh Chalao: Monetisation

**Version 1.1 · 2026-12-30.** Version 1.1 records the developer's yes to all three questions below. How the game earns money, what it costs, and what must be proven before anyone pays.
- **The PRD holds the rules** (F18 and §7.8). This file holds the numbers and the reasons. If they disagree, the PRD wins.
- **Prices are in ₹,** because the game sells in India only (PRD C1).
- **A linked number** was read on that page on 2026-12-23. **ASSUMED** is a guess. **DERIVED** is arithmetic from the numbers beside it. US$1 = ₹92.85 ([FX]).

---

## The decision

**The whole ladder stays free. Scenario packs are sold once each through Google Play, and the first costs ₹49.**

- **Why this model:** a free player costs ₹0, so nothing forces a subscription, a limit or ads. It also keeps the promise the game is built on: "nothing makes you pay to keep going".
- **Why ₹49 and not ₹99:** the only evidence we have of what players pay is a ₹49 product, and a first pack is only 5–10 minutes of play per run. ₹99 has to keep half of the ₹49 buyers just to break even.
- **What to expect:** about ₹500 a month in the likely case. This is a project that earns pocket money, not a business (§6).

**The developer said yes to all three open parts on 2026-12-30:**

| # | The question | The answer |
|---|---|---|
| 1 | Should the first pack cost ₹49 instead of ₹99? (PRD §10 #17) | **Yes** |
| 2 | Should a pack be its own short scenario, played beside the career? (PRD §10 #9) | **Yes.** It costs about 2 more build sessions than IDEA.md planned (ASSUMED) |
| 3 | Should we promise our own refund for 14 days, after Google's 48 hours? (PRD §10 #18) | **Yes** (§8) |

---

## What changed from IDEA.md's ROI math

| IDEA.md (24 November) | Now | Why |
|---|---|---|
| A ₹99 pack, bought by 1% of installs | **A ₹49 pack, bought by 1%** | The 1% came from MA 2 PRO, which costs **₹49** ([MA2P]). IDEA.md paired a ₹49 product's buyers with a ₹99 price |
| ₹1,010 a month in the likely case | **₹500** | Half the price, same buyers |
| ₹0.84 earned per install | **₹0.42** | Same |
| First US$100 payout around month 16 (March 2028) | **Around early 2029** | It takes 223 sales instead of 110, at about 12 a month. Launch also moved behind the state elections |
| ₹10,000 a month needs 11,900 installs a month | **24,000**, almost 4× the niche leader's pace | Same |
| The pack earns 37× more per install than ads | **Between 18× more and a quarter less** | IDEA.md assumed one ad view per 10 days played, at US$1.00 per 1,000 views. India's rewarded ads now average US$2.43 ([Lumikai]), and views could be far more frequent (§2) |
| An identity check with BillDesk before any payout | **Only to sell outside India** | Google's page now says so ([Pay-India]) |
| If fewer than 0.5% buy, drop to ₹49 or change the pack | **Change the pack** | The price already starts at the bottom |

**Unchanged:** ₹0 running cost, and 100 / 1,200 / 6,250 installs a month as the worst, likely and best cases.

**How weak the 1% is:**
- Play's badges are minimums. "100K+" against "1 crore+" fits any share from 0.2% to 5%.
- MA 2 PRO also removes ads. We have none to remove, so our share may be lower.

---

## 1. What it costs to run

**Per user per month: ₹0.00 at every size.** The game runs on the player's phone, and there is no server.

| | 100 users | 1,000 users | 10,000 users | Why |
|---|---|---|---|---|
| Hosting | ₹0 | ₹0 | ₹0 | Google Play delivers the game. Three web pages sit on GitHub Pages, free up to about 100 GB of traffic a month ([GH-Pages]) |
| Database, storage | ₹0 | ₹0 | ₹0 | Saves live on the phone |
| Push, email, SMS | ₹0 | ₹0 | ₹0 | The game sends none. Support uses a free Gmail with 15 GB ([Google-storage]) |
| AI | ₹0 | ₹0 | ₹0 | None in the app |
| Builds | ₹0 | ₹0 | ₹0 | Your PC. GitHub Actions is free for public repos ([GH-Actions]) |
| Google's cut | ₹0 | ₹0 | ₹0 | Free users trigger none. Each ₹49 sale loses ₹7.35 |
| **Total per user** | **₹0.00** | **₹0.00** | **₹0.00** | The US$25 Play registration is one-time and already paid ([Play-register]) |
| **Your time on reviews** | 8 minutes | 1¼ hours | 12½ hours | ASSUMED: all are new that month, 1.5% write a review, and each reply takes 5 minutes |

**When does a free user become expensive?**
- **In money, never.** That decides the model: we don't have to charge, limit or show ads to anyone.
- **In your time, at about 9,000 new installs a month.** Replies then take 2½–3½ of your 10 hours a week (TRD §12).
- **If we ever added a server,** the cheapest paid plan I checked is US$25 a month ([Supabase]), or ₹2,321. That needs 56 sales every month, or about 5,600 installs a month at 1%, close to the niche leader's whole pace. This is why there is no server.

---

## 2. The three models that could work

| | **A. Free ladder, one-time packs** (recommended) | **B. Free MLA level, pay once for CM and PM** | **C. Free, with rewarded ads** |
|---|---|---|---|
| **Free** | MLA, CM and PM, in both languages | The MLA level | Everything |
| **Paid** | Extra short scenarios, one at a time | The rest of the ladder | Nothing. The player watches an ad for a "second chance" |
| **Price** | ₹49 for the first pack | ₹149 once (ASSUMED) | ₹0 |
| **Why someone crosses** | They finished a career, liked it, and want another story while the CM level is being built | They just won and want the promotion | They're about to lose |
| **Earned per install** | **₹0.42** at 1% buying | More than A if just 0.33% buy | **₹0.02–0.56** (below) |
| **What it does to the game** | Nothing changes for free players | It charges at the exact moment we promised not to | An ad at the tensest moment |
| **Ready when** | v1.1 | Only once the CM level exists | Any time |

**B is probably the stronger earner, and I still advise against it.**
- It breaks the promise the game is positioned on, and PRD rule 51.
- Money friction is the genre's fifth-biggest complaint, raised by 115 people (COMPETITORS.md §3).
- You put users first. If that ever changes, B is the model to switch to.

**C's earnings depend entirely on how often people watch** (2.5 days played per install, US$2.43 per 1,000 views, every request filled):
- one view per 10 days played earns ₹0.06 an install, or ₹0.02 at IDEA.md's older rate;
- one view every day played earns ₹0.56, a third more than A.

So the case against ads isn't the money. It's what they bring:
- **The privacy form** goes from "No data collected" to declaring that data goes to an ad company.
- **The app** needs internet access and an advertising SDK, and loses its "no permissions" line.
- **The law:** from 13 May 2027, India wants a parent's consent before a child's data is used, and a child is anyone under 18 (RESEARCH.md §2.5). Our audience starts at 13.
- **The listing** loses "No ads", which is in its first line.

**Why the others don't fit:**
- **Subscription:** it needs new content every month to be fair, and one pack takes about 8 hours to write (IDEA.md: 4 sessions).
- **Usage-based:** nothing is metered, and use costs us nothing.
- **A paid tier for teams:** nobody plays this as a team. A classroom edition is a different product (PRD §5).
- **Paid upfront:** Reigns does it at ₹250 ([Reigns]), with a famous name. An unknown game found through search needs to be free.
- **Tips:** GovSim and Lapse do this, but PRD rule 52 rightly bans anything worded as a donation.

---

## 3. ⭐ The store rule

**Desh Chalao sells digital goods, so every sale must go through Google Play's billing. There is no other legal way to sell a pack inside the app.**

| Google's rule ([Play-payments]) | For us |
|---|---|
| Digital content used in the app **must** use Google Play's billing | Packs and themes. Always |
| Physical goods and real-world services **must not** use it | We sell none |

- **So never:** a UPI link, a payment gateway, "buy it cheaper on our website", or a code sold elsewhere.
- **India's alternative billing** cuts Google's fee by only 4% ([Play-fees]), and we would have to run the payments ourselves. Not worth it.
- **iPhone:** there is no iOS version. Apple's rule for digital goods works the same way (ASSUMED, not checked today).

### What Google takes

- **India today: 15%** on the first US$1 million a year, if you enrol. **Without enrolling, 30%** ([Play-fees], [Play-15]).
- **Enrol before the first pack goes on sale.** The lower rate starts only when you enrol.
- **New fees are coming.** They reach the countries Google hasn't named, which includes India, on 30 September 2027 ([Play-rollout]). Where they have started, the first US$1 million costs 10% plus 5% for Google's billing, so still 15%. India's figure isn't published.

### What reaches you from one sale

| Price | After 15% | After 30% | After 15%, if you must also pay 18% GST |
|---|---|---|---|
| **₹49** | **₹41.65** | ₹34.30 | ₹34.18 |
| ₹79 | ₹67.15 | ₹55.30 | ₹55.10 |
| ₹99 | ₹84.15 | ₹69.30 | ₹69.05 |

**The price still works at 70%,** because a sale costs us nothing to serve. A bigger cut only delays the first payout, from 223 sales to 271.

**₹49 against ₹99:** both earn the same if ₹99 keeps half the buyers. I'd rather have twice the buyers for the same money: it's a clearer signal, and brings fewer "not worth it" reviews. A later, bigger pack can cost more.

### Tax

- **The price players see must include all taxes** ([Pay-India]). Show ₹49, charge ₹49.
- **Google doesn't settle GST for a seller based in India.** You work out what you owe, including GST on Google's fee ([Play-tax]).
- **At this size you probably owe no GST.** People who sell services through an online marketplace don't have to register below ₹20 lakh a year, or ₹10 lakh in some states ([GST-65]). The likely case is about ₹7,000 of sales a year. **ASSUMED:** the notice isn't about Google Play, and the GST on Google's fee may change the answer (PRD K6).
- **Income tax:** give Google your PAN. The deduction on marketplace sales is 0.1%, and individuals with a PAN pay none below ₹5 lakh a year. I read this on a tax site ([TDS]), not in the law itself.

### When the money arrives

- **Google pays monthly, once you have earned US$100** (₹9,285), as a US-dollar bank transfer ([Play-payout], [Play-wire]).
- **Your bank may take up to US$50 or more of it** ([Play-wire]). On a US$100 payout, that could be half. Ask your bank before the first one.

| Case | Installs a month | Buyers | Earned a month | Sales reach US$100 after |
|---|---|---|---|---|
| Worst | 100 | 0.5% | ₹21 | 37 years, so never |
| **Likely** | 1,200 | 1% | **₹500** | **19 months** |
| Best | 6,250 | 2% | ₹5,206 | 2 months |

---

## 4. The paywall decision

**Behind it:** scenario packs, and nothing else. A pack is a short scenario of its own: about 24 days, 15 new files, its own start, goal and endings. It never touches the career.

**The first pack should be Budget Crisis, not Monsoon Failure.** v1.1 would go on sale around June 2027, in monsoon season. If the rains fail that year, we would be selling a drought during a drought. PRD rule 44 forbids promoting it then, and Google bans apps that "capitalize on" a disaster (RESEARCH.md §2.8).

**The moment:** after the player's first career has ended. By then they have decided up to 48 files, over 5–10 sittings.

| When | What the player sees about money |
|---|---|
| Install, first run, and the whole first career | **Nothing** |
| The Term result, won or lost | One plain line under the result: "Another story: Budget Crisis, 24 days. ₹49, once." At most once per career |
| A crisis ending | **Nothing.** They just lost, and an offer there feels like a trap |
| Home, once a first career has ended | A plain "Scenario packs" row |
| The Scenario packs screen | What's inside, one full sample file, the price, and Buy |

**Never:** a pop-up, a countdown, a crossed-out price, a badge on the row, or a reminder.

**What this costs us:** only players whose first career has ended ever see the offer. If that's 15–25% of installs (ASSUMED), then 1% of installs means 4–7% of the people who see it. That is a lot to ask, and it's the main reason the 1% may not come true.

---

## 5. What the free tier costs, and abuse

**Free users cost nothing, so there is nothing to abuse.** A script that plays 10 lakh careers uses only its owner's phone. No limit is needed, and v1 should not have one.

Two things do need protecting:

| What | How |
|---|---|
| **The inbox:** one person can flood it | Filters and an automatic reply (EDGE-CASES.md, SHIP-4) |
| **Paid packs:** a modified copy can unlock them | Accepted (PRD K1). The fix is a server at ₹2,321 a month, to stop people who mostly wouldn't have paid |

---

## 6. The honest assessment

**Would a real person pay ₹49? A few would: perhaps 1 in 100 or 200.**
- **For:** MA 2 PRO has 100K+ installs at ₹49 ([MA2P]). One industry report says 25% of Indian gamers paid in 2025 ([Lumikai]), though across every game they played, not one.
- **Against:** 39 reviewers called Reigns, a much richer game, "not worth the price" (COMPETITORS.md §3). Our pack is 5–10 minutes a run.

**What they'll compare it to:**

| The alternative | What it costs today |
|---|---|
| Political YouTube, the real rival | Free |
| MA 2 PRO, a whole game without ads | ₹49 ([MA2P]) |
| Reigns, hours of cards | ₹250, on sale today for ₹125 ([Reigns]) |
| The Mandate's in-app items | ₹85–8,400 ([Mandate]) |

**A business or a project? A project.**
- The likely case earns about ₹6,000 in its first year of sales, for about 100 hours of work.
- ₹50,000 a month would need about 1,20,000 installs a month, 19 times the niche leader's pace.
- **So build it as a project:** protect its reputation, spend no cash, and don't make the free game worse to earn ₹500 a month.
- What it can give you is a finished, published game, real players and a portfolio piece. Those don't depend on anyone paying.

---

## 7. What must be proven before anyone is charged

The build plan should split v1.1 into four phases and give each test below to one:
- **A.** The billing module, tested against a fake Google Play.
- **B.** The Scenario packs screen and the two places that mention it.
- **C.** The pack's scenario and its save.
- **D.** The release check on real Google Play.

Google's licence testers pay with test cards that approve, decline or answer late, without real charges ([Billing-test]).

| Test | It passes when | Edge case | Phase |
|---|---|---|---|
| **Purchase** | A tester buys, the pack opens, and Play Console shows the order as acknowledged | MONEY-7 | A, D |
| **Buyer cancels, or the card is declined** | Nothing is charged, no error blames the player, and Buy works again | MONEY-8 | A, B |
| **Payment waiting** | The pack stays locked and says so. It opens by itself when the bank approves, or returns to Buy when it doesn't | MONEY-1 | A, D |
| **Payment fails halfway** | The app is killed right after paying. The next launch opens the pack | MONEY-2 | A, D |
| **The same purchase reported twice** | One pack, one confirmation, one thank-you | MONEY-3 | A |
| **Google Play doesn't answer** | A message after 10 seconds. Owned packs stay open | MONEY-4 | A, B |
| **Restore** | A new phone with the same Google account opens the pack without paying. The other Google account explains itself | MONEY-9, MONEY-6 | A, D |
| **Refund** | We refund in Play Console. The pack locks at the next launch, and the career isn't touched | MONEY-5 | C, D |
| **The offer's timing** | Nothing about money in a first career or on a crisis ending. One line per career after that | MONEY-10 | B |
| **One real purchase** | A friend who isn't a licence tester buys on the exact release build with real money, then gets a refund | MONEY-7 | D |
| **Renewal** | Doesn't apply: there are no subscriptions. The build check fails if the code asks Google for one | — | A |
| **Webhook** | Doesn't apply: there is no server. The app asks Google at every launch and resume | MONEY-3 | — |

**Before phase D, you:** set up the payments profile, enrol in the 15% rate, and check the address the listing will show.

**One thing belongs in v1, not v1.1:** the save must remember that a career has ended. Otherwise v1.1 can't tell who has finished one, and either asks too early or never (MONEY-10, TRD D-28).

---

## 8. Refund terms

**Google Play handles refunds first.** Google also says the developer must set a policy of their own ([Play-refund-dev]), so RESEARCH.md's "one line in the Terms" isn't enough.

**For the Terms page and the Scenario packs screen's "Refunds" link:**

> **Refunds**
>
> You buy packs from Google Play, and Google takes the payment.
>
> **In the first 48 hours,** ask Google. Go to play.google.com, tap your profile picture, then Payments & subscriptions, then Budget & order history, then "Report a problem". Google usually decides within a day, and can take up to four.
>
> **After 48 hours,** write to ‹game email› with your Google Play order number, which is in Google's receipt and starts with "GPA". You get a full refund if:
> - you ask within 14 days of buying, for any reason;
> - the pack doesn't work and we can't fix it, at any time;
> - a child bought it without permission, at any time.
>
> We answer within 48 hours. The money goes back the way you paid.
>
> **If you don't recognise a payment,** report it to Google within 120 days.
>
> After a refund the pack locks. The free game and your career stay as they are.

- **Where the times come from:** 48 hours and up to four days ([Refund-request]); 120 days ([Refund-policy]). The 14 days are ours.
- **What it costs:** at most ₹41.65 a refund. Google gives its fee back too ([Play-refund-dev]).
- **What you do:** Play Console → Play apps order management → find the order → Refund.

---

## 9. What would change my mind

| If this happens | I would |
|---|---|
| Fewer than 0.5% of new installs buy within 60 days of the pack going on sale | Try one different pack. If that also fails, stop making packs and keep the game free |
| More than 2% buy | Make the next pack bigger, and price it at ₹79 or ₹99 |
| Players keep asking to pay for the CM level, or you decide money comes first | Move to model B, for new players only |
| Three packs are out | Sell all of them together for less |
| A school, coaching centre or NGO offers to pay | Look at a classroom edition as a separate product, and check the store rule again |
| Installs pass about 6,000 a month | Budget your reply time, and pay an accountant from the earnings |

**The small numbers are noisy.** In the likely case, 60 days brings about 24 buyers, and the failure line is 12. A few friends can move that, so leave them out of the count.

---

## What I couldn't check

- **How many players will buy, finish a career, or accept ₹49.** Only a launch can answer these.
- **Your tax position.** Nobody qualified has looked at it (PRD K6).
- **Indian Election Game, the closest competitor.** Its Play page returned "not found" today, on every link I tried, while other listings opened normally. I found no explanation. The "niche leader's pace" used here comes from its November listing.

[FX]: https://api.frankfurter.app/latest?from=USD&to=INR
[MA2P]: https://play.google.com/store/apps/details?id=com.oxiwyle.modernage2premium&gl=in
[Reigns]: https://play.google.com/store/apps/details?id=com.devolver.reigns&gl=in
[Mandate]: https://play.google.com/store/apps/details?id=in.themandate.game&gl=in
[Lumikai]: https://respawn.outlookindia.com/gaming/gaming-news/lumikai-india-gaming-market-1-5-billion-rmg-ban-2025
[Pay-India]: https://support.google.com/paymentscenter/answer/7421525
[GH-Pages]: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
[GH-Actions]: https://docs.github.com/en/billing/concepts/product-billing/github-actions
[Google-storage]: https://support.google.com/drive/answer/9312312
[Play-register]: https://support.google.com/googleplay/android-developer/answer/6112435
[Supabase]: https://supabase.com/pricing
[Play-payments]: https://support.google.com/googleplay/android-developer/answer/9858738
[Play-fees]: https://support.google.com/googleplay/android-developer/answer/112622
[Play-15]: https://support.google.com/googleplay/android-developer/answer/10632485
[Play-rollout]: https://support.google.com/googleplay/android-developer/answer/16954621
[Play-tax]: https://support.google.com/googleplay/android-developer/answer/138000
[GST-65]: https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-65-central-tax-english.pdf
[TDS]: https://blog.tdsman.com/2026/11/tds-on-e-commerce-transactions-section-3931-194o/
[Play-payout]: https://support.google.com/googleplay/android-developer/answer/137997
[Play-wire]: https://support.google.com/googleplay/android-developer/answer/2700656
[Billing-test]: https://developer.android.com/google/play/billing/test
[Play-refund-dev]: https://support.google.com/googleplay/android-developer/answer/2741495
[Refund-request]: https://support.google.com/googleplay/answer/15574897
[Refund-policy]: https://support.google.com/googleplay/answer/2479637
