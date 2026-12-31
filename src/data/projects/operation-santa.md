---
title: Operation Santa
slug: operation-santa
category: nonprofit
categories:
  - nonprofit
role: Software Engineer
date: '2026-12-16'
selectedProject: false
links:
  live: 'https://hopetambala.github.io/operation-santa/'
  github: 'https://github.com/hopetambala/operation-santa'
image: /images/projects/operation-santa.gif
description: >-
  I used my design system, dLite, to help the Pasadena Jaycees organize
  Christmas Eve. At some point this involved figuring out how to pack Santa's trunk.
tech:
  - Tauri
  - React
  - TypeScript
  - Rust
---

I don't think I fully appreciated the amount of logistical planning that goes into being Santa Claus until I started building software for him.

For a little bit of context, the [Pasadena Jaycees](https://pasadenajaycees.org/operation-santa/) have been delivering gifts to children on Christmas Eve since 1934. Hundreds of volunteers collect toys, read letters, pack gifts and dress up as Santa, Mrs. Claus and elves to visit families.

I built **Operation Santa**, a desktop application for Mac and Windows, to help the Jaycees coordinate all of this. I used React and [my design system, dLite](/dlite-tokens/) for the interface. Tauri let me handle things like encrypting the families' information locally in Rust.

## What did you ask Santa for?

Let's say a child writes Santa a letter asking for a soccer ball or a puzzle.

If I'm trying to figure out how many toys we still need to collect, I've got to be pretty particular about that “or.” If I count every toy in every letter, I've just doubled the number of gifts we need for this child.

So I built a report that groups requests by age and keeps track of first choices separately from alternatives. The folks sorting toys get a list of what to pull without any of the children's names or addresses. Santa, on the other hand, gets the original letter, drawings and all. It'd be nice if he knew what you wrote him about when he shows up at your house.

## Getting Santa around Pasadena

When I first started working on the route planner, I was really interested in getting all of our teams back around the same time.

Well, in an effort to do that, I had teams driving through each other's neighborhoods. The coordinators pointed this out to me.

I reworked the routing logic to group nearby buildings together first and then balance out the time folks would spend driving and visiting families. In [a simulation I ran with 740 fictional families and 66 teams](https://hopetambala.github.io/operation-santa/routing/how-routes-are-planned/#why-it-works-this-way), the percentage of stops in another team's territory went from **38% to 18%**.

## My favorite part of this application is the order in which it prints things.

I'm serious.

Each team gets directions, the children's letters and labels for the bags of gifts. If you're Santa, you'd like the first letter you read to be from a child at the first house you're visiting. Makes sense.

Now imagine you're the person packing the car. You put that family's gifts in the trunk first, followed by all of the other families' gifts.

Where are the first family's gifts?

Underneath everybody else's gifts. So I print the packing list backwards.

I also put together [a browser demo and some volunteer guides](https://hopetambala.github.io/operation-santa/) if you'd like to take a stab at coordinating Christmas Eve yourself.
