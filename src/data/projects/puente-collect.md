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
imageAlt: Puente Collect saving a form offline, showing a record waiting to sync, and confirming the queue is clear.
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

![Language selection with the interface already switched to Haitian Creole](/images/projects/puente-collect-language-switch.png)
![An offline banner above the resident form explaining how the phone will save it](/images/projects/puente-offline.webp)

## A newfound appreciation for paper

If I interviewed two families and handed you one sheet of paper, you'd probably ask me where the other one was.

While testing our sync functionality, I sent two household records to the server. I intentionally put some text where the latitude was supposed to go in one of them. The server saved the valid record, rejected the other one and told the phone the request was successful.

The phone, having done exactly what I'd told it to do, cleared both records from the queue.

I changed the API to report what happened to each individual record. Now the app hangs on to a form until the server confirms it's received that particular form. You can see what still needs to go through and retry it when you have service.

![One sample resident form waiting to sync, with a Retry button](/images/projects/puente-waiting.webp)
![The Offline Sync screen after the last queued record has gone through](/images/projects/puente-synced.webp)

There are also a number of things people can do in the app now that previously required a phone call to me. Finding a record and correcting a spelling mistake, for example.

As much as I enjoy hearing from people, I'm particularly happy about that last one.

If you're interested in what we do with all of this information once we have it, I wrote about that over on [Puente Manage](/puente-manage/).
