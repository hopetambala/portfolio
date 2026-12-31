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
  I built an app for sneaker collectors and learned pretty quickly that
  I had a lot more interest in calculating cost per wear than they did.
tech:
  - React Native
  - Next.js
  - Supabase
---

At one point in the development of **SNEAKS**, I thought it'd be pretty cool to calculate how much each pair of sneakers cost you every time you wore them.

Apparently, the people buying the sneakers were significantly less interested in this information than I was.

A few people independently told me that they felt like the app was judging them. Which, in hindsight, is fair. If you bought a pair of sneakers to wear at your wedding and only wore them once, here I am reminding you of the full purchase price every time you open the app.

I got rid of cost per wear. Eventually I got rid of the wear counter altogether.

## Let me see your collection.

If I asked you to show me your sneakers, which pair would you pull out first?

In the first iteration of the website, the answer to that question was whichever pair you happened to have entered into the app last. So if you spent an afternoon going through a bunch of old shoeboxes, congratulations, the contents of the last box were now prominently featured on your page.

I built an Arrange screen in the iPhone app where you can pick a cover pair, move the rest of your sneakers around and decide which ones you'd like to share. You can send somebody a link to your collection and they can peruse it without having to download the app.

![The public collection opening on an orange and teal Nike Dunk Low SB](/images/projects/sneaks-cover.webp)
![The same collection arranged in a two-column photo grid](/images/projects/sneaks-pairs.webp)

## A little bit about that wedding example

I'd be much more interested in hearing about you getting married in those sneakers than I would be in knowing how much you paid for them.

I already had a Notes field associated with each pair. It would've been relatively easy to display those notes underneath the pictures on the website. It also would've been a pretty terrible thing to do to somebody who'd been using that field to jot down how much they'd be willing to pay for a pair of shoes.

So I added a separate Story field. I also limited what the Next.js site can request from Supabase. The public page gets the pairs you chose, in the order you chose, along with the stories you wrote for them. Your notes and purchase history stay private.

You can even share your wishlist. How much you're willing to pay is between you and whoever's selling you the shoes.
