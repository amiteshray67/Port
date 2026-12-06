---
title: "Clearing, Repo and CDS: The Plumbing of Risk Transfer"
description: "How central clearing concentrates risk, why repo haircuts act as a leverage dial and how a credit default swap really works."
pubDate: 2026-12-06T12:24:00+05:30
category: "Credit Risk"
tags: ["central clearing", "repo", "CDS", "systemic risk"]
cover: "/blog-images/clearing-repo-and-cds.png"
draft: false
noSecurityView: true
---

Beneath the headlines, a few mechanisms quietly decide how risk moves between institutions. Understanding them is understanding how modern markets actually hold together.

![Infographic overview: Central clearing moved risk, it did not remove it; Repo haircuts are a leverage dial disguised as a boring parameter; A credit default swap is insurance on default, structured as a derivative](/blog-images/clearing-repo-and-cds-overview.png)

**Central clearing moved risk, it did not remove it.** Before clearing was widespread, the market was a web of bilateral exposures nobody could see whole. A central counterparty novates trades, stepping between the two sides to become buyer to every seller and seller to every buyer. Netting improves as offsetting positions collapse into one net exposure, margining becomes standardised and rigorous, and one entity can see the aggregate. But the risk has not disappeared, it has concentrated into the CCP, managed through a default waterfall, the defaulter's margin, then its guarantee-fund contribution, then the CCP's own capital, then other members' contributions. Surviving members mutualise losses, so a large enough failure transmits through the clearing system rather than around it. Clearing made risk visible, standardised and better collateralised, and made a few institutions systemically critical.

![Central clearing moved risk, it did not remove it: Clearing made risk visible, standardised and better collateralised, and made a few institutions systemically critical.](/blog-images/clearing-repo-and-cds-s1.png)

**Repo haircuts are a leverage dial disguised as a boring parameter.** A repo is a secured loan: you sell a security and agree to buy it back slightly higher, the difference being interest, with the security held as protection. The lender does not advance full value; they apply a haircut, say 2%, advancing ₹98 against ₹100 of bonds, and mark it daily with variation margin. That haircut determines market-wide leverage: a 2% haircut lets you finance 50 times your equity. Now raise the haircut to 4% in a stress and permitted leverage halves instantly, forcing everyone in the same position to post more or sell at the same moment. That is the line from a dull operational number to market-wide forced selling.

![Repo haircuts are a leverage dial disguised as a boring parameter: That is the line from a dull operational number to market-wide forced selling.](/blog-images/clearing-repo-and-cds-s2.png)

**A credit default swap is insurance on default, structured as a derivative.** One side pays a regular premium; the other pays out if a defined credit event occurs, failure to pay, bankruptcy, sometimes restructuring, determined through a defined process, not an opinion. The market largely moved from physical settlement to auction-based cash settlement, where a process sets a recovery price and the protection seller pays par minus recovery. What I find powerful is that a CDS spread is a continuously updated market opinion on default probability and recovery, visible even when the underlying bond barely trades.

![A credit default swap is insurance on default, structured as a derivative: What I find powerful is that a CDS spread is a continuously updated market opinion on default probability and recovery, visible even when the underlying bond…](/blog-images/clearing-repo-and-cds-s3.png)
