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
  The dLite MCP playground checks primary button contrast in Puente, Kooky
  and Survivor. Survivor's white label on orange passes at 5.07:1.
description: >-
  I asked Codex to check one button across seven themes. Here's how I used
  MCP to find a contrast issue on my own website and check the fix.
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

<figure class="dlite-button-example">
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

## Did I fix the button?

Take a look at the little dot next to my name at the top of this page. In Survivor's light mode, I was using the same orange for that dot and the background of the **MCP playground** button.

I kept that orange for the dot and picked a darker shade for `action-primary`. I did the same thing with Kooky's teal.

<figure class="dlite-button-example">
  <div data-brand="kooky/default" data-mode="light"><span>Retry</span>Kooky · 6.82:1</div>
  <div data-brand="survivor/default" data-mode="light"><span>Retry</span>Survivor · 5.07:1</div>
  <figcaption>Here's that same Retry button in light mode with the new colors from dLite 0.5.6.</figcaption>
</figure>

So what would've happened to the button on this page if all I'd done was update the npm package?

Absolutely nothing.

The button was still using `primary`, just like the dot. I switched it over to `action-primary` and had Codex compare the colors in the browser with the ones dLite returned.

I also had Codex repeat the original check through MCP with version 0.5.6. **The label passed in all fourteen combinations**, including when I hovered over the button or pressed it.

I got a bit more curious about Kooky and the three Survivor themes. What about links? Muted text? The outline you see when you tab to a button? Of the [440 contrast checks across those four themes](https://github.com/hopetambala/style-dictionary-dlite/blob/v0.5.6/docs/a11y-tokens.md#kooky-and-survivor-contrast-in-056), 120 had failed in 0.5.5. All 440 passed in 0.5.6.

Here's what I love about that follow-up question. I didn't have to give Codex a list of the themes or explain how to calculate contrast. If I add an eighth theme tomorrow, I can ask the exact same question and it'll have an eighth theme to check.

I built the server around the same [command line tools](https://hopetambala.github.io/style-dictionary-dlite/cli.html) I use locally. A designer working in Claude can ask about those colors without installing my npm package. An engineer working in Codex can point dLite at a local project and have it check the generated CSS. I have to explicitly enable writes before the agent can use dLite to rebuild those files.

You can [try it in the playground](https://hopetambala.github.io/style-dictionary-dlite/mcp.html#playground). Choose **Check contrast**, switch to Kooky in light mode and click **Run tool**. You should get 6.82:1. Expand **Tool call & result JSON** to see what the agent sends and what it gets back.

## Where I think design systems are headed

I think maintaining an MCP server is going to be as much a part of my job on a design systems team as maintaining a component library. I can see an engineer using my design system every day without ever opening up the documentation site.

The part of an agentic workflow I'm most interested in is what happens **before the agent writes any code**.

Let's say I have fifteen interviews waiting to sync. Do I really want fifteen big blue **Retry** buttons on the screen? What if fourteen of those interviews synced successfully and there's only one left?

Today, dLite can tell an agent what colors to use for all fifteen of those buttons. I'd love to give it an MCP tool that lets it look up how we've handled failed submissions elsewhere in the product. It could show me the component we used, explain when a single **Retry all** button makes sense and ask me what should happen if only one form fails.

That's a conversation I'd typically have with a product engineer in a design review. I'd like to give the agent the benefit of that conversation while it's still figuring out what to build.
