---
title: Puente Manage
slug: puente-manage
category: nonprofit
categories:
  - nonprofit
role: Software Engineer
date: '2023-09-01'
selectedProject: true
links:
  github: 'https://github.com/hopetambala/puente-react-nextjs-platform'
description: >-
  What do we do with all of those forms once we get back from visiting
  families? This is the other half of the software I built for Puente.
tech:
  - Next.js
  - Parse
  - GraphQL
image: /images/projects/puente-manage-hero.gif
---

So you've gone door to door, interviewed a bunch of families and collected an exorbitant amount of information about the health needs of a community. Awesome.

What do you do with all of that information?

I co-founded Puente in the Dominican Republic, and for a good portion of my time working on the software I've been the only engineer working on it. As you can probably imagine, I have a vested interest in making sure that people can do quite a bit without having to get in touch with me.

**Puente Manage** is the web application I built for the folks who put together our surveys and make sense of the responses we get back through [Puente Collect](/puente-collect/).

![Three role cards: The program manager (works in Manage, web): designs the survey, publishes it, watches submissions roll in; The surveyor (works in Collect, iOS & Android): runs the survey door-to-door offline, syncs when back online; The data steward (back in Manage, web): merges duplicates, fixes gaps, standardizes community names, exports a clean dataset](/images/projects/puente-manage-personas.png)

## Can we add a question to the survey?

I love this particular example because of how disproportionate the amount of work involved can be relative to what's being asked.

Let's say you want to ask a family where they get their drinking water. You know what the question is, what the possible responses are and whether or not you'd like the surveyor to be able to select more than one of them.

What exactly do you need me for at this point?

I built a form creator that lets you put those questions together yourself. When you publish the survey, the mobile app reads the form definition from Parse. You can change your mind about the wording of a question as many times as you'd like without either of us having to wait for Apple to approve a new release.

![Dragging a "Question - Text response" block from the palette toward the Form Creator canvas](/images/projects/puente-manage-form-creator.gif)

Once people start submitting responses, you can review the forms in Manage and export the data as a CSV.

![Form Manager loading then showing a table of built-in Puente forms (SurveyData, HistoryEnvironmentalHealth, Vitals, EvaluationMedical)](/images/projects/puente-manage-form-manager.gif)

## How many communities did we visit?

For reference, take a look at *Ensanche Bermudez* and *Ensanches Bermudez* in the screenshot below.

If I asked you to count the number of communities we'd visited, you'd probably pause for a second and ask me if those were the same place. If I asked the database, it'd very confidently tell me we'd visited two.

![A confirmation modal reading "Rename all records in this group to 'test'? This updates every matching record and cannot be undone," over the Community Audit tab showing grouped near-duplicate spellings like "Ensanche Bermudez" / "Ensanches Bermudez" each with an Apply button](/images/projects/puente-manage-curation-confirm.png)

I built a tool that groups similar spellings together so somebody familiar with the community can review them. If they are in fact the same place, that person can correct the spelling across all of the associated records in one fell swoop.

I get pretty excited about automating tedious work. I'm a little less excited about giving a function I wrote the authority to decide whether or not two communities in the Dominican Republic are the same place.

The software also flags potentially duplicate household visits and incomplete surveys. Ideally we can get those questions back to the people who conducted the interviews while they still remember the visits.
