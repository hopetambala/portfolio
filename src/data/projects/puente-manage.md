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

<figure class="case-wide">
  <a href="/images/projects/puente-manage-personas.png">
    <img src="/images/projects/puente-manage-personas.png" width="2366" height="968" loading="lazy" alt="Three role cards: The program manager (works in Manage, web): designs the survey, publishes it, watches submissions roll in; The surveyor (works in Collect, iOS &amp; Android): runs the survey door-to-door offline, syncs when back online; The data steward (back in Manage, web): merges duplicates, fixes gaps, standardizes community names, exports a clean dataset">
  </a>
</figure>

## Can we add a question to the survey?

I love this particular example because of how disproportionate the amount of work involved can be relative to what's being asked.

Let's say you want to ask a family where they get their drinking water. You know what the question is, what the possible responses are and whether or not you'd like the surveyor to be able to select more than one of them.

What exactly do you need me for at this point?

I built a form creator that lets you put those questions together yourself. When you publish the survey, the mobile app reads the form definition from Parse. You can change your mind about the wording of a question as many times as you'd like without either of us having to wait for Apple to approve a new release.

<figure class="case-wide">
  <a href="/images/projects/puente-manage-form-creator.gif">
    <img src="/images/projects/puente-manage-form-creator.gif" width="800" height="500" loading="lazy" alt="Dragging a &quot;Question - Text response&quot; block from the palette toward the Form Creator canvas">
  </a>
</figure>

One of the more interesting things about working on both applications is that I get to design the same question twice. Once for the person putting the survey together on their computer and again for the person asking the question on their phone.

Apparently I couldn't agree with myself on what constituted a medium amount of space between two form fields.

I use [dLite](/dlite-tokens/) to make those decisions in one place. The same package gives me JavaScript objects to use in React Native and CSS variables to use on the web.

I'd already used a variable called `--spacer-m` all over the form creator. I changed one line of CSS to point it to dLite's definition of medium and got to leave all of those components alone.

## Didn't I just delete that?

I actually use the drinking water question in my tests. Two of the possible responses are “River” and “Well.”

Let's say you delete “River.” It disappears. You save the survey, open it back up and, lo and behold, there's “River.”

At this point I had upwards of 230 tests for Manage. In every test that needed something from Parse, I'd mocked the response.

For those of you unfamiliar with mocking, I was essentially asking for a copy of the survey and then handing myself a copy of what I thought the survey should look like.

I set up a local Parse Server with an in-memory MongoDB database so I could go back and see what I'd actually saved. In the process of writing those integration tests I found three bugs in the form creator. This was one of them.

I was keeping track of the possible responses in two places. When you deleted an option, I updated the list you were looking at and neglected to update the one I sent to Parse.

I fixed that and wrote a unit test to make sure deleting an option updated the survey. The integration test saves the question with just “Well,” reads it back and checks that “River” is nowhere to be found.

Remember who else asks Parse for a copy of the survey? The person going door to door with Collect.

## How many communities did we visit?

Once people start submitting responses, you can review the forms in Manage and export the data as a CSV.

<figure class="case-wide">
  <a href="/images/projects/puente-manage-form-manager.gif">
    <img src="/images/projects/puente-manage-form-manager.gif" width="800" height="500" loading="lazy" alt="Form Manager loading then showing a table of built-in Puente forms (SurveyData, HistoryEnvironmentalHealth, Vitals, EvaluationMedical)">
  </a>
</figure>

For reference, take a look at *Ensanche Bermudez* and *Ensanches Bermudez* in the screenshot below.

If I asked you to count the number of communities we'd visited, you'd probably pause for a second and ask me if those were the same place. If I asked the database, it'd very confidently tell me we'd visited two.

<figure class="case-wide">
  <a href="/images/projects/puente-manage-curation-confirm.png">
    <img src="/images/projects/puente-manage-curation-confirm.png" width="2880" height="1800" loading="lazy" alt="A confirmation modal reading &quot;Rename all records in this group to &#x27;test&#x27;? This updates every matching record and cannot be undone,&quot; over the Community Audit tab showing grouped near-duplicate spellings like &quot;Ensanche Bermudez&quot; / &quot;Ensanches Bermudez&quot; each with an Apply button">
  </a>
</figure>

I built a tool that groups similar spellings together so somebody familiar with the community can review them. If they are in fact the same place, that person can correct the spelling across all of the associated records in one fell swoop.

I get pretty excited about automating tedious work. I'm a little less excited about giving a function I wrote the authority to decide whether or not two communities in the Dominican Republic are the same place.

The software also flags potentially duplicate household visits and incomplete surveys. Ideally we can get those questions back to the people who conducted the interviews while they still remember the visits.
