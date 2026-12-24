# [Learning journal](https://alamsyah10.github.io/)

I’m Alamsyah, an Indonesian software engineer living in Japan. I have a habit of thinking “I’ll remember that” and looking it up again a week later. That’s why I started this journal.

Take 7:30 in German. I couldn’t work out why there was an eight in *halb acht*. Then I said it in Indonesian. *Setengah delapan.* We do exactly the same thing.

I also write about the Japanese I use at work, everyday life in Japan, and what I’m learning as I build [Pingmori](https://github.com/alamsyah10/pingmori).

## A few notes

- [Why halb acht makes sense in Indonesian](https://alamsyah10.github.io/notes/halb-acht/)
- [Two ways to say “I’ll check” at work](https://alamsyah10.github.io/notes/checking-before-the-meeting/)
- [Why I started building Pingmori](https://alamsyah10.github.io/notes/why-i-started-building-pingmori/)
- [Things I want to remember](https://alamsyah10.github.io/notes/one-line-notes/)

[All notes](https://alamsyah10.github.io/#notes) · [RSS](https://alamsyah10.github.io/rss.xml) · [Optimization portfolio](https://alamsyah10.github.io/optimization-portfolio/)

## Running the blog locally

I use Astro with Node.js 22.12 or later and npm. From the project root, install the dependencies and start the development server.

```sh
npm ci
npm run dev
```

## Writing a new note

I keep the dev server running and create the draft from a second terminal in the project root.

```sh
npm run new -- "What happens when a job times out?" Engineering
```

This creates a Markdown draft in [src/content/blog](./src/content/blog/) and prints the file path. The filename starts with today’s date in Japan and becomes part of the URL, so I settle on a filename before publishing.

The first argument is the title. The second is the topic (`Engineering`, `German`, `Japanese` or `Life`). The optional third argument is the language of the article (`en` by default, `ja` or `de`). For example, I’d use `Japanese` for an English note about Japanese and `Japanese ja` for one written in Japanese.

1. Open the generated file, fill in the description and tags, and replace the prompts below the second `---` with the article.
2. Leave `draft: true` while writing. The dev server shows drafts, so I can check the article in my browser as I go.
3. When it’s ready, check `pubDate`, set `draft: false`, then run `npm test` to build and check the site. Use `npm run preview` to see the production build locally.
4. Commit the Markdown file and push to `main`. [GitHub Actions](https://github.com/alamsyah10/alamsyah10.github.io/actions/workflows/deploy.yml) publishes the site to GitHub Pages.

Drafts stay off the live site, but anyone can read them once they’re pushed to this public repository.
