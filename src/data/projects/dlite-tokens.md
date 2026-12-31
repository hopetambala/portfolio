---
title: dLite Tokens
slug: dlite-tokens
category: design-systems
categories:
  - design-systems
role: Design Engineer
date: '2026-07-06'
selectedProject: true
links:
  github: 'https://github.com/hopetambala/style-dictionary-dlite'
  npm: 'https://www.npmjs.com/package/style-dictionary-dlite-tokens'
  live: 'https://hopetambala.github.io/style-dictionary-dlite'
image: /images/projects/dlite-tokens.gif
description: >-
  I build design systems at work and in my free time for fun projects!
  You can play around with this one right here on my website.
tech:
  - Style Dictionary
  - DTCG
  - CSS
  - React Native
---

If you've spent any significant amount of time talking to me about software engineering, there's a pretty good chance I've brought up design systems at some point in the conversation. Whether or not you prompted me to is a completely different story.

I've had the opportunity to work on a few professionally and figured it'd be interesting to take a stab at building one for all of my personal projects.

If you're wondering what a design token is, go ahead and change the theme of this website. Try Puente and then Kooky. Pay attention to what happens to the typeface I'm using for the headings as well as the colors.

![Cycling through the live token preview: Kooky (teal/yellow) in light and dark, Sneaks (near-monochrome ink + red) in light and dark, Puente (blue/yellow) in dark, and Survivor's Jungle theme (green) in light](/images/projects/dlite-tokens-brands.gif)

## How many different ways can I say blue?

When I first started working on **dLite**, I had a color palette. I could give a particular shade of blue a name, reference it wherever I wanted to use it and change it in one place. Cool.

Now let's say I use that same blue for the Puente logo, the heading on a page and the background of a button. I decide I want all of my buttons to be a darker blue. How do I go about doing that without also changing the color of my logo and all of my headings?

This is where I get a little particular about naming things. There's a difference between asking for `blue.500` and asking for the color I should use for a primary action. The latter is a decision I can make for each application, and again for each application in dark mode.

## And then I went and built a sneaker app.

I'd gone through the trouble of creating separate tokens for `color.brand` and `color.action-primary`. And then, because the two happened to be the same color in every brand I'd worked on, I'd gotten pretty comfortable using them interchangeably.

I wanted most of [SNEAKS](/sneaks/) to be black and white and to use this really vibrant red to draw your attention to the things you could interact with. All of a sudden it mattered which token I'd used for a button.

I ended up going back and using the tokens the way I'd intended for other engineers to use them.

## Getting this thing out of my own way

I write the tokens in JSON using the [Design Tokens Community Group format](https://www.designtokens.org/tr/2025.10/format/). I use [Style Dictionary](https://styledictionary.com/) to generate CSS custom properties for the web and JavaScript objects I can use in React Native. I publish both in the same [npm package](https://www.npmjs.com/package/style-dictionary-dlite-tokens).

That means I can use the same set of decisions about typography, color, spacing and even how things animate on this site, in [Puente Collect](/puente-collect/) and in [HablaLora](/hablalora/).

One of the more humbling aspects of working on a design system by yourself is that when you go to implement something and think, “Who in the world designed this API?” you generally have a pretty good idea.
