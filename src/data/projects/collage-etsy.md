---
title: Collage @ Etsy
slug: collage-etsy
category: design-systems
categories:
  - design-systems
role: 'Sr. SWE, Design Systems'
date: '2024-09-01'
selectedProject: true
links:
  live: 'https://www.etsy.com'
description: >-
  I work on Collage, Etsy's design system. Part of my job is figuring
  out how to get hundreds of other engineers to use the things we build.
tech:
  - React/TS
  - Storybook
  - Codemods
image: /images/projects/collage-etsy.gif
---

One of the more interesting things about working on a design system is that your users are also your coworkers. And software engineers, myself included, have a lot of opinions about how software should be built.

At Etsy, I get to work on **Collage**, the design system that supports the engineering and design teams building experiences for both buyers and sellers.

## Can we just change the name of that prop?

Let's say we're working on a component and come up with a much more intuitive name for one of its properties. I'm all for it. I mean, I've spent an embarrassing amount of time deliberating over what to name a prop.

Now, how many instances of that component are there across Etsy? Who's going to go through and update all of them? And how excited would you be, as a product engineer, to put the work you're doing on hold because I had an epiphany about naming conventions?

This is one of the reasons I enjoy writing codemods. I get to write code that goes through other people's code, identifies where they're using a particular API and makes the necessary updates for them.

The interesting part is figuring out when I can confidently make that change on somebody else's behalf. If I can see the prop right there on the component, awesome. If you're passing in an object full of properties that you put together somewhere else, I have a few more questions.

I work on our cross-platform component library and utility CSS as well. The more time I spend doing this work, the more I appreciate how much of a component's API I can evaluate by sitting down and trying to upgrade an existing implementation of it.
