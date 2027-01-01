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
  liveLabel: MCP playground
  cli: 'https://hopetambala.github.io/style-dictionary-dlite/cli.html'
  github: 'https://github.com/hopetambala/style-dictionary-dlite'
image: /images/projects/dlite-mcp-cli.gif
imageStill: /images/projects/dlite-mcp-cli.png
imageAlt: >-
  The dLite MCP playground looks up Puente's button tokens and compares passing
  label contrast in Puente with a failed check in Kooky.
description: >-
  I gave Codex access to my design system through MCP. We checked one button
  across seven themes and found a contrast issue on my own website.
intro: >-
  If I can ask an AI agent to build a feature, I'd like for it to be able to ask
  my design system a few questions of its own.
tech:
  - MCP
  - TypeScript
  - Node.js
  - Style Dictionary
---

I spend a good bit of my time as a design systems engineer figuring out how to get documentation in front of another engineer right when they need it.

Now let's say that engineer opens up Codex, describes the feature they'd like to build and goes off to grab a cup of coffee.

Who exactly did I write all of that documentation for?

I built a [Model Context Protocol (MCP) server](https://hopetambala.github.io/style-dictionary-dlite/mcp.html) for [dLite](/dlite-tokens/), the design system I use for my personal projects. MCP gives an agent a way to find out what tools my design system makes available and call them while it's working on a feature.

## How much do I need to know about a button?

In [Puente Collect](/puente-collect/), you can interview a family without an internet connection. If you get back to the office and one of your forms doesn't sync, you can retry it.

Let's say I want to make **Retry** the primary action on that screen. Here's about as much direction as I'd like to give the agent.

> Use dLite to make Retry the primary action in Puente Collect. Show me how it'll look in light and dark mode and check that I can read the label in both.

For reference, here's what I named the React Native property for the color of that label.

`tkDliteSemanticColorTextOnPrimary`

Apparently I had quite a bit to say.

The agent can call `dlite_find_tokens` to look up `action-primary` and `text-on-primary` in the Puente theme. It gets back the CSS variable, the React Native key and the value of each token. That gives it the names to use in the code and the colors to show me in a preview.

<figure class="puente-button-example">
  <div data-brand="puente/default" data-mode="light"><span>Retry</span>Light · 5.66:1</div>
  <div data-brand="puente/default" data-mode="dark"><span>Retry</span>Dark · 7.05:1</div>
  <figcaption>Puente's primary button colors and the label contrast ratios returned by dLite.</figcaption>
</figure>

Did you notice what happened to the word “Retry”?

Had I told the agent to use white text, I would've been pretty happy with the first button. I would've had a few questions about the second one.

With `dlite_contrast`, the agent can check the label against the button background in each mode. dLite returns the contrast ratio, the minimum for that pairing and whether it passed. Both of Puente's buttons cleared the 4.5:1 minimum.

## How about the rest of them?

This is the part of the exercise where I probably should've quit while I was ahead.

While putting this page together, I had Codex ask my [hosted MCP server](https://hopetambala.github.io/style-dictionary-dlite/mcp.html#connect) for every theme in dLite. It used the results of `dlite_list_themes` to run that same contrast check in light and dark mode for each one.

Of the fourteen combinations in version 0.5.5, two failed. White text on Kooky's teal came back at 2.82:1. White text on the default Survivor orange came back at 3.28:1.

If you're wondering which theme I picked as the default for this very website, it's Survivor.

Here's what I love about that follow-up question. I didn't have to give Codex a list of the themes, tell it what I'd named them or explain how to calculate contrast. If I add an eighth theme to the catalog tomorrow, I can ask the exact same question and it'll have an eighth theme to check.

I built the server around the same [command line tools](https://hopetambala.github.io/style-dictionary-dlite/cli.html) I use locally. A designer working in Claude can ask about those colors without installing my npm package. An engineer working in Codex can point dLite at a local project and have it check the generated CSS. I have to explicitly enable writes before the agent can use dLite to rebuild those files.

You can [try it in the playground](https://hopetambala.github.io/style-dictionary-dlite/mcp.html#playground). Choose **Check contrast**, switch from Puente to Kooky in light mode and click **Run tool**. Expand **Tool call & result JSON** to see an example of what the agent sends and what it gets back.

## Where I think design systems are headed

I think maintaining an MCP server is going to be as much a part of my job on a design systems team as maintaining a component library. I can see an engineer using my design system every day without ever opening up the documentation site.

The part of an agentic workflow I'm most interested in is what happens **before the agent writes any code**.

Let's say I have fifteen interviews waiting to sync. Do I really want fifteen big blue **Retry** buttons on the screen? What if fourteen of those interviews synced successfully and there's only one left?

Today, dLite can tell an agent what colors to use for all fifteen of those buttons. I'd love to give it an MCP tool that lets it look up how we've handled failed submissions elsewhere in the product. It could show me the component we used, explain when a single **Retry all** button makes sense and ask me what should happen if only one form fails.

That's a conversation I'd typically have with a product engineer in a design review. I'd like to give the agent the benefit of that conversation while it's still figuring out what to build.
