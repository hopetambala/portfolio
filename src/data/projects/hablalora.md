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
  I built a Spanish practice app for the conjugations I’d forgotten since
  the Peace Corps. It knows when a missing accent changes the answer.
tech:
  - React Native
  - Expo
  - TypeScript
---

I learned Spanish in the Peace Corps. As I got out of practice, I could still recognize a verb on the page and then get stuck halfway through a sentence trying to find the right ending.

I built **HablaLora** to practice that moment. It gives me a verb, a tense, and a person. I have to come up with the word and type it.

One of the trickiest decisions was what to do when I got every letter right.

## The accent that changes the answer

*Hablo* means “I speak.” *Habló* means “he spoke” or “she spoke.” My first version stripped accents before comparing answers to make typing on a phone easier. It would happily give me credit for the wrong person and the wrong tense.

I checked every conjugation in the app. Across 504 verbs, **5,258 forms** became indistinguishable from another form of the same verb once the accents came off.

Now the app checks each verb's own table. Type *comi* for *comí* and it lets that pass. Type *hablo* for *habló* and it shows the two forms side by side, calls out the accent, and marks the answer for review.

![A practice question asking for the past tense of hablar](/images/projects/hablalora-question.webp)
![The answer screen comparing hablo with habló and highlighting the missing accent](/images/projects/hablalora-accent.webp)

## Remembering exactly what I missed

I might get *hablo* right every time and still stumble over *habló*. If I kept one score for the whole verb, the easy answers would bury the one I needed to practice.

I gave each combination of verb, tense, and person its own review schedule. A miss brings that form back for review the next day. After two correct reviews in a row, the interval stretches to six days. The other forms keep their own schedules.

## Finding the pattern

Sometimes the problem is bigger than one ending. If I keep missing *pienso* and *quiero*, I can pull together a session of verbs where the stem changes from *e* to *ie*. I can also save a personal list and work through just those verbs.

I built the quizzes in React Native and bundled the verb tables and pronunciation audio with the app. I can hear the word, look up the rest of its forms, and finish a session offline.
