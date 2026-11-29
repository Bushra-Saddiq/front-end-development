# My Portfolio

My personal portfolio website, built with Next.js. It shows who I am, what I
have built, and how to contact me. My brand colours are Cloud, Lavender Mist,
Lilac Gray and Graphite, with an Autumn Terracotta accent.

## How to run it

```bash
npm install
npm run dev
npm run build
```

Then open http://localhost:3000 in your browser.

## What's in this folder

Read `app/page.js` first — it is the home page. Then look at
`app/projects/page.js` (the filter) and `app/projects/[slug]/page.js` (one
project page).

- `app/` — the pages. Each folder is a page: `page.js` is home,
  `projects/page.js` is the projects list, `projects/[slug]/page.js` is one
  project, `about/page.js` and `contact/page.js` are the other pages.
  `layout.js` is the frame around every page (menu + footer), and
  `globals.css` is all the styling.
- `components/` — small pieces used by more than one page: `Navbar.js`,
  `Footer.js`, `ProjectCard.js`.
- `data/projects.js` — the list of my projects, with their descriptions and
  links. Change this list and the site updates everywhere.
- `package.json` — the list of tools this project needs (Next.js, React) and
  the three commands above.
- `package-lock.json` — a file npm makes by itself. It lists the exact
  version of every tool. Nobody writes it by hand.
- `next.config.mjs` — small settings for Next.js. You do not need to edit it.
- `jsconfig.json` — tells the editor that `@/` means "this folder".

## Concepts it shows

- **HTML** — the structure of each page (headings, lists, links, forms).
- **CSS** — all the styling in one file, `app/globals.css`.
- **JavaScript** — the logic: filtering projects, checking the contact form.
- **React** — components (`Navbar`, `ProjectCard`, `Footer`) and `useState`
  for the filter and the form.
- **Next.js routing** — every page is a file in `app/`, and the folder name
  is the web address.
- **Layouts** — `app/layout.js` wraps every page with the same menu and footer.
- **Dynamic routes** — `app/projects/[slug]/page.js` is one file that makes
  a page for every project, using `generateStaticParams`.
- **Link** — the Next.js `<Link>` component moves between pages without
  reloading the whole site.
- **next/font** — loads the Fraunces and Inter fonts in `app/layout.js`.
- **'use client'** — a note at the top of a file that says "this part needs
  to run in the browser", used only by the projects filter and the contact
  form, because they use `useState`.

## About the contact form

There is no backend and no email is sent. When someone fills in the form, the
message is saved in the browser's localStorage, so it stays on that computer
only.
