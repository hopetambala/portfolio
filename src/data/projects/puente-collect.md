---
title: Puente Collect
slug: puente-collect
category: nonprofit
categories:
  - nonprofit
  - apps
role: Software Engineer
date: '2023-08-01'
selectedProject: true
links:
  appstore: 'https://apps.apple.com/us/app/puente-collect/id1362371696'
  github: 'https://github.com/hopetambala/puente-reactnative-collect'
image: /images/projects/puente-collect-preview.webp
imageStill: /images/projects/puente-collect-still.webp
imageAlt: Puente Collect showing a Spanish interview form offline and a sample record waiting to sync.
description: >-
  I used to go through paper health records by candlelight in the
  Dominican Republic. A good bit of why I became an engineer started there.
tech:
  - React Native
  - Expo
  - Parse
---

I attribute a pretty significant portion of my career as a software engineer to the time I spent as a Peace Corps volunteer in the Dominican Republic.

There's something about going through paper health records by candlelight that really makes you appreciate the conveniences of modern technology. Electricity, for starters.

I co-founded [Puente Desarrollo Internacional](https://www.puente-dr.org/) to help identify and respond to health needs in communities like the one I lived in. **Puente Collect** is the mobile app I built for the folks going door to door interviewing families, documenting their living conditions and collecting health information.

## A little bit of context regarding my access to the internet

When Carly and I first started dating, I'd walk up hills around my volunteer site waving my phone in the air trying to get enough of a signal to talk to her. I was pretty motivated to make that phone call.

It'd be a little ridiculous of me to ask somebody to do that every time they finished filling out a form.

So you can conduct an entire interview offline. You can also switch between Spanish, Haitian Creole and English, starting with the very first screen you see when you open the app.

<figure class="case-wide case-phones">
  <a href="/images/projects/puente-collect-language-switch.png">
    <img src="/images/projects/puente-collect-language-switch.png" width="500" height="1084" loading="lazy" alt="Language selection with the interface already switched to Haitian Creole">
  </a>
  <a href="/images/projects/puente-offline.webp">
    <img src="/images/projects/puente-offline.webp" width="648" height="1407" loading="lazy" alt="An offline banner above the resident form explaining how the phone will save it">
  </a>
</figure>

## A newfound appreciation for paper

If I interviewed two families and handed you one sheet of paper, you'd probably ask me where the other one was.

While testing our sync functionality, I sent two household records to the server. I intentionally put some text where the latitude was supposed to go in one of them. The server saved the valid record, rejected the other one and told the phone the request was successful.

The phone, having done exactly what I'd told it to do, cleared both records from the queue.

I changed the API to report what happened to each individual record. Now the app hangs on to a form until the server confirms it's received that particular form. You can see what still needs to go through and retry it when you have service.

<figure class="case-wide case-phones">
  <a href="/images/projects/puente-waiting.webp">
    <img src="/images/projects/puente-waiting.webp" width="648" height="1407" loading="lazy" alt="One sample resident form waiting to sync, with a Retry button">
  </a>
  <a href="/images/projects/puente-synced.webp">
    <img src="/images/projects/puente-synced.webp" width="648" height="1407" loading="lazy" alt="The Offline Sync screen after the last queued record has gone through">
  </a>
</figure>

There are also a number of things people can do in the app now that previously required a phone call to me. Finding a record and correcting a spelling mistake, for example.

As much as I enjoy hearing from people, I'm particularly happy about that last one.

## A brief tangent about the settings screen

I used a library called Reanimated to get the rows on the settings screen to fade in and slide up ever so slightly, one after the other.

One of those rows was a switch I'd added to tone down the animations in the app.

I'll give you one guess as to which screen completely ignored that setting.

I'd gone through the trouble of writing a React hook called `useMotion` so I could account for people's motion preferences in one place. It would've been particularly useful had I used it here.

Now if you turn on Calm Mode in Collect, the animation is shorter. If you've asked your phone to reduce motion, the rows are just there.

I also put “On” and “Off” next to the switch. If you've ever tried to figure out what color something is on your phone in direct sunlight, you can probably appreciate why that'd be helpful to somebody going door to door.

While we're in Settings, take a look at what happens to the Environmental Health form when you switch over to dark mode.

<figure class="case-wide case-phones">
  <a href="/images/projects/puente-collect-forms-light.png">
    <img src="/images/projects/puente-collect-forms-light.png" width="1320" height="2868" loading="lazy" alt="The Collect Data screen in light mode with dark text on the light green Environmental Health card">
  </a>
  <a href="/images/projects/puente-collect-forms-dark.png">
    <img src="/images/projects/puente-collect-forms-dark.png" width="1320" height="2868" loading="lazy" alt="The same screen in dark mode with light text on the dark green Environmental Health card">
  </a>
</figure>

Both shades of green come from [dLite](/dlite-tokens/), the design system I use for Collect and Manage. Getting ahold of the appropriate shade of green was relatively easy. Figuring out *when* to ask for it tripped me up a bit.

I'd written a good bit of my styling logic outside of my React Native components, so it ran once when the file loaded. I moved that work into the components so they'd pick up the new colors every time you changed the theme.

If you're interested in what we do with all of the information we collect on those visits, I wrote about that over on [Puente Manage](/puente-manage/).
