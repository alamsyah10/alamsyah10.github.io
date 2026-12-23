# Alamsyah Imanudin · Learning journal

An English blog for short notes on German, Japanese, engineering and everyday life. The home page links to the [optimization portfolio](https://alamsyah10.github.io/optimization-portfolio/), which stays in its own repository. This project builds a static Astro site for the root of `https://alamsyah10.github.io/`.

**Before going public** — The posts and their dates are examples written for the preview. Edit or remove the Markdown files in `src/content/blog/`. Review the About page and social links too. The site works with a single note or an empty collection.

## Start locally

Use Node.js 24 and npm. From the directory containing `package.json`, run

```sh
npm ci
npm run dev
```

Open the local address Astro prints. You can edit notes while the dev server is running.

## Add a note

In another terminal, run one of these commands.

```sh
npm run new -- "German this week" German
npm run new -- "Japanese at work" Japanese
npm run new -- "今週の日本語" Japanese ja
npm run new -- "What I learned debugging a worker" Engineering
npm run new -- "A short note from Japan" Life
```

The command creates a Markdown file under `src/content/blog/` using today's date in Japan. It refuses to overwrite an existing file. Open the new file, replace the description and prompts, then change `draft: true` to `draft: false` when ready.

The topic selects the filter. The optional language code identifies the language you write in. For an English note about Japanese, use `topic: Japanese` and `lang: en` (the default). For a note written in Japanese, set `lang: ja`. German text can use `lang: de`.

When writing about a phrase, include the reading and romaji in the text or tags, for example `tags: [確認, かくにん, kakunin]`. Search matches equivalent hiragana, katakana and half-width kana. It does not guess readings or transliterate kanji.

You can also write Markdown directly. For example, put the following in `src/content/blog/asking-for-directions.md`.

```md
---
title: "Asking for directions"
description: "A German question I want to try without looking at my notes."
pubDate: 2026-12-23
topic: German
tags: [A1, travel]
draft: true
---

**Wo ist der Bahnhof?** Where is the train station?

I want to practice understanding the answer next. Two words to listen for are *links* and *rechts*.
```

- Use `German`, `Japanese`, `Engineering` or `Life` for the topic. Choose an optional `illustration` from `town`, `station`, `computer`, `signal`, `journal` or `calendar`. Each topic has a default.
- Keep the filename stable once published. It determines the URL and saved-note ID. Notes sort by date, newest first. Dates are for display and sorting. Future dates do not delay publication.
- Development mode shows drafts. Production excludes them from the pages, search, RSS and sitemap. **A public repository exposes any committed Markdown, including drafts.** Keep private material outside public Git history.
- The home page searches the title, description, topic, tags and text. Press `/` to search and `Esc` to clear. Bookmarks and the theme preference are stored in the visitor's browser.

## Check the production version

```sh
npm test
npm run preview
```

Tests build the site, check local links, compare the feed and sitemap with the listed notes, and exercise the search filters. The files to host are in `dist/`.

## Publish later on GitHub Pages

1. Create a user-site repository named `alamsyah10.github.io` under `alamsyah10` when ready. Leave `optimization-portfolio` and the profile README repository untouched.
2. Put the **contents** of this project at the repository root. Include `.github/workflows/deploy.yml`, `.gitignore` and `package-lock.json`. Keep `node_modules` and `dist` out of Git.
3. Choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. Push to `main` or run **Deploy to GitHub Pages** manually from **Actions**.
4. Once the workflow finishes, check the homepage, a note, the Portfolio link and `/rss.xml`. Further pushes to `main` trigger fresh builds.

The production domain for canonical links, the RSS feed and sitemap is in `astro.config.mjs`. Profile details and topic artwork defaults live in `src/lib/journal.ts`. Edit the introduction in `src/pages/index.astro` and the biography in `src/pages/about.astro`. The site bundles its fonts and illustrations locally.

