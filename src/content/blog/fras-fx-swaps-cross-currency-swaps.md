---
title: "The Building Blocks: FRAs, FX Swaps and Cross-Currency Swaps"
description: "FRAs lock a future rate; FX swaps and cross-currency swaps look alike but serve different jobs. The difference explained."
pubDate: 2026-12-06T12:26:00+05:30
category: "Operations"
tags: ["FRA", "FX swap", "cross-currency swap", "derivatives"]
cover: "/blog-images/fras-fx-swaps-cross-currency-swaps.png"
draft: false
noSecurityView: true
---

Before the exotic instruments come the plain ones, and understanding them cleanly makes everything else legible.

![Infographic overview: The forward rate agreement locks a future rate without borrowing today; FX swap versus cross-currency swap, the distinction that trips people up; Why the difference matters operationally and for credit](/blog-images/fras-fx-swaps-cross-currency-swaps-overview.png)

**The forward rate agreement locks a future rate without borrowing today.** Say you will need to borrow in three months, for three months, and you fear rates rising. A 3x9 FRA fixes a rate now; when the period begins the reference rate is observed, and if it is above your agreed rate the counterparty pays you the difference, if below you pay them. No principal ever changes hands, the notional exists only to size the payment, and settlement happens at the start of the period, so the difference is discounted back. Separately you borrow at whatever the market gives you, and either way your uncertain future borrowing cost becomes a known one. The residual risk is basis: your actual loan may price off a slightly different benchmark, tenor or credit spread, so the hedge is excellent but rarely perfect, and knowing exactly where the imperfection sits is the job.

![The forward rate agreement locks a future rate without borrowing today: Separately you borrow at whatever the market gives you, and either way your uncertain future borrowing cost becomes a known one.](/blog-images/fras-fx-swaps-cross-currency-swaps-s1.png)

**FX swap versus cross-currency swap, the distinction that trips people up.** An FX swap is two legs of currency exchange, spot now and a reverse at a forward rate later, with no periodic interest, the rate differential baked into the gap between spot and forward. It is typically short-dated and overwhelmingly a funding and liquidity tool, a way to borrow one currency using another as collateral. A cross-currency swap exchanges principal at the start, then exchanges periodic interest payments in the two currencies throughout the life, then re-exchanges principal at maturity. It is typically long-dated and used to convert a long-term liability from one currency to another, say an issuer who borrows in dollars but wants rupee obligations.

![FX swap versus cross-currency swap, the distinction that trips people up: It is typically long-dated and used to convert a long-term liability from one currency to another, say an issuer who borrows in dollars but wants rupee obligations.](/blog-images/fras-fx-swaps-cross-currency-swaps-s2.png)

**Why the difference matters operationally and for credit.** The FX swap has two events; the cross-currency swap has an event every period for years, each with fixings, payments and collateral implications. And the longer the life and the more exchanges involved, the more counterparty exposure builds, which is why the collateral arrangements around cross-currency swaps matter far more. If you needed dollars for a week you would reach for the FX swap; to convert a ten-year borrowing, the cross-currency swap.

![Why the difference matters operationally and for credit: If you needed dollars for a week you would reach for the FX swap; to convert a ten-year borrowing, the cross-currency swap.](/blog-images/fras-fx-swaps-cross-currency-swaps-s3.png)
