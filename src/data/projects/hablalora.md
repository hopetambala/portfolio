---
title: HablaLora
slug: hablalora
category: apps
categories:
  - apps
role: Full-Stack Engineer
date: '2026-05-01'
selectedProject: true
links:
  appstore: 'https://apps.apple.com/us/app/hablalora/id6762737766'
  website: 'https://hablalora.netlify.app/'
image: /images/projects/hablalora-preview.webp
imageStill: /images/projects/hablalora-still.webp
imageAlt: HablaLora asking for a Spanish verb form, explaining a missed accent, and showing the verb library.
description: >-
  I learned Spanish in the Peace Corps. A few years removed from the
  Dominican Republic, I figured I could use a little help conjugating verbs.
tech:
  - React Native
  - Expo
  - TypeScript
---

You would think that after spending a few years living in the Dominican Republic, I'd have a pretty good handle on Spanish verb conjugations.

And I did! Emphasis on the *did*.

What's been particularly frustrating about getting out of practice is that I can read a word, tell you exactly what it means and then get halfway through a conversation with somebody and have absolutely no idea how to conjugate that same verb.

So I built **HablaLora**. Give me a verb, tell me who I'm talking about and what tense I'm speaking in, and make me actually type out the answer.

## How particular do I want to be about accents?

I initially decided to give myself a little grace here. Typing accents on a phone can be a little cumbersome, so I stripped the accents off both words before comparing them.

For those of you who speak Spanish, you can probably see where I'm going with this.

![A practice question asking for the past tense of hablar](/images/projects/hablalora-question.webp)
![The answer screen comparing hablo with habló and highlighting the missing accent](/images/projects/hablalora-accent.webp)

*Hablo* means “I speak.” *Habló* means “he spoke” or “she spoke.” I've managed to change both the person and the tense of the verb and my application's congratulating me on a job well done.

Out of curiosity, I went through all 504 verbs in the app. **5,258 conjugations** became indistinguishable from another conjugation of the same verb once I removed the accents.

I ended up using the conjugation tables themselves to determine when I could be lenient. If I type *comi* for *comí*, the app gives me credit. If I type *hablo* for *habló*, I get to see both answers and a little explanation of what I just said.

## I'd also like to stop practicing the things I already know.

I can get *hablo* right a hundred times and still mess up *habló*. So I keep track of how I'm doing with each individual conjugation. If I get one wrong, I'll see it again the next day. Get it right twice in a row and I get six days before I have to deal with it again.

Every once in a while it's helpful to practice a whole bunch of verbs that behave similarly. I can pull together a quiz just on verbs where the *e* changes to *ie*, like *pensar* and *querer*.

I bundled the verb tables and pronunciation audio with the React Native app, so I can practice offline as well.
