# SuperDucky Docs

[![website](https://img.shields.io/website?url=https%3A%2F%2Fsd.hagicode.com&label=website)](https://sd.hagicode.com)

[简体中文](./README_cn.md)

SuperDucky Docs is the documentation site for SuperDucky. It brings product introductions, installation instructions, guides, and release notes together so you can find the next step for your task.

**[Read the documentation →](https://sd.hagicode.com/en-US/)**

## What you'll find

- [Product overview](https://sd.hagicode.com/en-US/product-overview/) — Start here to learn what SuperDucky is.
- [Installation](https://sd.hagicode.com/en-US/installation/) — Get SuperDucky from the Microsoft Store or GitHub Releases, and find where it keeps its data.
- [Web demo](https://sd-demo.hagicode.com) — Try the SuperDucky interface in a desktop browser; the data in it is made up.
- [Quick start](https://sd.hagicode.com/en-US/quick-start/first-launch/) — Walk through the first launch and set up your game's mod folder.
- [User guide](https://sd.hagicode.com/en-US/user-guide/) — Learn the interface, mods, groups, load order, saves and more.
- [Scenarios and limits](https://sd.hagicode.com/en-US/scenarios/) — Check whether SuperDucky can handle your task, and what it cannot do.
- [FAQ](https://sd.hagicode.com/en-US/faq/) — Browse common questions, including Linux support and troubleshooting.
- [Release notes](https://sd.hagicode.com/en-US/release-notes/) — Read about changes between versions.
- [Blog](https://sd.hagicode.com/en-US/blog/) — Explore articles and tutorials.

## About SuperDucky

SuperDucky (超级丫丫) is a cross-platform desktop mod manager for PC games. It supports Escape from Duckov, Probably Stolen (深空当铺) and The Binding of Isaac (以撒的结合), and handles mods, load order where a game has one, groups, suites and the Steam Workshop market.

![SuperDucky introduction](readme-assets/introduction-en.gif)

*The pictures below are animated illustrations drawn from the app's menus, not screen recordings.*

- [Official site](https://sd.hagicode.com/en-US/)
- [Download from the Microsoft Store](https://apps.microsoft.com/detail/9ndbtdkqbx30)
- [Releases (latest and earlier versions)](https://github.com/HagiCode-org/SuperDucky.Release/releases)
- [Super Yaya guide mod on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3844875899) — an optional in-game signpost to SuperDucky; you do not need it.

### Mod management

Enable, disable and reorder mods in one list, with drag-to-order and group ordering.

![Animated illustration of the mod management page](readme-assets/mod-management-en.gif)

### Load order

Spot dependency and order problems before you start the game.

![Animated illustration of the load order page](readme-assets/load-order-en.gif)

### Groups

Collect mods into groups and order the groups.

![Animated illustration of mod groups](readme-assets/groups-en.gif)

### Suites

Save each mod setup as a suite and switch between them.

![Animated illustration of mod suites](readme-assets/suites-en.gif)

### Market

Browse Steam Workshop mods without leaving the app.

![Animated illustration of the market page](readme-assets/market-en.gif)

### Save editing (coming soon)

Edit your save files from the same place. This feature is not released yet. Exporting, importing and copying saves as packages is described in the [saves guide](https://sd.hagicode.com/en-US/user-guide/saves/).

![Animated illustration of save editing](readme-assets/save-editing-en.gif)

More topics will appear here as the documentation grows. Use the documentation site's language selector to choose your preferred reading language.

## Development

Requires Node.js 24 (the version CI uses) and pnpm, which is pinned in `package.json` (run `corepack enable` once).

```bash
pnpm install
pnpm run dev          # http://localhost:31265 (PORT_DOCS changes the port)
pnpm run build:ci     # the build and checks that CI runs
pnpm run test:fast    # TypeScript check only, no build
pnpm run verify:blog  # blog checks
```

## Repository layout

- `src/`: Astro and Starlight site; documentation and blog content live in `src/content/docs/`
- `scripts/`: content preparation, verification and sync tooling
- `tests/`: script and content workflow tests (`node --test`)
- `public/`: static files served as-is
- `.github/workflows/`: docs CI, the GitHub Pages deployment and the IndexNow submission
