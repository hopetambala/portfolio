---
title: Construct
slug: construct
category: design-systems
categories:
  - design-systems
role: Design and Software Engineer
date: '2026-12-30'
selectedProject: false
links:
  website: 'https://construct-publishers.vercel.app/'
image: /images/projects/construct-preview.mp4
imageStill: /images/projects/construct-still.png
imageAlt: The same lighthouse story in a folded newspaper, on a desktop homepage and on a phone.
description: >-
  I worked on ad tech at The Washington Post. Here's how that shaped the way
  I taught an AI agent to redesign a local newspaper.
intro: >-
  I spent almost two years building advertising products at The Washington
  Post. When I asked an AI agent to redesign a local paper, I wanted to see
  what it would do with the ads.
tech:
  - Python
  - Next.js
  - dLite
  - Sanity
---

I was a software engineer on The Post's Research, Experimentation and Design team (RED). We built advertising products for The Post, its advertisers and other publishers. Part of my job was connecting Zeus, The Post's ad rendering engine, to the other tools we used in-house.

Now, say you're halfway through reading a story on your phone and an ad loads a few paragraphs above you. If I didn't account for the height of that ad when I laid out the page, you just lost your place.

I built **Construct**, a set of tools in Python, to walk an AI agent through a redesign. One of the things I have it do is figure out how much room to leave for an ad on a phone and on a desktop before the ad loads.

## Take a look at the ad.

Here's the homepage of *Altadena Now*, a local newspaper in Southern California. On my phone, I could see the entire banner at the top of the page asking Eaton Fire survivors to take a survey.

I could also see the “A” in *Altadena Now*.

The homepage was 1,185 pixels wide. My screen was 390 pixels wide. I put together a redesign of the paper on my own. (Nobody at *Altadena Now* asked me to do this.)

<figure id="mobile-homepage" class="case-pair" aria-label="Altadena Now homepage on a phone">
  <a href="/images/projects/construct/before-home-mobile.jpg"><span>Before</span><img src="/images/projects/construct/before-home-mobile.jpg" width="780" height="1688" loading="lazy" alt="Only the left side of the paper fits. The masthead, lead photo and headline all run off the right edge."></a>
  <a href="/images/projects/construct/after-home-mobile.jpg"><span>My redesign</span><img src="/images/projects/construct/after-home-mobile.jpg" width="780" height="1688" loading="lazy" alt="The full Altadena Now masthead, headline and summary fit above the photo of the LA County supervisors."></a>
  <figcaption>Same homepage, same 390-pixel screen. I took both screenshots on October 17, 2026.</figcaption>
</figure>

In my version, you can read the name of the paper and the lead story's headline before you get to an ad.

I also wanted to make sure you could tell what somebody paid to put on the page and what the newsroom reported. So one of the things I have Construct look for is the word “Advertisement.” It found 41 of those labels across 25 pages of my redesign, including the homepage.

## I already had a design system.

I'd gone through the trouble of building [dLite](/dlite-tokens/) so I could reuse a lot of the decisions I'd made about typography, color and spacing across my projects. I figured I'd give the agent access to it, too.

Now, I can tell you exactly which token to use for the font size of a headline. How do I tell you which of the headlines on the front page of a newspaper I want you to read first?

Take a look at the picture of the five LA County supervisors. On the original site, you have to get past all five of them to find out what the story's about. I moved the headline and the first few lines of the story to the left of the photo. On a phone, I put them above it.

<figure id="desktop-homepage" class="project-comparison case-switch" aria-label="Compare the desktop homepages">
  <label><input type="radio" name="construct-home" checked> Before</label>
  <a href="/images/projects/construct/before-home-desktop.jpg"><img src="/images/projects/construct/before-home-desktop.jpg" width="1440" height="900" loading="lazy" alt="The original desktop homepage places a large group photo in the center and the Eaton Fire case management headline underneath it."></a>
  <label><input type="radio" name="construct-home"> My redesign</label>
  <a href="/images/projects/construct/after-home-desktop.jpg"><img src="/images/projects/construct/after-home-desktop.jpg" width="1440" height="900" loading="lazy" alt="The redesigned desktop homepage puts the lead headline and summary to the left of the same photograph, with local events on the right."></a>
  <figcaption>Switch between the two desktop layouts to see where the headline went. Select either screenshot to open it at full size.</figcaption>
</figure>

## What am I actually checking for?

Before the agent writes any code, it has to go through the existing site and account for the pages and the content on them. For a newspaper, I got pretty particular about what the agent could edit. It can change how a reporter's story is laid out. It has to leave what the reporter wrote alone.

For instance, the headline on this school board story takes up five lines on my phone. I could've made my life a whole lot easier by shortening it. I also would've made myself an editor at *Altadena Now*.

<figure id="school-board" class="case-pair" aria-label="A school board story on a phone">
  <a href="/images/projects/construct/before-detail-mobile.jpg"><span>Before</span><img src="/images/projects/construct/before-detail-mobile.jpg" width="780" height="1688" loading="lazy" alt="The newspaper sidebar fills much of the phone screen and the right side of the school board headline is cut off."></a>
  <a href="/images/projects/construct/after-detail-mobile.jpg"><span>My redesign</span><img src="/images/projects/construct/after-detail-mobile.jpg" width="780" height="1688" loading="lazy" alt="The complete headline wraps over five lines above the summary, byline, publication date and sharing link."></a>
  <figcaption>I kept the entire headline. Even the bit about the staff-facilitated community committee.</figcaption>
</figure>

Construct builds the site in Next.js and sets up the content in Sanity so an editor can go in and change it. I use Playwright to open the pages at phone and desktop widths, take screenshots and measure things like the size of the type and the length of a line of text.

On my version of *Altadena Now*, the homepage measured 390 pixels across on that same 390-pixel screen. Cool. I could write a test for that.

I still wanted to know which story caught your eye first. So I have the agent spell out the order in which it expects you to notice things on the page, then go back and review the screenshots against what it said it was going to do. If the code changes, it has to do that again.

## I got to grade my own website.

Have you ever gotten to the end of a really long line of text, gone all the way back to the left side of the page and started reading the exact same line again?

That's one of the things I'm trying to avoid when I lay out a story. I gave Construct a rule of thumb. If a line in a paragraph runs longer than 75 characters, flag it so I can take a look.

I used Construct to build [the website for Construct](https://construct-publishers.vercel.app/). Sure enough, it flagged the paragraph where I explain how I'm going to review *your* website.

<figure id="line-length" class="case-pair case-lines" aria-label="How the width of a paragraph changes where the text wraps">
  <a href="/images/projects/construct/before-planning.png"><span>Before · 81 characters on the longest line</span><img src="/images/projects/construct/before-planning.png" width="1400" height="364" loading="lazy" alt="The first draft of Website planning fits on three long lines. The first line ends with the word correction."></a>
  <a href="/images/projects/construct/after-planning.png"><span>After · 69 characters on the longest line</span><img src="/images/projects/construct/after-planning.png" width="1400" height="364" loading="lazy" alt="With less room across the page, the same paragraph wraps to four shorter lines. The word correction starts the second line."></a>
  <figcaption>I put the original draft back in both layouts so you can see what changed when I adjusted the width.</figcaption>
</figure>

Take a look at the word “correction.” I gave the paragraph a little less room across the page and “correction” dropped down to the next line. Same words, same font size. Now there are four shorter lines to read and it's a little easier to find the beginning of the next one.

I spend a good bit of my time working on design systems trying to get feedback from the engineers who use them. In this particular instance, I heard back almost immediately.

## I'm always trying to one-shot my work.

I'd love to be able to give the agent a link to a newspaper, ask it to redesign the website and have it get everything right on the first go-round.

Now, say the agent gave me back that school board story and the page fit perfectly on my phone. Somewhere along the way it took “staff-facilitated community committee” out of the headline. Would my 390-pixel test have caught that? Nope.

That's what's so cool to me about building an agentic harness. I get to take what I know about web development and journalism engineering and work those rules into Construct. The next time I ask it to redesign a newspaper, it already knows to make room for every word of the headline, however many lines that takes.

I mean, the amount of work I'm willing to do to get something done in one shot is pretty awesome!
