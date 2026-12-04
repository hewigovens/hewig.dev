---
layout: '@/templates/BasePost.astro'
title: 'Tailorware and Meta-Subscriptions: Software’s 3D Printing Moment'
description: 'From building JayJay, Control Room, and Kaisen for my own workflow to letting longtime subscriptions lapse — what happens when software shifts from generic products to bespoke, malleable tools.'
pubDate: 2026-12-04T00:00:00Z
imgSrc: '/assets/images/tailorware.webp'
imgAlt: 'Tailorware blueprint and layered 3D-printed geometry illustration'
draft: false
lang: 'en'
---

> *From One-Size-Fits-All to Bespoke & Malleable Software*

## Starting from my own Mac

Since the early days of coding agents, a growing share of the Mac apps I use every day have been written by me, for me: early utilities like [App Detective](/projects/app-detective/) and [Staged Launcher](/projects/staged-launcher/), and more recently [JayJay](https://jayjay.hewig.dev) for reviewing jj changes alongside coding agents, [Control Room](https://github.com/hewigovens/control-room) for watching all my agent sessions from my phone, [Remote Launcher](https://github.com/hewigovens/remote-launcher) for juggling multiple macOS High Performance Screen Sharing sessions, and [Kaisen](https://github.com/hewigovens/kaisen) for folding local dev loopback, Tailscale, and an HTTP/2 proxy into a single VPN tunnel.

None of them started as a startup idea. Each one started because something in my own workflow rubbed me the wrong way, and a coding agent could help me get a working tool in a few hours instead of months.

Meanwhile, I had been debating for a while whether to keep renewing longtime favorites like Proxyman and 1Password — great software, built with real craft. In the end, I decided to let them go.

## The Economics Behind Generic Software Are Breaking

Put those two moments side by side and you are looking at the same shift in economics.

For thirty years — from boxed software to SaaS — almost all software had to be generic for one straightforward reason: **the fixed cost of writing and maintaining code was high**. When a team spends a year building a product, the only way to make the math work is to ship one standardized design and amortize that R&D across thousands or millions of seats. Users adapted to the software because tailoring it to every individual workflow was simply uneconomical.

AI flattens that cost curve. As the marginal cost of writing code drops toward zero, problems that were never "worth building an app for" suddenly cross the threshold into viability. Earlier this year I used coding agents to [rewrite three of my decade-old apps](/posts/closing-loops/) — small indie tools that never made enough money to justify the time and cost of maintaining them, so they quietly collected dust. Today, asking an agent to rewrite a small app in modern Swift is completely normal, and keeping it alive for yourself barely costs an afternoon. Better still, that personal code compounds: the rewritten packet-tunnel code from Inspect later helped me get Kaisen up and running in just an hour or two.

It feels a lot like manufacturing's **desktop 3D printing moment**. Injection molding only makes sense when you are producing tens of thousands of identical parts to pay off the mold; desktop 3D printing made a batch of ten — or a batch of one (*Software for One*) — practical for the first time.

At first I thought of calling this **On-Demand Software**, until I remembered the baggage that phrase carries from the early 2000s. When Salesforce popularized it, "on-demand" meant *renting* software by the month instead of buying boxed CDs — not *making* software on the spot. Reusing the term only muddies the water.

I asked Gemini Neon for a better name, and it suggested **Tailorware** — software cut to your actual workflow, habits, and taste, rather than pulled off a one-size-fits-all rack.

## What Tailorware Actually Is — Dropping the "Generality Tax"

Whenever AI-generated personal software comes up, most people picture throwaway scripts or single-use apps you spin up for an afternoon and discard.

Disposable tools like that are real, but they sit at one extreme of the spectrum. The personal software that actually matters is **reused for years**; it just stops pretending to be general-purpose. Think of 3D-printing a cable clip sized to the exact thickness of your desk. It will never fit anyone else's setup, and that is the whole point — it fits yours cleanly and stays useful for years.

Commercial software carries a massive hidden overhead: the **generality tax**. To satisfy ten thousand workflows, edge cases, and enterprise checklists, products inevitably bloat into nested settings, onboarding tours, and noisy UI. You use 10% of the app, tolerate the other 90%, and keep paying for all of it.

Tailorware starts by cutting that tax to zero. You can hardcode your own workflow, your keyboard muscle memory, and your aesthetic quirks straight into the tool without worrying whether a hypothetical stranger would understand it.

Good Tailorware comes down to two traits:

- **Bespoke**: It solves the *fit* problem. From day one, it matches how you already think instead of forcing you to adopt someone else's mental model.
- **Malleable**: It solves the *longevity* problem. Instead of hardening into rigid plastic the moment it ships, it behaves like clay — as your habits shift, you reshape the tool yourself instead of waiting on a vendor's roadmap.

## If Software Is Personal, Does Sharing Still Matter?

If everyone is tailoring their own tools, does open-source sharing lose its point — and more practically, does the economics of everyone reinventing the same wheels from scratch even add up?

It doesn't. Going from 0 to 80% still burns real time, tokens, and trial-and-error that nobody needs to repeat alone. Sharing matters just as much as before; only the unit of sharing changes.

The 3D printing community rarely mails finished plastic parts to one another. People share **parametric blueprints** — models where you tweak the desk thickness or screw diameter and print your own copy.

In that sense, **Tailorware is the next generation of dotfiles**.

Almost nobody copies someone else's Vim or shell config verbatim, yet developers still love browsing other people's dotfiles. What you are borrowing isn't a finished product; it's **taste and workflow imagination** — seeing a clever trick you didn't realize you wanted until someone showed you.

Collaboration shifts accordingly, from upstream PRs to **Fork & Mutate**:

- We used to push PRs upstream because rewriting from scratch or carrying a private fork was too expensive, forcing everyone into one general-purpose main branch where opinionated personal tweaks usually got rejected for not being general enough.
- With Tailorware, you take someone's well-crafted 80% prototype and let an agent mutate the remaining 20% into something that fits your own hands.

There is also a counterintuitive inversion underneath this: **the more bespoke the surface becomes, the more shared the foundation needs to be**. As UIs and workflows fragment into a million personal shapes, underlying protocols, file formats, sync primitives, and core libraries become *more* valuable when standardized and open-sourced — otherwise every personal tool turns into a dead-end silo. Look at terminals like Rex and Herder: completely opinionated surfaces on top, yet sharing the same **OSC 7577** protocol underneath so CLI tools and AI coding agents can talk directly to the terminal without caring which UI you prefer.

## The Harsh Reality for Indie Developers

From the user's seat, Tailorware feels liberating. From an indie developer's seat, it is much tougher.

For the past decade, the gold-standard indie playbook was a focused utility backed by a subscription flywheel. Today that flywheel is losing momentum from several directions at once.

First is **budget crowding from "meta-subscriptions."** Individual software budgets have a ceiling. Foundation models and AI coding tools have become the new meta-subscriptions — Claude, ChatGPT, Cursor, Codex easily absorb $100–200 a month on their own. When the base layer eats most of the wallet, single-purpose apps are the first to get cut the moment an annual renewal reminder pops up.

Even genuinely great, beloved apps are caught in a **two-sided squeeze**. Proxyman and 1Password both have strong reputations and serious craft behind them, yet they still get squeezed from both ends:

- **From below, OS defaults have become "good enough."** Built-in password managers now cover the vast majority of everyday needs with zero extra friction.
- **From above, Tailorware eats into the edges.** When I only rely on 10% of a pro tool's feature set — quick packet checks, cert inspection, one specific workflow — it gets harder to justify an annual subscription for the other 90% when I can have an agent build a lightweight script or bespoke utility in an afternoon.

On top of that comes **supply explosion — and the fact that free options are genuinely good now**. When coding agents compress the time to build a polished native app from a year to a month, every promising niche gets crowded overnight. Look at what just happened in the Mac remote-desktop niche: the UTM team launched [Marionette](https://x.com/UTMapp/status/2129359820654563531), a 100% free, open-source VNC and screen-sharing app for iPhone, iPad, and iPhone Duo with no ads and no subscriptions. Meanwhile, an indie developer building a remote-desktop app (Ferry) as a layoff backup plan [posted](https://x.com/ostreamsb/status/2129730872421298446) that within a single month competitors were popping up one after another — leaving him wondering if he should just open-source it too. Even for a genuinely well-crafted paid app like [Yosei](https://yosei.app), I still held off on buying it for a simple reason: the free, open-source options are already very good.

Underneath all of this is an uncomfortable shift: **relative to everyday users, a developer's technical edge is shrinking into a mere information gap**. As vibe coding gets easier, non-engineers can increasingly cobble together simple utilities after a weekend of experimenting. The old dividend of simply "knowing how to code" is running out.

## When Code Gets Cheap, Where Does the Money Go?

Code becoming abundant does not mean people stop paying. It means willingness to pay concentrates behind a different set of moats:

1. **The energy tax (convenience)**: Being *able* to build something does not mean wanting to maintain it. Most people do not want to chase edge-case bugs, OS updates, cross-device sync, or data loss. Paying for something that just works without thinking is still worth a lot.
2. **The taste gap**: Distilling a messy problem into a calm, sharp, intuitive interface is still surprisingly hard to prompt your way into by accident. Good taste remains scarce.
3. **The trust tax (accountability & SLA)**: When core data, money, or business-critical operations are on the line, customers are not buying lines of code — they are buying the guarantee that someone will stand behind it when things break and maintain it years from now.

Following the 3D printing supply chain gives a clearer map of where indie monetization actually holds up:

- **Move down the stack (sell precision parts and managed infrastructure)**: Step back from fighting over desktop licenses or thin UIs and build **Headless SaaS, cloud management, or core APIs** — high-reliability engines, proprietary data, compliance, or infrastructure that an agent cannot casually whip up in a weekend. A striking real-time example: the team behind TablePlus just [made VMPal completely free](https://vmpal.com/blog/why-vmpal-is-free), even after passing $100k in revenue in its first two months on the classic perpetual-license model. They walked away from charging individuals for the desktop app itself, shifting monetization to cloud fleet management (VMPal Fleet) and enterprise support instead.
- **Move up the stack (sell blueprints and tailoring)**:
  - Sell high-taste **80% starting points and blueprints** that save users the painful 0-to-80 design work so they only need to adapt the last 20%.
  - Or become a **digital tailor** — using AI to bring custom delivery costs low enough to serve small businesses and niches that were previously too small for traditional agencies.
- **Rethink sponsorship**: Pure "buy me a coffee" tip jars are mostly dead. Sustainable sponsorship has to be an explicit **value exchange** — B2B sponsorships (DevRel visibility or open-source supply-chain insurance), **Sponsorware** (early access to releases or source), or ecosystem grants.

## Back to Craft

AI is not killing software, and it is not killing developers. What it is killing is the **mediocre generic-software premium**.

When code stops being expensive, software no longer has to pretend to fit everyone. It gets to return to what made it exciting in the first place — personal, well-fitted, and alive to the person using it.

And the role of the indie developer is shifting too: away from being a factory worker on a SaaS assembly line, and back toward being a **digital tailor** — someone with taste, real craft, and the willingness to fit the work properly and stand behind it for the long haul.
