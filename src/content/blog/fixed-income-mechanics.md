---
title: "Fixed Income Mechanics Every Analyst Should Master"
description: "Duration and convexity, clean and dirty price, MBS negative convexity and immunisation: bond mechanics every analyst should know."
pubDate: 2026-12-06T12:21:00+05:30
category: "Finance"
tags: ["fixed income", "duration", "convexity", "MBS"]
cover: "/blog-images/fixed-income-mechanics.png"
draft: false
noSecurityView: true
---

Bonds look simple and are full of mechanics that quietly decide outcomes. These are the ones I would want any analyst to hold instinctively.

![Infographic overview: Duration and convexity are the first and second answers; Clean price, dirty price and the interest you already own; Mortgage-backed securities carry convexity that works against you; Immunisation funds a liability instead of forecasting a market](/blog-images/fixed-income-mechanics-overview.png)

**Duration and convexity are the first and second answers.** Duration is the linear approximation: a bond with duration 7 falls roughly 7% if yields rise 1%. Convexity is the correction for the curve, and for an ordinary bond it works in your favour, prices rising slightly more than duration predicts when yields fall and falling slightly less when they rise. For small moves duration is fine; for large ones, ignoring convexity understates gains and overstates losses. Longer-maturity and lower-coupon bonds have higher duration, so the long end of a curve moves far more than the short end for the same yield change, and duration itself shifts with yields and time, so a hedge calibrated today drifts.

![Duration and convexity are the first and second answers: For small moves duration is fine; for large ones, ignoring convexity understates gains and overstates losses.](/blog-images/fixed-income-mechanics-s1.png)

**Clean price, dirty price and the interest you already own.** The quoted clean price excludes accrued interest so bonds are comparable regardless of where they sit in the coupon cycle; the dirty price, what you actually pay, adds accrued interest calculated by the day-count convention. If the price you see differs from what hit your account, the difference should equal accrued interest, and if it does not, something is wrong. This is also why yields are quoted off clean prices, to strip out the mechanical accrual.

![Clean price, dirty price and the interest you already own: This is also why yields are quoted off clean prices, to strip out the mechanical accrual.](/blog-images/fixed-income-mechanics-s2.png)

**Mortgage-backed securities carry convexity that works against you.** Homeowners repay early when rates fall, so prepayments speed up and your duration contracts just when you would rather keep the old higher coupon; when rates rise, prepayments slow and your money stays locked in a below-market coupon. That negative convexity means you participate less in the upside and more in the downside, compensated with a higher yield because you have effectively sold an option to the borrowers. You cannot analyse an MBS with duration alone; you need a prepayment model built on assumptions about human behaviour.

![Mortgage-backed securities carry convexity that works against you: You cannot analyse an MBS with duration alone; you need a prepayment model built on assumptions about human behaviour.](/blog-images/fixed-income-mechanics-s3.png)

**Immunisation funds a liability instead of forecasting a market.** Match a bond portfolio's present value and duration to a known future liability, and if rates rise both assets and the liability's present value fall by similar proportions, leaving the gap roughly constant. The goal becomes meeting an obligation, not beating a market, which reframes risk as the mismatch between what you own and what you owe, a mindset that applies to household goals too. And the binomial interest-rate tree, which feels like an exam artefact, is how you actually price rate-dependent cash flows and embedded options, calibrated to reprice what you already observe, then valued backwards node by node using the model's risk-neutral probabilities, not an assumed 50/50.

![Immunisation funds a liability instead of forecasting a market: And the binomial interest-rate tree, which feels like an exam artefact, is how you actually price rate-dependent cash flows and embedded options, calibrated to…](/blog-images/fixed-income-mechanics-s4.png)
