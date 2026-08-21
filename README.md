# H Achyuth — Portfolio

Production build of the "Achyuth Portfolio" design (`../project/Achyuth Portfolio.dc.html`, exported from
Claude Design — see `../README.md` and `../chats/` for the design brief this was built from).

Next.js 16 (App Router) + TypeScript. Three.js renders the hero's dot-field portrait; GSAP drives the page-transition
veil and scroll reveals. No CSS framework — styles are CSS Modules translated 1:1 from the design's clamp()-based
fluid type scale.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Routes

- `/` — hero, selected work (4 projects, expandable detail), contact teaser
- `/about` — education, experience, skills
- `/contact` — dedicated "open to work" screen

Real routes were used (not the original design's single-page view-swap) so each screen is independently linkable
and indexable; `TransitionProvider` (`src/components/TransitionProvider.tsx`) recreates the original's veil-fade
transition across route changes.

## Notable pieces

- `src/components/PortraitField.tsx` — samples `public/portrait.png` into a luminance-driven dot field
  (elliptical bust crop, histogram stretch, small Z relief), scroll-rotated and cursor-reactive. Falls back to a
  procedural dotted sphere if the image fails to load.
- `src/components/Cursor.tsx` — physical custom cursor (inertia, magnetism toward `[data-magnetic]` targets,
  fill/label states from `[data-cursor]` targets), event-delegated so it works across client-side navigations.
- `src/components/WorkSection.tsx` — the four project cards. Visuals are static placeholders (no real screenshots
  were supplied during design) — swap `ProjectVisual` in that file for real images per project when available.

## Build

```bash
npm run build
npm run start
```
