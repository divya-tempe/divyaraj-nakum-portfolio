# Divyaraj Nakum — Portfolio

Personal portfolio for Divyaraj Nakum, Robotics & Mechatronics Engineer.
Built with Vite + React + TypeScript, Tailwind CSS v4, Framer Motion, and React Router.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build      # type-checks, then outputs to dist/
npm run preview    # preview the production build locally
```

## Edit content (no component changes needed)

All site content lives in **`src/data/content.ts`**:

- `profile` — name, headline, tagline, email, LinkedIn/GitHub, roles, photo path
- `projects` — featured + additional projects, including full case-study sections,
  metrics, tech stacks, galleries, videos, and links. Each project gets a page at
  `/projects/<slug>` automatically.
- `experience`, `skills`, `education` — the corresponding homepage sections

## Replace the placeholder profile picture

The hero currently uses an elegant monogram placeholder at
`public/images/profile-placeholder.svg`. To use a real photo:

1. Add your photo as `public/images/profile.jpg` (portrait crop, ideally ~800×950 px).
2. In `src/data/content.ts`, change `photo: '/images/profile-placeholder.svg'`
   to `photo: '/images/profile.jpg'`.

## Resume download

The Resume buttons serve `public/Divyaraj_Nakum_Resume.pdf`. Replace that file
(same name) to update the downloadable resume.

## Project images

Images live in `public/images/`. Reference them from `src/data/content.ts`
(e.g. `image: '/images/my-project.jpg'`).

## Deployment (Vercel)

This repo is ready for Vercel: framework preset **Vite**, build command
`npm run build`, output directory `dist`. `vercel.json` contains the SPA
rewrite so `/projects/:slug` routes work on refresh/deep-link. Connect the
GitHub repository in Vercel for automatic preview deployments on branches/PRs
and production deploys from the main branch.
