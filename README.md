<a id="readme-top"></a>

<div align="center">
  <a href="https://www.hopetambala.com/">
    <img src="src/assets/images/icon.png" alt="Hope wearing a beret and holding a paintbrush" width="80" height="80">
  </a>

  <h1>Hope Tambala’s Portfolio</h1>

  <p>
    My design systems, apps, nonprofit work and photo journal.
    <br>
    <a href="https://www.hopetambala.com/"><strong>Visit the portfolio »</strong></a>
    <br><br>
    <a href="#getting-started">Run locally</a>
    &middot;
    <a href="https://github.com/hopetambala/portfolio/issues/new">Report a bug</a>
    &middot;
    <a href="https://github.com/hopetambala/portfolio/issues/new?title=Suggestion%3A%20">Suggest a feature</a>
  </p>
</div>

<details>
  <summary>Table of contents</summary>
  <ol>
    <li><a href="#about-the-project">About the project</a>
      <ul><li><a href="#built-with">Built with</a></li></ul>
    </li>
    <li><a href="#getting-started">Getting started</a>
      <ul>
        <li><a href="#installation">Installation</a></li>
        <li><a href="#sanity-and-production-builds">Sanity and production builds</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a>
      <ul>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#project-previews">Project previews</a></li>
        <li><a href="#about-and-work-experience">About and work experience</a></li>
        <li><a href="#photo-journal">Photo journal</a></li>
      </ul>
    </li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About the project

I built [dLite](https://www.hopetambala.com/dlite-tokens/) for my personal projects, and this site is one of them. Try switching from **Survivor** to **Kooky** in the navigation. The type and colors change across the site, right down to the buttons on my [Work page](https://www.hopetambala.com/work/).

[![Work page with category filters and project cards for Construct and dLite Tokens](docs/work.png)](https://www.hopetambala.com/work/)

### Built with

[![Gatsby][gatsby-badge]][gatsby]
[![React][react-badge]][react]
[![Sanity][sanity-badge]][sanity]

Gatsby 5 and React 18 turn Markdown files into project pages and pull photos from Sanity at build time. The styles use global CSS, CSS Modules and [dLite design tokens](https://github.com/hopetambala/style-dictionary-dlite).

## Getting started

### Installation

You'll need Git, Node.js 24 or later and npm. If you use nvm, run `nvm install` inside the repository to use the version in [`.nvmrc`](.nvmrc).

```sh
git clone https://github.com/hopetambala/portfolio.git
cd portfolio
npm ci
npm run develop
```

Open [localhost:8000](http://localhost:8000). You can work on the portfolio without Sanity credentials. Gatsby logs a warning and skips the journal posts.

### Sanity and production builds

To load photos locally, create `.env.development` in the repository root. For a production build, use `.env.production` or set the variables in your hosting environment.

```dotenv
SANITY_PROJECT_ID=mesj4ezg
SANITY_DATASET=production
```

These are the settings for my journal. If your dataset requires authentication, add `SANITY_TOKEN` with a read token. Keep it out of version control. Restart Gatsby after changing the environment.

Production builds require `SANITY_PROJECT_ID`. If the journal query fails, [Gatsby stops the build](gatsby-node.js) to avoid publishing an empty journal.

```sh
npm run build
npm run serve
```

Preview the production build at [localhost:9000](http://localhost:9000).

<p align="right"><a href="#readme-top">Back to top</a></p>

## Usage

| Command            | What it does                                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `npm test`         | Checks Markdown frontmatter, unique slugs, preview files, project visibility and photo caption formatting.         |
| `npm run tokens`   | Regenerates `src/css/dlite-theme.css` from dLite tokens. Runs automatically before `develop`, `start` and `build`. |
| `npm run clean`    | Clears Gatsby’s cache and the generated `public/` directory.                                                       |
| `npm run prettier` | Formats files across the repository in place.                                                                      |

### Projects

Add a Markdown file to [`src/data/projects/`](src/data/projects/). Here's a shortened example from [dLite Tokens](src/data/projects/dlite-tokens.md).

```yaml
---
title: dLite Tokens
slug: dlite-tokens
category: design-systems
role: Design Engineer
date: "2026-07-06"
selectedProject: true
links:
  github: https://github.com/hopetambala/style-dictionary-dlite
  live: https://hopetambala.github.io/style-dictionary-dlite/catalog.html
image: /images/projects/dlite-tokens.gif
---
```

Write the project story below the closing `---`. Use `description` for the short summary on the Work card and `tech` for a list of tools.

- **Project page** — Choose a unique slug using lowercase letters, numbers and hyphens. Gatsby creates `/<slug>/`. Set `active: false` to skip page creation and hide the card from Work.
- **Work filters** — Use `design-systems`, `nonprofit`, `apps` or `personal`. For multiple filters, add a `categories` list that includes the primary `category`. Work uses this list when present. A project tagged only `professional` has its own page but stays off Work.
- **Homepage** — The tests require a boolean `selectedProject`. To change what actually appears under Selected work, edit `SELECTED` in [`src/pages/index.js`](src/pages/index.js).
- **Links** — Project pages support `appstore`, `website`, `live`, `cli`, `github` and `npm`.

### Project animations

Set a project's animation once in [project-motion.js](src/data/project-motion.js) using its slug. For example, `"puente-collect": "survey"` gives Puente Collect the same animated mark in Selected work, the Work grid and filtered views. Use a key from the `marks` collection in [ProjectMark](src/components/project-mark/project-mark.js). Unmapped projects show a static arrow.

[ProjectList](src/components/project-list/project-list.js) accepts a `projects` array shaped like `SELECTED`. Set `motion` on an individual entry to override the shared choice for that list. To add a new animation, add its SVG to [ProjectMark](src/components/project-mark/project-mark.js) and its keyframes to [project-mark.css](src/components/project-mark/project-mark.css). The `project-motion` class on the row or card triggers playback on hover and keyboard focus. Touch users see the animation once as the mark scrolls into view. The marks stay still when visitors prefer reduced motion.

### Project previews

Store previews in [`static/images/projects/`](static/images/projects/) and use paths starting with `/images/projects/` in frontmatter. For a silent 16:10 MP4, include a matching poster in `imageStill` and a description in `imageAlt`. Visitors who prefer reduced motion see the poster.

To record GIFs from projects with a `links.live` URL, install Chromium once and run the capture script.

```sh
npx playwright install chromium
npm run screenshot:projects
```

The script records a six-second scroll by default and updates each project's `image` field. The batch command skips WebP and MP4 previews. **Targeting a slug with `--only` replaces even a custom preview** with the generated GIF.

```sh
npm run screenshot:projects -- --only=stakeout
```

For interactions such as dragging a fence in StakeOut, add a handler keyed by slug to `CUSTOM_CAPTURES` in [`scripts/screenshot-projects.js`](scripts/screenshot-projects.js).

### About and work experience

Edit [`src/data/about.md`](src/data/about.md) for the bio. For a new role, copy [the Etsy entry](src/data/work-experience/etsy.md) into a new file in [`src/data/work-experience/`](src/data/work-experience/). Keep `type: work-experience`, update `company`, `role`, `skills` and `time`, then write the description below the frontmatter. Higher `order` values appear first.

### Photo journal

1. Open [Sanity Studio](https://mesj4ezg.sanity.studio/) and create or edit a **Post**.
2. Set the title, slug and publication date. Gatsby uses the slug for `/journal/<slug>/`.
3. Add a **Main image** with alt text and any additional photos to **Gallery**. Upload files with EXIF data to include camera settings in the captions.
4. Publish the post, then restart the development server or rebuild the site to fetch it.

If you have the separate Studio project checked out at `../portfolio-studio`, run `npm run dev` in that directory and open [localhost:3333](http://localhost:3333).

<p align="right"><a href="#readme-top">Back to top</a></p>

## Contributing

Check the [open issues](https://github.com/hopetambala/portfolio/issues) or [report a bug](https://github.com/hopetambala/portfolio/issues/new) with the page URL and steps to reproduce it. For a code change, fork the repository, work on a branch and run `npm test` before opening a pull request. Screenshots help when the change is visual.

## License

See [LICENSE](LICENSE) for the BSD Zero Clause License (0BSD).

## Contact

Hope Tambala · [Email](mailto:hopetambala@gmail.com) · [LinkedIn](https://www.linkedin.com/in/hope-tambala/) · [GitHub](https://github.com/hopetambala)

## Acknowledgments

I adapted this README from [Othneil Drew’s Best-README-Template](https://github.com/othneildrew/Best-README-Template) and used [Shields.io](https://shields.io/) for the badges.

<p align="right"><a href="#readme-top">Back to top</a></p>

[gatsby-badge]: https://img.shields.io/badge/Gatsby-663399?style=for-the-badge&logo=gatsby&logoColor=white
[gatsby]: https://www.gatsbyjs.com/
[react-badge]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[react]: https://react.dev/
[sanity-badge]: https://img.shields.io/badge/Sanity-F03E2F?style=for-the-badge&logo=sanity&logoColor=white
[sanity]: https://www.sanity.io/
