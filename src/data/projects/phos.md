---
title: phos
slug: phos
category: prototypes
categories:
  - prototypes
role: Software Engineer
date: '2026-08-01'
selectedProject: false
image: /images/projects/phos.webp
imageAlt: A phos filmstrip of Santa Barbara photographs. Find your frame. Shape the light. Keep the original.
description: >-
  I built a RAW photo editor for Mac around my own photography. I can sort
  through a shoot, develop a favorite, and back up every edit by copying
  one folder.
tech:
  - Electron
  - Rust
  - WebGPU
---

The Christmas lights were white. My photo editor turned them cyan. The test I wrote to catch color problems passed.

I built **phos**, a RAW photo editor for Mac, around the way I work on [my photographs](/journal/). I wanted to open a folder from a trip, pick a handful of frames, and start with the looks I'd dialed in for my camera. I wanted to keep the whole thing on my Mac, from the first pass through the photos to the final JPEG.

## The last photo comes first

My library had 6,165 photos when I tested the contact sheet. If I started making thumbnails from the beginning, the pictures I'd just taken would be the last ones ready.

I made the grid open on the newest row and put the visible photos first in line. Scroll back a few years and the queue changes priorities. In a test with thumbnails already cached, the first **14 photos appeared in 1.3 seconds**. It took 5.2 seconds to finish sorting the library by capture date.

I also changed what a click does. The first version opened the editor every time I clicked a frame. Try picking three shots of the same scene that way. Now a click selects, a double-click opens, and the filmstrip lets me step through the neighboring shots while I edit.

## What should Reset do?

I took this photo outside the Arlington Theatre in Santa Barbara. Switch between the three versions and watch the white stucco above the marquee. The histogram and the controls on the right change with the picture. Select the image to see it at full size.

<figure class="project-comparison" aria-label="Compare the Arlington Theatre in phos">
  <label><input type="radio" name="phos-look" checked> Original</label>
  <a href="/images/projects/phos-original.webp" aria-label="View original at full size"><img src="/images/projects/phos-original.webp" width="1440" height="900" loading="lazy" alt="The Arlington Theatre in phos with no look applied."></a>
  <label><input type="radio" name="phos-look"> Light Filmic</label>
  <a href="/images/projects/phos-light.webp" aria-label="View Light Filmic at full size"><img src="/images/projects/phos-light.webp" width="1440" height="900" loading="lazy" alt="Light Filmic brightens the stucco and brings out the orange roof tiles."></a>
  <label><input type="radio" name="phos-look"> Dark Filmic</label>
  <a href="/images/projects/phos-dark.webp" aria-label="View Dark Filmic at full size"><img src="/images/projects/phos-dark.webp" width="1440" height="900" loading="lazy" alt="Dark Filmic deepens the shadows under the marquee and softens the color of the sky."></a>
</figure>

Look at the Shadows slider. It starts at zero and jumps to **+50** when I choose Light Filmic. If I decide to go a little darker under the arches and then change my mind, where should the slider go when I reset it? Back to +50. Zero would undo part of the look I chose.

That small interaction shaped the editor. Each photo gets its own copy of the look's settings. The sliders show the values that actually produced the picture, and each group of controls remembers where it started.

## Why the lights turned cyan

I used Rust to unpack the RAW file and WebGPU to keep the photo on the graphics processor while I edit. To check my work, I ran the same calculations on the CPU and compared the two pictures. They agreed beautifully. They also shared the same mistake.

In a street photo I took at night, some of the Christmas lights were bright enough to overwhelm the sensor. My code rebuilt those highlights as a neutral gray. Then the next step adjusted the colors for the look I'd picked, taking those carefully neutral lights straight to cyan.

I worked backward. Given the color adjustments about to happen, what color would have to go in for white to come out? I calculated that once when the look loaded and used it to rebuild the highlights. The garland came out white.

The average color error barely moved. The lights occupied so few pixels that the number almost missed the first thing I saw. I started comparing full-resolution renders against darktable one processing step at a time, with a night street, a hazy city in daylight, and an overcast park. Each photograph caught something the others let through.

## What survives a backup

For the theater shot, phos writes a small file called `DSC04963.ARW.phos.json` beside the original. It holds my rating, the look I picked, and the adjustments I made afterward.

That gave me a simple test. Throw away the thumbnail cache and rebuild the library from the folder. If I gave the photo five stars and dialed the shadows back to +35, both decisions should still be there. Those are the parts of the photograph the camera can't give me a second time.
