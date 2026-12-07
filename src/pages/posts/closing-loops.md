---
layout: '@/templates/BasePost.astro'
title: 'Closing Loops'
description: 'Three old apps, a decade apart — and what rewriting them taught me about indie dev in the AI coding era.'
pubDate: 2026-04-22T00:00:00Z
updatedDate: 2026-12-07T00:00:00Z
updateNote: 'Added a follow-up on revisiting hw-core a few months later: Opus 5.5 and Codex Astra were strong enough to finish the migration and cleanup in one afternoon, and add Ledger support in another.'
imgSrc: '/assets/images/closing-loops.webp'
imgAlt: 'Glowing concentric rings'
draft: false
---

For the past few weeks I have been rewriting three of my old apps:

- **[GhostTile](https://github.com/hewigovens/ghosttile-cli)**, 12 years old — my first commercial Mac app
- **[Inspect](https://github.com/hewigovens/inspect)**, 10 years old — a TLS certificate inspector
- **[Anytime](https://github.com/hewigovens/anytime)**, 8 years old — a timezone calculator

I did not plan a "rewrite season." I started because I wanted to see where the frontier of SOTA coding agents actually was. I had been using Codex and Claude for work and toy projects; I wanted to push them against real code I had written long ago and mostly walked away from.

## Anytime

I started with the easiest one. The prompt was almost embarrassing — *"rewrite this app in modern Swift."* Anytime was small enough that this worked. SwiftUI, SPM, added macOS support, shipped. The agent handled most of the grind; I decided what to keep and what to rebuild.

## Inspect

Inspect was harder. There was an [old branch](https://github.com/hewigovens/inspect/tree/feature/network-extension) I had pushed nearly eight years ago — a packet tunnel to passively monitor TLS handshakes from other apps — and never finished. This time it took an afternoon.

That was a strange feeling. Not pride, exactly. More like *there was no excuse anymore*.

## GhostTile

Then GhostTile — the one I was not sure I could rewrite at all.

The original was my favorite project, full of every macOS trick I had picked up at the time. `mach_inject`, XPC helpers, fishhook-style rebinding, `TransformProcessType`, Dock observation, swizzling. "How is this still working?" energy on every file.

Modern macOS does not forgive that kind of code anymore. SIP, notarization, hardened runtime, Apple Silicon — the platform made most of those tricks either impossible or embarrassing. For years, whenever I thought about reviving GhostTile, the honest answer was "please disable SIP and trust me," and I could not live with that.

What actually changed was not the platform. It was that the agents got good enough to help me list and verify what still works on modern macOS, read the old code to see what was still worth bringing forward, and rebuild the rest around constraints that are real today. The new [GhostTile](https://github.com/hewigovens/ghosttile-cli) still does unusual things — it injects a helper dylib, patches the target binary, re-signs ad hoc — but the architecture is honest and the repo is public. That feels right. I wrote a longer note on [why and how I rewrote it](/posts/rewriting-ghosttile/) if you are curious about the details.

## The indie part

None of these apps ever took off commercially. GhostTile came the closest to a product that actually sold, and that is about it. But I learned something from each of them — macOS internals, TLS, cross-platform Swift — and every so often someone would email me about a bug or a small feature, which was always the better part of shipping.

I am at a stage now where I no longer need side projects to support me, and that frees them to be what they were always meant to be. The repos are public. No paywalls, no license keys, no enforcement. Each one has a GitHub Sponsors button — if something I built helps you and you feel like chipping in, great; if not, also great. My "ambitious" goal is around $100–200 a month, enough to cover my AI subscriptions, which is a very 2026 sentence and one I enjoy writing.

The real reward is still just hearing from someone who uses it.

## Learn the hard way, still

There is a book called *Learn Python the Hard Way*. The title stayed with me for years. Back then, the indie instinct rhymed with it — write it yourself, understand every line, re-invent the wheel until you have earned your taste. Libraries were something to avoid on principle.

The motivation is different now, but the method survives. Agents can write plausible code for almost anything, which means code you did not write yourself can quietly end up in your project with none of it living in your head. Building from scratch is the clearest defense against that — against slop you cannot debug, abstractions you do not own, and knowledge that never actually made it into your brain.

So my default flipped. Instead of writing everything by hand out of principle, I pick *one thing I actually want to learn* and build that from scratch. The rest — the parts I already know — I am happy to let the agent do.

The most hardcore version of that right now is [hw-core](https://github.com/hewigovens/hw-core). When I first implemented the Trezor protocol, I was working with models too, but they were not strong enough yet, and debugging was a real struggle. When I revisited it a few months later, frontier models had improved absurdly fast: Opus 5.5 and Codex Astra were already so capable that in one afternoon they migrated hw-core from my hand-rolled Rust THP (Trezor Host Protocol) stack to Trezor's own Rust implementation, which did not exist when I started, and cleaned up the code along the way. Another afternoon added Ledger support.

[JayJay](https://github.com/hewigovens/jayjay) is another version of the same instinct — a native macOS GUI for [Jujutsu](https://github.com/jj-vcs/jj), written in Rust and SwiftUI. Rust and SwiftUI I already love — I wrote [a whole post](/posts/native-obsession/) about why that is the native combination. What was new to me was jj itself. So building JayJay from scratch turned out to be the most direct way to actually learn the tool.

Rewriting the old stuff was about closing loops. Building the new thing is about opening them.

---

title image credit to <a href="https://unsplash.com/@pixelprovibes">PixelPro Vibes</a> on <a href="https://unsplash.com/photos/FpC3XIFM2Bg">Unsplash</a>
