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
image: /images/projects/sneaks-preview.webp
imageStill: /images/projects/sneaks-still.webp
imageAlt: The Sneaks share page showing Hope’s cover pair, the collection grid, and the brand filter.
description: >-
  Choose a cover pair, arrange the rest, and share your sneaker collection
  with one link. What you paid stays private.
tech:
  - React Native
  - Next.js
  - Supabase
---

I used to show collectors how much each pair of sneakers cost them per wear. Several people told me, independently, that the number felt judgmental. They also didn't care what it was.

That was a useful answer. A pair you wore once might be the first thing you show a friend. My screen made it look like a bad purchase.

I took cost per wear out of **Sneaks** and eventually removed the wear counter too. The question I designed around next was much closer to the way people actually talk about sneakers. If someone asked to see your collection, which pair would you show them first?

## Choosing the cover

The first version of the public page put the newest addition at the top. Catch up on logging a few old pairs and suddenly the last box you opened was the first thing everyone saw.

I built an Arrange screen on the iPhone. You can pick a cover pair, drag the rest into order, and hide anything you want to keep off the page. The link stays the same when you rearrange the collection. A friend can open it in a browser and filter by brand, size, or whether you still have the box.

![The public collection opening on an orange and teal Nike Dunk Low SB](/images/projects/sneaks-cover.webp)
![The same collection arranged in a two-column photo grid](/images/projects/sneaks-pairs.webp)

## Two places to write about a pair

A shoebox already tells you the model, colorway, and size. It can't tell you that these were the shoes you wore to your wedding.

I added a Story field for the part you want someone else to read. If the cover pair has a story, it opens the page. I kept Notes separate because people had been using that space for things like a target price. Turning the old notes into captions would have published things people wrote in private.

## What the link can see

The iPhone app is built in React Native and the public page in Next.js. Both read from Supabase. I gave the website a narrower view of the collection. It sends a share code and gets back the pairs the owner chose to show, in their chosen order. The response leaves out purchase prices, where the shoes came from, and private notes.

That distinction also applies to the wishlist. A friend can see which pair you're looking for. How much you're willing to pay for it stays with you.
