---
title: dLite MCP/CLI
slug: dlite-mcp-cli
category: design-systems
categories:
  - design-systems
role: Design Engineer
date: '2026-12-31'
selectedProject: true
links:
  live: 'https://hopetambala.github.io/style-dictionary-dlite/mcp.html'
  cli: 'https://hopetambala.github.io/style-dictionary-dlite/cli.html'
  github: 'https://github.com/hopetambala/style-dictionary-dlite'
image: /images/projects/dlite-mcp-cli.gif
imageStill: /images/projects/dlite-mcp-cli.png
imageAlt: >-
  The dLite MCP playground flags an edited stylesheet and shows four contrast
  failures after the body text is changed to white.
description: >-
  I wrote a command to tell me if I'd forgotten to run another command. Turns
  out the order in which I run the two is pretty important.
tech:
  - TypeScript
  - Node.js
  - MCP
  - Style Dictionary
---

Have you ever had to highlight an entire paragraph on somebody's website to be able to read it?

If you'd like to see how easy it is for me to do that to you, go to the [dLite MCP playground](https://hopetambala.github.io/style-dictionary-dlite/mcp.html#playground). Choose **Lint contrast**, select **Edited CSS · white body text** and click **Run tool**.

I changed one line of CSS in a sample project and got four errors back.

## Where else am I using that color?

I use the same [design token](/dlite-tokens/) for the text you're reading here and for the text on a card, for example. The card can have a different background than the page it sits on. If I'm going to tell you it's OK to use that text color, it'd be pretty helpful to know what you're putting it on.

So I built a command into the [dLite command line interface (CLI)](https://hopetambala.github.io/style-dictionary-dlite/cli.html) that checks those combinations. In the example, `lint` checks the body text against the page background and three different surfaces. On two of them I've managed to put white text on a white background.

Now try **Check generated files** with that same edit. All it tells me is that somebody changed `variables.css`. Well, yes. I did.

## Did I remember to run the build?

For a little bit of context, I write my design tokens in JSON. I run `build` to generate the CSS for my websites and the values I use in React Native.

Let's say you and I are working on the same project. I make a change to the JSON, commit it and ask you to review my pull request. I forget to include the updated CSS. Which version of my changes are you looking at when you pull up the website?

I wrote `check` to build a second copy in a temporary directory and compare it to the files I gave you. That way I can catch my mistake before I ask you to spend any time reviewing it.

Incidentally, if the first thing I do in continuous integration is run `build` and the second thing I do is run `check`, I've done a really good job of verifying that I just ran `build`.

## What if I ask an agent to do it?

I'd like to be able to ask the agent working on my pull request whether I remembered to include all of the files. I'd also like those files to be in the same state I left them in when I asked the question.

I built a Model Context Protocol (MCP) server for dLite so an assistant like Codex can use the same tools I use in my terminal. If I point the server at a project on my computer, Codex can check the files and flag contrast issues. I have to explicitly enable writes before it can use the server to rebuild anything.

You can also [connect to the hosted version](https://hopetambala.github.io/style-dictionary-dlite/mcp.html#connect) and ask what color I use for a primary button in [Puente](/puente-collect/). You don't need a copy of my project for that.

For reference, it's `#1b5fdb`. Unless you're in dark mode, in which case it's `#70a1fc`.

Personally, I would've told you blue.
