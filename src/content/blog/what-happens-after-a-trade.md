---
title: "What Actually Happens After a Trade"
description: "The trade lifecycle beyond execution: affirmation, confirmation, matching, settlement, fails and corporate-action breaks."
pubDate: 2026-12-06T12:29:00+05:30
category: "Operations"
tags: ["trade lifecycle", "settlement", "corporate actions", "operations"]
cover: "/blog-images/what-happens-after-a-trade.png"
draft: false
noSecurityView: true
---

Most people think a trade is one event: someone agrees to buy, someone to sell, done. In reality that handshake is the first of about seven steps, and almost everything that goes wrong in markets goes wrong after it.

![Infographic overview: The lifecycle is a chain of agreements; Settlement fails are information events, not market events; Corporate actions turn good news into cash breaks](/blog-images/what-happens-after-a-trade-overview.png)

**The lifecycle is a chain of agreements.** Execution is the moment of agreement, seconds long. Then affirmation, where both sides acknowledge they think they did the same trade. Then confirmation, the formal record of economic terms, which for a complex derivative is a long document, not a ticket. Then matching, comparing your record and the counterparty's field by field, instrument, notional, rate, dates, direction. Then enrichment, attaching settlement instructions and standing data. Then settlement, the actual exchange of cash and securities. And finally fail management. The economic risk and the operational risk are two different animals: you can be completely right about the market and still lose money because a trade was booked with the wrong value date. Every stage is another chance to catch a disagreement while it is still cheap.

![The lifecycle is a chain of agreements: Every stage is another chance to catch a disagreement while it is still cheap.](/blog-images/what-happens-after-a-trade-s1.png)

**Settlement fails are information events, not market events.** A fail is when the exchange does not happen on the date it should. Nobody rings a bell, and it costs real money through funding costs, cash penalties where the relevant regime applies them, possible buy-in provisions, and an unquantified relationship cost, because counterparties remember who fails repeatedly. The crucial mindset: a fail is the system telling you something in the data, instructions or lifecycle was wrong. The best teams track not just the fail rate but the reason codes, because the rate tells you how often you are bleeding and the reasons tell you where the wound is.

![Settlement fails are information events, not market events: The best teams track not just the fail rate but the reason codes, because the rate tells you how often you are bleeding and the reasons tell you where the wound is.](/blog-images/what-happens-after-a-trade-s2.png)

**Corporate actions turn good news into cash breaks.** A dividend, split, rights issue or merger is a sequence of dates, announcement, ex-date, record date, election deadline, payment, where getting the timing wrong moves money to the wrong party. Buy just before the ex-date but with the trade unsettled by the record date and, economically, the dividend is yours while the register still shows the seller, so someone must raise and settle a claim to move it. Elective events add a deadline you cannot undo, and withholding tax means the cash received is not always the cash accrued. Multiply across thousands of positions and you get a steady, predictable flow of breaks that are entirely manual if you let them be.

![Corporate actions turn good news into cash breaks: Multiply across thousands of positions and you get a steady, predictable flow of breaks that are entirely manual if you let them be.](/blog-images/what-happens-after-a-trade-s3.png)
