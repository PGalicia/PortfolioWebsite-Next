# Portfolio Website

My portfolio website that showcases my recent projects, skills, and technical experiences.

[Visit my portfolio website](https://patrickgalicia.com/)

## Stack

Next.js 16 (App Router, static generation) · React 19 · TypeScript · Tailwind CSS 4

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # production build
```

## Where things live

| What | Where |
|---|---|
| Design tokens & rules | `DESIGN.md`, `src/app/globals.css` |
| Site info, socials, nav | `src/constants/Site.ts` |
| Projects (content) | `src/constants/Projects.ts` |
| Project tile layout (tier, logo size) | `src/constants/ProjectTiles.ts` |
| Screenshot dimensions | `src/constants/ScreenshotSizes.ts` |
| Experience / Toolbox / typewriter | `src/constants/*.ts` |
| Project pages | `/projects/[id]` (full page) and `@modal/(.)projects/[id]` (dialog over the home page) |

### Adding screenshots

Save them as WebP (max ~1600px wide) in `public/images/projects/screenshots/<project-id>/`, list them in the project's `images`, and add their pixel size to `ScreenshotSizes.ts`.
