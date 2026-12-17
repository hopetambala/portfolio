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
  Two taps to pick up the pace, one to ease off. Try coaches you through
  a first triathlon from your Apple Watch.
tech:
  - SwiftUI
  - watchOS
  - HealthKit
---

The easiest tap to miss was the one that mattered most. At the end of a run, the watch would give a little tap to say the workout was over. Sometimes Apple's activity rings closed at the same moment. Between that second alert and the motion of running, athletes missed the finish.

I built **Try** to coach someone through their first Sprint or Olympic triathlon. The whole idea was that you could leave your phone at home and follow a workout by feel. That meant I had to make the finish feel different from the start of another interval.

## What a tap means

Two rising taps mean it's time to work. One falling tap means ease off. I gave the finish the longest pattern in the app, five beats ending with the strongest tap the watch can give. You only feel it once per workout.

I also had to decide when the watch should stay quiet. Two cues too close together can feel like a single instruction. Try spaces them out and lets the finish override the usual wait. I wrote the rules that space those cues out in Swift so I could test the timing without running a workout for every change.

![Try during a warm-up, with time remaining and heart rate on the watch face](/images/projects/try-watch.jpg)

## What belongs on the phone

On the watch, you see the interval, the time left, and your heart rate. On the iPhone, you can look ahead and ask why the plan gets easier in week four, or what you'd give up by swapping a swim for a ride.

The plans run twelve weeks for a Sprint and sixteen for an Olympic. Both work toward the first time you get off the bike and immediately start running. Once you've tried that transition in training, Try walks you through the order of events on race morning, including what happens between sports.

![A lighter fourth week in the Sprint plan](/images/projects/try-week.webp)
![A race-day walkthrough with the swim, bike, and transitions in order](/images/projects/try-race.webp)

## Coming back after a lost week

Say you miss weeks five and six. Race day hasn't moved, but week seven assumes you did two weeks of training that never happened.

I made Try keep the familiar training days and change the work on them. After a two-week break, the first week back drops the hard intervals and aims for about 70% of the planned volume. The second steps up to 85%. The missed workouts stay in the past.

The watch records sessions with HealthKit. The plan and workout history stay on your devices, so the next time you open Try, you can go straight to today's session.
