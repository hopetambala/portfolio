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
  I wanted to keep my favorite darktable presets and make editing my photos
  a little easier. So I built a RAW photo editor for Mac.
tech:
  - Electron
  - Rust
  - WebGPU
---

If you've spent any time poking around [my photo journal](/journal/), you know I love taking pictures. What I didn't particularly love was paying Adobe every month to edit them.

So I switched from Lightroom to [darktable](https://www.darktable.org/). And honestly, I was really happy with how my photos were coming out. I'd even created a few presets for my Sony that I used on pretty much everything I shot.

But for the life of me I couldn't get comfortable with masking in darktable. All I wanted to do was brighten up someone's face without brightening up the entire picture.

Now, could I have spent a little more time learning how to use darktable? Absolutely.

I built a photo editor instead 😂

**phos** is a RAW photo editor I built for my Mac using Electron, Rust and WebGPU. I can open up a folder of pictures from a trip, pick out my favorites and start editing. All of my edits live in a little JSON file alongside each photo, so when I back up the folder, they come with it.

## I wanted to bring my presets with me

I'd already spent a good bit of time getting the colors just right in darktable. So I wrote a script that reads the settings from my darktable presets and turns them into what I call “Looks” in phos.

Here's a shot I took of the Arlington Theatre in Santa Barbara. Try toggling between the original and two of those Looks.

<figure class="project-comparison" aria-label="Compare the Arlington Theatre in phos">
  <label><input type="radio" name="phos-look" checked> Original</label>
  <a href="/images/projects/phos-original.webp" aria-label="View original at full size"><img src="/images/projects/phos-original.webp" width="1440" height="900" loading="lazy" alt="The Arlington Theatre in phos with no look applied."></a>
  <label><input type="radio" name="phos-look"> Light Filmic</label>
  <a href="/images/projects/phos-light.webp" aria-label="View Light Filmic at full size"><img src="/images/projects/phos-light.webp" width="1440" height="900" loading="lazy" alt="Light Filmic brightens the stucco and brings out the orange roof tiles."></a>
  <label><input type="radio" name="phos-look"> Dark Filmic</label>
  <a href="/images/projects/phos-dark.webp" aria-label="View Dark Filmic at full size"><img src="/images/projects/phos-dark.webp" width="1440" height="900" loading="lazy" alt="Dark Filmic deepens the shadows under the marquee and softens the color of the sky."></a>
</figure>

I build design systems for a living, so naturally I got hung up on the behavior of a reset button.

If you select **Light Filmic**, you'll see that Shadows goes from 0 to +50. Let's say I play around with that slider for a bit and decide I liked it better the way it was. I'd be pretty annoyed if I hit Reset and it went back to 0. I liked it at +50!

So each time I apply a preset, phos uses those values as the new defaults for that photo.

## And the masking?

See the people standing in the shade under the marquee? The white walls of the theater are already plenty bright. In phos I can draw an oval right over the folks standing there, soften the edges and bring up the exposure just in that spot.

Which is all I wanted to do in the first place.
