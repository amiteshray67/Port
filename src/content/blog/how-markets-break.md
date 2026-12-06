---
title: "How Markets Break: Liquidity, Leverage and Risk Models"
description: "VaR vs expected shortfall, leveraged-ETF decay, fire sales and basis trades: why leverage and funding are the usual failure mode."
pubDate: 2026-12-06T12:20:00+05:30
category: "Finance"
tags: ["risk management", "VaR", "leverage", "liquidity"]
cover: "/blog-images/how-markets-break.png"
draft: false
noSecurityView: true
---

Markets usually price assets on what they are worth. In a crisis they price on who has to sell and how fast, and understanding that shift is understanding risk itself.

![Infographic overview: Risk numbers answer specific questions, so know which one; Daily-reset leverage decays in a choppy market; The fire sale is where price stops reflecting value; Leverage, not the thesis, is usually the failure mode](/blog-images/how-markets-break-overview.png)

**Risk numbers answer specific questions, so know which one.** Value at risk answers: over a period, at a confidence level, what loss will I not exceed? A one-day 99% VaR of ₹10 crore means on 99 of 100 days your loss should be under that, but VaR says nothing about the other day. Expected shortfall answers the follow-up, given you are in that worst 1%, what is the average loss, so it looks past the threshold into the tail and aggregates better across portfolios. Both are built from assumptions and historical data, and the events that matter most are usually the ones your history does not contain, so the sentence to avoid is "we cannot lose more than our VaR."

![Risk numbers answer specific questions, so know which one: A one-day 99% VaR of ₹10 crore means on 99 of 100 days your loss should be under that, but VaR says nothing about the other day.](/blog-images/how-markets-break-s1.png)

**Daily-reset leverage decays in a choppy market.** A 3x leveraged ETF targets three times the index's daily return, resetting leverage each day. Over two days where the index rises 10% then falls 10%, the index is down 1% while the 3x fund goes 100 to 130 to 91, down 9%, not 3%. That volatility decay is arithmetic, not a fee, and it means these are daily instruments, designed for short holding periods, not a multiple of the period return.

![Daily-reset leverage decays in a choppy market: That volatility decay is arithmetic, not a fee, and it means these are daily instruments, designed for short holding periods, not a multiple of the period return.](/blog-images/how-markets-break-s2.png)

**The fire sale is where price stops reflecting value.** A shock causes losses, leveraged holders face margin calls and must raise cash, they sell the same assets at the same time, buyers step back from a falling market, depth collapses, and prices fall further than fundamentals justify, creating new losses that trigger the next round of calls. Correlation rises in stress because the common factor is the need for cash, so diversification fails exactly when you needed it, and collateral channels spread the stress into unrelated markets. Every participant is behaving rationally; the dysfunction is collective. Which is why liquidity risk is about who else owns an asset and how they are funded, not about the asset.

![The fire sale is where price stops reflecting value: Which is why liquidity risk is about who else owns an asset and how they are funded, not about the asset.](/blog-images/how-markets-break-s3.png)

**Leverage, not the thesis, is usually the failure mode.** The Treasury basis trade buys a cash bond and sells its future to capture a tiny convergence, levered heavily through repo at a small haircut, so the real exposure is financing and margin, not the spread, and when haircuts rise everyone deleverages at once into the same asset. The cross-currency basis, the residual that covered interest parity says should not exist, persists because the arbitrage needs scarce balance sheet and currency funding, so it is best read as a price of funding scarcity and a stress indicator, not a free lunch. The thread through all of it: in a levered system, the risk is almost always the funding.

![Leverage, not the thesis, is usually the failure mode: The thread through all of it: in a levered system, the risk is almost always the funding.](/blog-images/how-markets-break-s4.png)
