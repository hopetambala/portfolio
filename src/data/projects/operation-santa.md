---
title: Operation Santa
slug: operation-santa
category: nonprofit
categories:
  - nonprofit
role: Software Engineer
date: '2026-12-16'
selectedProject: false
links:
  live: 'https://hopetambala.github.io/operation-santa/'
  github: 'https://github.com/hopetambala/operation-santa'
image: /images/projects/operation-santa.gif
description: >-
  I built the desktop app that helps the Pasadena Jaycees review letters to
  Santa, match gifts to families, and coordinate Christmas Eve visits.
tech:
  - Tauri
  - React
  - TypeScript
  - Rust
---

Since 1934, the [Pasadena Jaycees](https://pasadenajaycees.org/operation-santa/) have been answering children's letters to Santa with a visit on Christmas Eve. Hundreds of volunteers collect toys, pack gifts, and dress up as Santa, Mrs. Claus, and elves to deliver them.

I built **Operation Santa**, a desktop app for Mac and Windows that helps the Jaycees run the entire season, from the first family sign-up through Christmas Eve dispatch.

A child's letter does three jobs. It tells the committee which toys to look for, tells a volunteer what to pack, and gives Santa something personal to talk about at the door. One of my biggest design decisions was how much of that letter each person should see.

## Keeping up with sign-ups

Families keep signing up while volunteers are already correcting addresses and reviewing letters. I built an importer that matches each submission by ID, shows coordinators what's changed since the last import, and preserves their edits. They can pull directly from Airtable or drop in a CSV or Excel file.

I designed the review screens around the exceptions. The app checks addresses, catches possible duplicate sign-ups, and converts uploaded drawings and documents into printable pages. If a drawing fails to load or a child includes a phone number in a letter, the reviewer sees exactly what needs attention before it goes to print.

## Sharing the work without sharing the whole file

I used Tauri to pair a React and TypeScript interface with a Rust backend. The coordinator keeps the season and its backups encrypted on their computer. To split up letter review, they can send a volunteer an encrypted batch of letters and drawings with the families' addresses and contact details left out.

The coordinator can keep working while that batch is out. If two people edit the same letter, the app shows both versions when the volunteer returns it and lets the coordinator decide what to keep.

## From wish lists to packed gifts

Before the first bag gets packed, the committee needs to know where donations fall short. I designed a report that counts toy requests by age group and keeps first choices separate from backups. That way, a child asking for a soccer ball or a puzzle counts once on the shopping list. Sorters get individual wish lists without children's names or addresses.

Some families meet Santa at a pickup event before Christmas Eve. I gave that crew its own check-in sheet, RSVP tracking, and matching bag labels so they can start packing days before the delivery routes are final.

## Planning Christmas Eve

Coordinators told me the first version of my route planner sent teams through each other's neighborhoods. I'd put too much weight on getting everyone back at the same time. I rewrote it to group nearby buildings first, then balance visit and driving time. In [a simulation with 740 fictional families and 66 teams](https://hopetambala.github.io/operation-santa/routing/how-routes-are-planned/#why-it-works-this-way), the share of stops in another team's territory dropped from **38% to 18%**.

Each team gets a printed packet with directions, bag labels, and the children's original letters and drawings. My favorite detail is the print order. Santa reads the letters from the first stop to the last. The packing list runs backward, so the first family's gifts end up on top when the team opens the trunk.

## After the packets go out

I built the print system to remember what was on each page. If a family calls with a last-minute address correction, the coordinator can see which team leads to call and print just the pages that changed.

Once the season wraps up, a cleanup tool removes names, addresses, letters, and drawings from the season file and deletes its backups. The Jaycees can still count how many families and children they served without keeping a copy of every child's letter.

I also built a [browser demo and volunteer guides](https://hopetambala.github.io/operation-santa/) so a new volunteer can practice with fictional families before opening a real season file.
