---
title: Altadena Bagel Co.
slug: altadena-bagel-co
category: personal
categories:
  - personal
role: Baker and Full-Stack Engineer
date: '2026-12-11'
selectedProject: false
links:
  website: 'https://altadenabagelco.com/'
image: /images/projects/altadena-bagel-co.webp
imageAlt: The Altadena Bagel Co. signup page with a numbered deli ticket for the first Saturday bake.
description: >-
  I'm still working on my bagel recipe. I've already written a test for
  what happens when ten people try to buy the last half dozen.
tech:
  - Next.js
  - Supabase
  - Stripe
---

I'm starting a little bagel business out of my kitchen in Altadena.

I'm pretty particular about what I like in a Brooklyn-style bagel. When I pull it apart, I like for the inside to come away in these long, soft strands. I also like a very, very small hole in the middle.

So that's what I'm working on. I roll them six at a time on Friday night, stick them in the fridge and then boil and bake them Saturday morning. You can get a plain bagel or an everything bagel. That's the entirety of the menu.

I'm still playing around with the dough, but you can [take a number](https://altadenabagelco.com/) and I'll let you know when I'm ready to have folks come by and pick up bagels.

## How many bagels do I actually have left?

Let's say you and I are standing in line at a bagel shop. There are six plain bagels left, you're in front of me and you ask for half a dozen plain bagels.

I can see the gentleman behind the counter putting all six of them in your bag. I should probably start thinking about how I feel about everything bagels.

Now let's say you're on my website and somebody else is looking at those same six bagels. At what point do I tell that person I'm out of plain bagels?

If I wait until you've paid for them, there's a pretty good chance I'll have sent both of you off to Stripe to pay for the same six bagels. And seeing as though I'm also the gentleman behind the counter, at some point I'm going to have to explain this to one of you.

So I wrote a Postgres function that checks how many bagels I have left and whether there's still room in the 15-minute window you picked to come get them. I reserve both for you before you leave my site to pay. If you get distracted and close the tab, the bagels are up for grabs again after 35 minutes.

I wrote a test that has ten people try to buy the last six bagels at the exact same time. Only one person gets to check out.

I'm being pretty optimistic about the demand for my bagels.

## Saturday morning

If you order three plain bagels and three everything bagels and somebody else orders the same thing, on Friday night all I really need to know is that I'm making six of each.

Saturday morning, if I hand you a bag of six plain bagels, I've got two people with the wrong order.

So I gave myself two ways to look at the same orders. When I'm dividing up the dough, I get a count by flavor. When I'm bagging everything up, I get a list I can print out in the order folks are coming by, with the same ticket numbers I put on the bags.
