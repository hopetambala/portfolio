---
title: Hearth
slug: hearth
category: apps
categories:
  - apps
role: Software Engineer
date: '2026-10-01'
selectedProject: false
image: /images/projects/hearth-preview.mp4
imageStill: /images/projects/hearth-still.webp
imageAlt: Hearth adds 4½ cups of flour for focaccia and 1½ for a skillet cookie to one grocery list as 6 cups.
description: >-
  I wanted to build an app to help me bake for my growing family and manage
  things around the house. It started with me picking out a few recipes for
  the week and wanting somebody else to figure out how much butter we needed
  to buy. So I wrote some software to do it.
tech:
  - SwiftUI
  - SwiftData
  - Supabase
---

I really enjoy baking. I also really enjoy building software. Up until relatively recently, these two hobbies of mine had very little to do with one another.

Then I started thinking about how recipes, grocery lists and the various things we have to get done around the house are all pretty intimately related.

If I'm making a pie, I need to know whether or not we have butter. If we don't, I need to add butter to our grocery list. And at some point one of us has to actually go to the grocery store.

I built **Hearth** so we could pick out recipes, add the ingredients to a shared grocery list and decide who's going shopping. We can do all of this from our phones or our Macs.

Incidentally, if Carly and I both add a recipe at the same time, I'd still like to make one trip to the grocery store. I use a single Postgres transaction in Supabase to update the grocery list and either create or reopen the same “Buy Groceries” task.

## I spent an inordinate amount of time thinking about butter.

Let's say I need a cup of butter for the pie dough and another four tablespoons for some chocolate chip cookies. It'd be nice if the grocery list just told me I needed a cup and a quarter of butter.

Pretty straightforward. Now one of my recipes calls for 250 grams of flour and the other calls for a cup. How much flour do I need?

For those of you who bake, you can probably appreciate the number of follow-up questions I could ask about that cup of flour.

So I wrote the logic to combine quantities when I can reliably convert between the units. In the case of the flour, I leave both measurements on the list.

## A small quality-of-life improvement

I can't tell you how much I appreciate having the amount of an ingredient in the step that calls for it. Especially after I've started working the butter into the flour with my hands and the ingredient list is all the way at the top of the page.

I put the measurements and timers directly in each step in Cook Mode. I also keep the screen from going to sleep so I can keep my flour-covered hands off my phone.
