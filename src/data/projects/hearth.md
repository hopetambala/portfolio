---
title: Hearth
slug: hearth
category: prototypes
categories:
  - prototypes
role: Software Engineer
date: '2026-10-01'
selectedProject: false
image: /images/projects/hearth.png
description: >-
  A family task manager for iPhone and Mac. Pick a recipe and Hearth adds
  the ingredients to a shared grocery list and puts the shopping on someone's
  to-do list.
tech:
  - SwiftUI
  - SwiftData
  - Supabase
---

If I'm making pie dough and you're making chocolate chip cookies, we both need butter. Whoever gets to the store needs to know how much to buy.

I built **Hearth** around that handoff. It opens to the family's tasks, with the Kitchen on one side and Groceries on the other. Pick a recipe, adjust the number of servings, and add it to the list. Hearth groups the ingredients by aisle and lets you assign the shopping to someone in the household.

## Two recipes, one errand

Say the pie dough calls for a cup of butter and the cookies need another four tablespoons. Hearth converts both amounts to the same unit and adds them together. If one recipe gives a weight and the other gives a volume, it keeps them separate. A cup of flour and a cup of butter weigh different amounts.

I used a single Postgres transaction in Supabase to update the list and create or reopen the **Buy Groceries** task. That keeps the ingredients and the errand together, even when two people add recipes at the same time.

## Back in the kitchen

Once you're cooking, the useful amount is the one you need for the step you're on. I designed Cook Mode to show one step at a time, with the amounts and timers right there. The screen stays awake so you can keep floury hands off your phone.
