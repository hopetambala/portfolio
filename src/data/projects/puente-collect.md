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
  Community health workers in the Dominican Republic can record a home
  visit offline and see which forms still need to sync.
tech:
  - React Native
  - Expo
  - Parse
---

On a home visit, a community health worker can finish an interview and walk out the door long before their phone gets a signal. For a while, that phone holds the only copy of the visit.

I built **Puente Collect** for Puente Desarrollo Internacional, a nonprofit I co-founded in the Dominican Republic. Our field teams used to record household conditions, resident information, and health surveys on paper. With paper, you knew exactly who had the form. On a phone, the word “saved” could mean two different things.

## At the door

A field worker can switch between Spanish, Haitian Creole, and English during setup. I made the welcome screens change language as soon as someone taps a choice, so they can read the rest of the instructions in that language.

A new resident record starts with consent. Once the resident agrees, the worker can link them to an existing household and add the forms for that visit. If the phone loses signal, a banner tells the worker the forms will stay on the device until they can sync.

![Language selection with the interface already switched to Haitian Creole](/images/projects/puente-collect-language-switch.png)
![An offline banner above the resident form explaining how the phone will save it](/images/projects/puente-offline.webp)

## When one of two records makes it

I wrote a test that sent two household records together. I deliberately put text into a latitude field on one of them. The server saved the valid record, refused the other, and reported success for the batch.

The phone took that as permission to clear both records. The worker could have seen an empty queue while one household was still missing from the database.

I changed the server to report partial failures and the phone to clear only the records it could confirm had arrived. I also gave follow-up forms a stable ID when they're saved offline. If a connection drops after the server saves a form but before the phone gets an answer, the next attempt carries the same ID so the server can recognize it.

## What the field worker sees

The Offline Sync screen lists what's still on the phone and gives the worker a way to retry. I wanted someone finishing a day of visits to be able to answer a simple question before heading home. Is there anything left to send?

![One sample resident form waiting to sync, with a Retry button](/images/projects/puente-waiting.webp)
![The Offline Sync screen after the last queued record has gone through](/images/projects/puente-synced.webp)

## On the next visit

A spelling correction used to mean a phone call to me. I built Find Records so a worker can look up the resident, correct the original entry, and check its history. The next person who visits can pick up the same record instead of starting a second one for the same person.
