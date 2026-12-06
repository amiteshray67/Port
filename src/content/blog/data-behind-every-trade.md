---
title: "The Data Behind Every Trade"
description: "Security master set-up, reconciliation, trade-date vs settlement-date accounting and how a fund NAV is actually struck."
pubDate: 2026-12-06T12:28:00+05:30
category: "Operations"
tags: ["security master", "reconciliation", "NAV", "reference data"]
cover: "/blog-images/data-behind-every-trade.png"
draft: false
noSecurityView: true
---

Economic decisions get all the attention. The data underneath them is where accuracy is won or lost, and it is work I know from the inside.

![Infographic overview: A security often has to be built before it exists in any system; Reconciliation is the last control before a mistake becomes real; Conventions change the numbers themselves; A fund's NAV is an accounting process, not a market price](/blog-images/data-behind-every-trade-overview.png)

**A security often has to be built before it exists in any system.** A trade can be agreed and economically live while the instrument does not yet exist in a database. The input is a term sheet written for lawyers, not databases: issuer, currency, notional, dates, coupon, day count, settlement. The job is to turn that prose into a structured record every downstream system reads identically, classifying the instrument, mapping legal language onto approved fields, validating the conventions that quietly produce wrong cash flows for years if misread, checking for duplicates, and passing maker-checker approval. The rule I would carve into a wall: identifiers are looked up and verified, never invented, because a plausible wrong identifier flows through the process while a blank one stops it.

![A security often has to be built before it exists in any system: The input is a term sheet written for lawyers, not databases: issuer, currency, notional, dates, coupon, day count, settlement.](/blog-images/data-behind-every-trade-s1.png)

**Reconciliation is the last control before a mistake becomes real.** It is the discipline of comparing what you think you have against what an independent source says, and investigating every difference, across positions, cash and valuation. The distinction that matters: a position break means you disagree about what exists, usually a lifecycle failure with a definite answer, while a valuation break means you agree on what exists but disagree on what it is worth, a model or data question that may have no single right answer. Chasing one with the other's logic wastes days. And reconciliation is a detective control, not a preventive one; a recurring break is evidence that a fence is missing upstream.

![Reconciliation is the last control before a mistake becomes real: And reconciliation is a detective control, not a preventive one; a recurring break is evidence that a fence is missing upstream.](/blog-images/data-behind-every-trade-s2.png)

**Conventions change the numbers themselves.** Under trade-date accounting a position appears the moment you execute; under settlement-date accounting nothing appears until the exchange happens. Two institutions with identical economic positions can present different balance sheets purely on this convention, and half the "breaks" a junior analyst chases are convention mismatches wearing the costume of errors. Never compare two records without first asking what basis each is on.

![Conventions change the numbers themselves: Never compare two records without first asking what basis each is on.](/blog-images/data-behind-every-trade-s3.png)

**A fund's NAV is an accounting process, not a market price.** Assets minus liabilities over units sounds innocent; the work is assembling each side, the position file, evaluated prices for instruments that do not trade daily, FX conversion, income and expense accruals, liabilities, then an independent administrator striking the official number and comparing it to the manager's estimate within a tolerance. A pricing or FX error is not abstract; it transfers value between the investor who redeemed and the ones who stayed.
