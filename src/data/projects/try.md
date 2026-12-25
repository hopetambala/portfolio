---
title: Try — Your Triathlon Coach
slug: try
category: apps
categories:
  - apps
role: Software Engineer
date: '2026-10-11'
selectedProject: true
links:
  appstore: 'https://apps.apple.com/us/app/try-your-triathlon-coach/id6796889717'
  website: 'https://try-coach.netlify.app/'
image: /images/projects/try-preview.webp
imageStill: /images/projects/try-still.webp
imageAlt: Try on Apple Watch showing a warm-up, a run interval workout, and a race rehearsal.
description: >-
  I built an Apple Watch app to coach you through your first triathlon.
  A good bit of the coaching involves tapping you on the wrist.
tech:
  - SwiftUI
  - watchOS
  - HealthKit
---

There's something inherently interesting to me about an application that you should be able to use without ever really looking at it.

I mean, ideally, if you're swimming, biking or running, you have a few other things you should probably be paying attention to.

I built **Try** for somebody who's interested in doing their first triathlon and hasn't quite convinced themselves they can do one yet. Hence the name.

## How do I tell you to run faster?

If I were running alongside you, I could just tell you. For the sake of this example, we're going to make the very generous assumption that I'm keeping up with you.

I wanted to see how much of that coaching I could do through the haptic feedback on an Apple Watch. Two taps that get progressively stronger mean pick up the pace. If you feel a tap that trails off, you can ease up a bit. You can leave your phone at home and listen to your music uninterrupted.

![Try during a warm-up, with time remaining and heart rate on the watch face](/images/projects/try-watch.jpg)

What I hadn't accounted for was that around the time you finish exercising there's a pretty good chance you'll close one of your activity rings. And how does Apple congratulate you on closing a ring?

It taps you on the wrist.

People were missing the cue that they were done running. So I gave the end of the workout its own sequence of five beats, saved the strongest tap for last and made sure nothing else in Try used that pattern.

## What happens if I miss a couple weeks?

I put together a 12-week training plan for a Sprint triathlon and a 16-week plan for an Olympic distance triathlon. On your phone you can look through the workouts, see why you're taking it a little easier in week four and get an idea of what to expect on race day.

![A lighter fourth week in the Sprint plan](/images/projects/try-week.webp)
![A race-day walkthrough with the swim, bike, and transitions in order](/images/projects/try-race.webp)

Let's say you get through the first four weeks of training, life happens and you don't work out at all for the next two. Your race is still on the same day. Picking up where you left off is going to make for a pretty interesting race week.

I wrote the scheduling logic in Swift so that when you come back, you can keep the days you'd set aside to train. For that first week back, I take out the hard intervals and cut the volume down to about 70% of what was originally scheduled. The following week you're back up to about 85%.

And no, you don't owe me two weeks' worth of workouts.
