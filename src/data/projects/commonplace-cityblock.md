---
title: Commonplace @ Cityblock
slug: commonplace-cityblock
category: design-systems
categories:
  - design-systems
role: Sr. UX Engineer
date: '2024-04-01'
selectedProject: false
links:
  live: 'https://commonplace.design'
description: >-
  I went from building tools for care teams at Cityblock to leading
  design and engineering for Commonplace, the design system we used to build them.
tech:
  - React/TS
  - GraphQL
  - Figma
image: /images/projects/commonplace-cityblock.gif
---

Prior to leading the design and engineering efforts for **Commonplace**, I was a full-stack engineer on one of Cityblock's care delivery teams. Which, in hindsight, was a pretty advantageous position to be in when I started working on the design system.

I was building components for the very people whose job I'd previously been doing.

As a product engineer, if I needed to build something for a clinician, one of the first things I'd want to know was whether or not somebody else had already built it. You'd think that'd be a relatively easy question for the person leading the design system to answer.

## “Wait, I thought we already had an accordion?”

I got this reaction from quite a few engineers when I started working on our accordion component.

To be fair, if you went through the product, you could point to quite a few places where you could click on something and expand or collapse a section of content. We had several implementations of what people were calling an accordion. We just hadn't agreed on what an accordion was.

A good bit of my job involved working through these discrepancies with designers in Figma and engineers in React and TypeScript. What behaviors did all of these implementations have in common? What was particular to the experience a team was building? And how much of that did we want to be responsible for maintaining in Commonplace?

Having worked on the care delivery team, I really appreciated getting to see a demo of the accordion being used to organize lengthy sections of a patient's electronic health record. For all the time I'd spent thinking about how people might use this thing, I hadn't even considered that particular use case.

I wrote a little more about [how we went about building the accordion](/creating-accessible-accordion/).
