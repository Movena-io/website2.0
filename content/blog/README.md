# Blogindlæg

Ét indlæg = én Markdown-fil i denne mappe: `content/blog/<slug>.md`.

- Filnavnet er URL'en: `flytning-tjekliste.md` bliver `/da/blog/flytning-tjekliste`.
  Brug præcis de samme slugs som på den nuværende movena.io, så Google-placeringerne bevares.
  Slugs må aldrig ændres bagefter.
- Billeder lægges i `public/blog/` og skrives som `/blog/billede.jpg`.
- Filer, hvis navn starter med `_`, vises ikke (fx `_skabelon.md`).

Hver fil starter med front matter:

```
---
title: Indlæggets titel
description: Én sætning til oversigten og Google.
date: 2026-03-14
category: Drift
readTime: 5 min
author: Navn Efternavn
cover: /blog/cover.jpg
---

Brødteksten i Markdown: ## overskrifter, **fed**, *kursiv*, [links](https://…),
lister med - eller 1., > citater og ![billeder](/blog/billede.jpg).
```
