---
title: SNEAKS - Collection Tracker
slug: sneaks
category: apps
categories:
  - apps
role: Full-Stack Engineer
date: '2026-07-01'
selectedProject: true
links:
  appstore: 'https://apps.apple.com/us/app/sneaks-collection-tracker/id6786520018'
  live: 'https://sneaks-web.vercel.app'
image: /images/projects/sneaks-preview.mp4
imageStill: /images/projects/sneaks-still.webp
imageAlt: Five pairs from my collection. The New Balance 9060s flip over to tell the story of buying matching sneakers with Carly.
description: >-
  I just wanted a no-frills collection tracker for all my sneakers. So I built one.
tech:
  - React Native
  - Next.js
  - Supabase
---

I built **SNEAKS** because I wanted a no-frills way to keep track of all my sneakers. Where I got a little particular was in how I wanted to show them to you.

If I asked you to show me your sneakers, which pair would you pull out first?

In the first iteration of the website, the answer to that question was whichever pair you happened to have entered into the app last. So if you spent an afternoon going through a bunch of old shoeboxes, congratulations, the contents of the last box were now prominently featured on your page.

I built an Arrange screen in the iPhone app where you can pick a cover pair, move the rest of your sneakers around and decide which ones you'd like to share. You can send somebody a link to your collection and they can peruse it without having to download the app.

![The public collection opening on an orange and teal Nike Dunk Low SB](/images/projects/sneaks-cover.webp)
![The same collection arranged in a two-column photo grid](/images/projects/sneaks-pairs.webp)

## A little bit about my New Balances

Carly and I bought matching New Balance 9060s. That's the kind of thing I'd want to tell you about a pair of sneakers.

I already had a Notes field associated with each pair. It would've been relatively easy to display those notes underneath the pictures on the website. It also would've been a pretty terrible thing to do to somebody who'd been using that field to jot down how much they'd be willing to pay for a pair of shoes.

So I added a separate Story field. I also limited what the Next.js site can request from Supabase. The public page gets the pairs you chose, in the order you chose, along with the stories you wrote for them. Your notes and purchase history stay private.

You can even share your wishlist. How much you're willing to pay is between you and whoever's selling you the shoes.
