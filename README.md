# Islamic Dawah Center of Belize website

Source code for https://www.islaminbelize.com

Built with Next.js 13 (App Router) and Tailwind CSS. All content, including
the articles, lives in this repository.

For who holds which account, how publishing works, and what to do when
something breaks, see the Center's handbook in the private repository
[islaminbelize/center-handbook](https://github.com/islaminbelize/center-handbook)
(Center members only).

**This repository is public.** Anyone can read it. Never put passwords,
account details or private notes here.

## Where each kind of content lives

| To change... | Edit it in... |
|---|---|
| Articles | `content/articles/` (one Markdown file each, see below) |
| News items | `content/news/` |
| Topic categories | `content/categories.json` |
| Videos on the Articles page | `content/videos.json` |
| Gallery photos | `content/galleries.json` |
| Images used by articles and categories | `public/cms/` |
| Team members | `components/TeamSection.tsx` |
| Homepage hero slides and their numbers | `components/HeroCarousel.tsx` |
| Impact counters | `components/StatsGrid.tsx` |
| Values section (Dawah, Community, Education) | `components/ValuesSection.tsx` |
| Ways to give on the donate form (bank, DigiWallet, E-Kyash) | `lib/donation-methods.ts` |
| Navigation, social links, Free Downloads link | `components/Header.tsx` |
| Footer address, phone, email | `components/Footer.tsx` |
| Floating "Need help?" WhatsApp button | `components/Birdcomponent.tsx` |
| About, Contact, Donate page text | `app/about/page.tsx`, `app/contact/page.tsx`, `app/donate/page.tsx` |
| Site photos | `public/` |

## Adding or editing an article

Each article is one file in `content/articles/`. The file name is the
article's web address: `content/articles/my-new-article.md` appears at
`/articles/my-new-article`. Use lowercase letters, numbers and dashes.

A file starts with a short header between two `---` lines, followed by the
text in Markdown:

```markdown
---
title: "My new article"
excerpt: "One or two sentences shown on cards and lists."
author: "Kerby Bennett"
publishDate: "2026-11-10T12:00:00Z"
categories:
  - "History of Belize"
thumbnail: /cms/my-new-article/cover.jpg
featuredOnHomepage: true
---

## A heading

A paragraph with **bold** and *italic* text, and a
[link](https://example.com).

> A quotation.

- A list item
- Another list item
```

Notes:

- `categories` must match a `title` in `content/categories.json` exactly.
- `publishDate`: write the date as `YYYY-MM-DDT12:00:00Z`. Using midday keeps
  the date from showing as the day before for visitors in other time zones.
- `thumbnail`: put the image in `public/cms/<a-folder>/` and write its path
  without `public`. Leave the line out to use the category's image.
- `featuredOnHomepage: true` lists it under Recent Articles on the homepage.
  `showInQuranDropdown: true` adds it to the Quran menu.
  `showInHistorySection: true` adds it to the homepage History section.
- A link to a YouTube video on a line of its own becomes an embedded player.
- An image inside an article: `![Description](/cms/folder/photo.jpg)`. End the
  path with `#left` or `#right` to float it beside the text, and add a
  caption in quotes: `![Description](/cms/folder/photo.jpg#left "Caption")`.

To remove an article, delete its file. Changes go live when they are merged
into the `main` branch.

## Running it locally

1. Install Node.js 18 or 20.
2. `npm install`
3. `npm run dev`, then open http://localhost:3000

The contact and donation forms also need the email settings: copy
`.env.example` to `.env.local` and fill in the values. Everything else works
without them.

## Publishing

The site is hosted on Vercel. Every change merged into the `main` branch is
built and published automatically, usually within a minute or two.
