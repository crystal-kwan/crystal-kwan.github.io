# crystal-kwan.github.io

Personal site of Crystal Kwan, published at https://crystal-kwan.github.io.

Built on [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) by Once UI (CC BY-NC 4.0, with attribution kept in the footer). It's set up as a static export for GitHub Pages.

## Edit content

| What | Where |
| --- | --- |
| Name, intro, experience, studies, skills, links | `src/resources/content.tsx` |
| Site settings, pages on/off, look (`aesthetic`) | `src/resources/once-ui.config.ts` |
| Projects | `src/app/work/projects/*.mdx` |
| Blog posts | `src/app/blog/posts/*.mdx` (add `draft: true` to hide one) |
| Images | `public/images/` |

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

Every push to `main` deploys the site through `.github/workflows/deploy.yml`.

Password-protected pages, view counts, likes and generated social images need a server, so they're switched off on GitHub Pages.
