---
title: "Margin and Collateral, Explained Properly"
description: "Variation margin vs initial margin, how collateral disputes are resolved step by step and why optimisation is about total cost."
pubDate: 2026-12-06T12:25:00+05:30
category: "Operations"
tags: ["margin", "collateral", "initial margin", "variation margin"]
cover: "/blog-images/margin-and-collateral-explained.png"
draft: false
noSecurityView: true
---

Say "margin" and people think it is one concept. It is two, with completely different logic, and mixing them up leads to bad conclusions about liquidity risk.

![Infographic overview: Variation margin covers exposure that already exists; Initial margin covers exposure that might arise; How a collateral dispute actually gets resolved; Collateral optimisation is about total cost, not the lowest haircut](/blog-images/margin-and-collateral-explained-overview.png)

**Variation margin covers exposure that already exists.** The portfolio is marked to market and whoever is down transfers collateral to whoever is up, typically daily, keeping current exposure near zero so that if a counterparty defaults tomorrow, yesterday's gains are already in hand. It is a liquidity event: it demands cash, often at short notice, in response to market moves, which is why a big adverse move can create an immediate funding problem even for a solvent, well-hedged book.

**Initial margin covers exposure that might arise.** It is a risk-model estimate of how much the portfolio could move between a counterparty defaulting and the position being closed out, over a defined close-out period and confidence level. It is forward-looking and sits there for the life of the trade, a capital-like drag rather than a daily flow. And a correction to a claim stated too simply: whether initial margin can be reused or must be segregated depends on jurisdiction, documentation and the custodial arrangement, there is no universal rule.

![Initial margin covers exposure that might arise: It is forward-looking and sits there for the life of the trade, a capital-like drag rather than a daily flow.](/blog-images/margin-and-collateral-explained-s2.png)

**How a collateral dispute actually gets resolved.** Two institutions agree a trade exists and disagree on what it is worth today, so they disagree on the call. The workflow is a masterclass in debugging anything. First reconcile the population, confirm you are both looking at the same set of trades, because a surprising share of "valuation" disputes are really a missing or duplicated trade. Then attribute at trade level, rank by the size of the difference, and usually a handful of trades explain most of the gap. Then compare inputs on those trades, curves, FX rates, volatilities, fixings, model settings, so you are comparing numbers, not opinions. And crucially, transfer the undisputed amount while the investigation continues, because withholding the whole call over a partial disagreement helps nobody.

![How a collateral dispute actually gets resolved: And crucially, transfer the undisputed amount while the investigation continues, because withholding the whole call over a partial disagreement helps nobody.](/blog-images/margin-and-collateral-explained-s3.png)

**Collateral optimisation is about total cost, not the lowest haircut.** The cheapest-to-deliver asset minimises haircut plus funding cost plus opportunity cost plus operational and FX constraints. Cash is operationally easy and often the most expensive in opportunity terms; a liquid government bond may carry a small haircut and a large opportunity cost if you need it elsewhere as repo collateral. Optimise the cost, but stress-test availability, because systematically posting your least useful asset is efficient right up until a stress event tightens your counterparty's eligibility criteria.

![Collateral optimisation is about total cost, not the lowest haircut: The cheapest-to-deliver asset minimises haircut plus funding cost plus opportunity cost plus operational and FX constraints.](/blog-images/margin-and-collateral-explained-s4.png)
