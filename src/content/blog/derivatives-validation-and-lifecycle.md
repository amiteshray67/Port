---
title: "Derivatives Validation and Lifecycle"
description: "How to rebuild an interest-rate swap, where FX options and swaptions go wrong at expiry and why conventions hold the money."
pubDate: 2026-12-06T12:27:00+05:30
category: "Operations"
tags: ["swaps", "FX options", "swaptions", "derivatives"]
cover: "/blog-images/derivatives-validation-and-lifecycle.png"
draft: false
noSecurityView: true
---

Derivatives are not complicated so much as detailed. The economics are usually simple; the conventions are where the money hides, and validating them is a craft.

![Infographic overview: Rebuilding an interest-rate swap from scratch; The FX option lifecycle, where expiry is the danger; When a swaption expires, one event can create a multi-year trade](/blog-images/derivatives-validation-and-lifecycle-overview.png)

**Rebuilding an interest-rate swap from scratch.** When a swap is booked, someone confirms it is right, meaning the terms match what was agreed and the valuation is defensible. You start with the terms: who pays fixed, who floating, the notional, dates, the fixed rate and its day-count basis, the floating index with its fixing source and lag, payment frequencies, business-day convention and calendar. Most booking errors live in that list, not in the maths. Then you build each leg's cash flows and see the trade for what it is, two streams of payments. Then you value by discounting both legs on the appropriate curve. When your number disagrees with the front office or counterparty, the question is never "who is right" but "which input differs", the curve, the fixing, the day count, the calendar, the valuation time. Attribution turns an argument into a lookup.

![Rebuilding an interest-rate swap from scratch: Attribution turns an argument into a lookup.](/blog-images/derivatives-validation-and-lifecycle-s1.png)

**The FX option lifecycle, where expiry is the danger.** Booking is the easy part. The premium settles in its own currency and direction, a classic early break. Confirmation must resolve the ambiguity that an option to buy USD against INR is the same as an option to sell INR against USD, written both ways. Through its life the option is valued on spot, forward points, volatility, time and two interest rates, its sensitivities shifting as the market moves. At expiry, precision peaks: the option expires at a specific cut, a specific time in a specific city against a specific reference rate, and whether it is in the money is decided against that reference, not where you happen to see the screen. Minutes matter.

![The FX option lifecycle, where expiry is the danger: Through its life the option is valued on spot, forward points, volatility, time and two interest rates, its sensitivities shifting as the market moves.](/blog-images/derivatives-validation-and-lifecycle-s2.png)

**When a swaption expires, one event can create a multi-year trade.** A swaption is an option on a swap, and its expiry is a decision tree: payer or receiver, exercise style, whether it is in the money against the prevailing swap rate, whether exercise is automatic or requires a notice by a deadline, and whether it settles in cash or physically. Physical settlement means you actually enter the underlying swap, which then has to be booked, confirmed, valued and managed for its whole life. So one expiry can produce nothing, a single payment, or a brand new long-lived instrument on your books, and the cash-settlement method is a negotiated term, not a universal standard.

![When a swaption expires, one event can create a multi-year trade: Physical settlement means you actually enter the underlying swap, which then has to be booked, confirmed, valued and managed for its whole life.](/blog-images/derivatives-validation-and-lifecycle-s3.png)
