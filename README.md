# Portfolio — Vihas Sanchith

Personal portfolio site built with Next.js (App Router) and plain CSS. All motion is hand-written: a small shared animation loop, canvas, WebGL, and React's `<ViewTransition>` for page changes.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run the production version, build first, then start:

```bash
npm run build
npm start
```

## Structure

```
src/
  app/            Routes: / , /about , /projects , /projects/[slug] , and globals.css
  components/     Shared UI, plus home/, about/ and projects/ sections
  data/           Editable content: profile.js, projects.js
  lib/motion.js   Shared animation loop and helpers
  lib/effects/    One file per effect (light, statement, threads, spheres, tech-stack beam, scroll)
public/
  resources/      Images referenced by data/ (portraits, project screenshots)
```

To update site content (bio, stack, project details), edit the files in `src/data/`. A project's `leadImage` must be one of its `images`; a project without images shows the system diagram instead. Every effect respects the visitor's reduced-motion setting.
