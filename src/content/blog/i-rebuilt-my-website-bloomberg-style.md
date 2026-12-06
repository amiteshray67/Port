---
title: "I Rebuilt My Website as a Bloomberg Terminal in One Day"
description: "How a finance analyst turned a plain portfolio into a Bloomberg-style site in a day using AI models, what the build looked like, and what to check before using any free AI access."
pubDate: 2026-12-06T16:00:00+05:30
category: "Ideas"
tags: ["AI", "website", "Bloomberg", "infinall.ai", "build log"]
cover: "/blog-images/bloomberg-redesign-cover.jpg"
draft: true
noSecurityView: true
---

I spend my days around financial data, and I have a soft spot for one screen in particular: the Bloomberg Terminal. Black background, amber text, a command line, a ticker that never stops.

My portfolio site, meanwhile, looked like a portfolio site. Today I fixed that.

![The new homepage: amber-on-black terminal layout, ticker, function keys and a command bar](/blog-images/bloomberg-redesign-home.jpg)

You can see the result live at **[amiteshray.com](https://amiteshray.com)**. Try typing `EMI` or `BLOG` into the command bar at the top.

## What changed

- **A terminal shell on every page.** Ticker, command bar, function keys (F1 to F8) and a live IST clock, including on my older Study Hub, Q-Bank, Glossary and Library tools, so the whole site feels like one product.
- **A dark and a light mode.** One button switches between them.
- **Four working calculators** (EMI, real-estate NPV, retirement, goal-based planning) built into the home page.
- **A blog with 24 posts**, each with its own infographic cover and short "in one line" explainer cards.
- **A connect panel** so visitors can choose LinkedIn, email or Substack.

![The blog index with an infographic thumbnail on every post](/blog-images/bloomberg-redesign-blog.jpg)

## How I actually did it

I did not design this alone, and I did not type it all by hand. The workflow was the interesting part:

1. **One model did the thinking.** I gave it my existing site, my rules (compliance wording, what must never appear) and a reference mock, and had it design the structure, the components and the styling.
2. **Claude Code did the assembling.** It moved my old tools into the new project, wired everything together, fixed what did not compile, and ran checks: a compliance scan for banned wording, a type check, a full build, and a click-through test of the calculators, the theme button and every old page.
3. **I reviewed it locally before it went live**, then asked for changes: the theme button label, the connect section, more detail on my experience, and better images.

The review step caught real problems. One was an image bug: my blog covers were being squashed into the wrong shape, which I only spotted by looking at the page. Treat AI output like a junior analyst's first draft: useful, fast, and in need of a second pair of eyes.

![A blog post with an infographic cover and a "big picture" summary card](/blog-images/bloomberg-redesign-post.jpg)

## About the tool I used

Today I got access to a platform called **infinall.ai**, which gave me access to Claude Fable 5.5 and GPT Astra.

> [Add your own account here: how you found it, what you signed up with, what the plan or free access looked like, and what you were able to do with it. Only write what you actually saw.]

## Can you get the same access for free?

This is the part I want to be straight about, because it is exactly the kind of claim that goes stale.

- I **do not know how long this access will last**, or whether "free and unlimited" will still be true next week. Terms like this change quickly.
- I am describing **my experience today**, not a guarantee. If it works for you, great. If it does not, that is not an error on your side.
- Before you sign up for any service offering premium AI models cheaply or free, **check who runs it, read the terms, and never hand over card details or passwords you would not give a stranger.** Official plans from the model makers are the safe baseline.

If you try it, tell me how it goes.

## Try the site

Everything in this post is live:

- Home: [amiteshray.com](https://amiteshray.com)
- Blog: [amiteshray.com/blog](https://amiteshray.com/blog/)
- Contact and connect options: [amiteshray.com/contact](https://amiteshray.com/contact/)

![The Contact page, where you can pick LinkedIn, email or Substack](/blog-images/bloomberg-redesign-contact.jpg)

If you are building something similar and want to compare notes, use the Connect button and say hello.

*Educational content only. Nothing here is investment advice. Views are my own.*
