---
title: "Creating an accessible accordion component"
slug: "creating-accessible-accordion"
category: "professional"
categories:
  - professional
role: "Design System Engineer"
date: "2023-06-02"
selectedProject: false
links: {}
---

## Consolidate design patterns.

Our company hadn't agreed on what an accordion was. Since we had a gap in our design system, our product teams were creating their own patterns to replicate accordion behavior.

“Death to the accordion! Long live the accordion!” — an engineer

It was so interesting to see people's reactions to this work. Many engineers said, “Wait, I thought we already had an accordion?”

We had multiple custom implementations of “Expandable” components throughout the product. And since there was a vacuum, engineers and designers alike called anything with expandable behavior an accordion.

I studied accordions across multiple design systems and noted their core behaviors. I paid particular attention to the language we used to describe those behaviors and how we communicated the expanded or collapsed state of a section to screen readers using ARIA.

By reusing a few patterns across our product, I was able to demonstrate the usefulness of collapsing all of those implementations into one accessible, flexible component.

## Appreciate the business implications.

The accordion eliminated the need for multiple custom implementations of expandable components (sure, that's cool). But it's now being used in our clinician-facing tool to collapse and expand long sections of dense medical information.

I got to see a live demo of it being used in a context I wasn't expecting at all but that made perfect sense. That was particularly enjoyable for me.

It simplified our patterns across the board, yes, but more importantly, I was able to roll out an accessible solution that made it easier for clinicians to navigate a patient's electronic health record and focus on what they do best.
