# Michael Nguyen — Portfolio

An AI engineering portfolio: React + TypeScript, with a WebGL liquid object in the hero.

```bash
npm install
npm run dev        # dev server
npm run build      # production build -> dist/
npm run preview    # serve the build locally
npm run typecheck
```

`dist/` is a static bundle with a relative base path, so it works from a domain
root, a sub-path, or the filesystem. Deployment is not wired up — see the note at
the top of `index.html` for the three URLs to update for your host.

## Layout

```
src/
├── content/      All copy as typed data — the single source of truth
├── sections/     One component per page section
├── components/   Shared UI (nav, cursor, reveal, section headings)
├── three/        WebGL scene + GLSL shaders
├── hooks/        Motion preference, device tier, magnetic pointer
├── lib/          Scroll, pointer and cross-frame animation state
└── styles/       Design tokens + global stylesheet
legacy/           The previous static site, kept intact for reference
```

### Content

Everything written on the page lives in `src/content/`. Components hold no copy.
`experience.ts` was generated from the previous site so the bullets are verbatim;
`projects.ts` is derived from those bullets and links each project back to the
role it was built in via `roleId`. Nothing in `content/` is invented — edit these
files to change the site's text.

### Motion

One scroll source and one clock: Lenis owns scroll position, GSAP's ticker drives
Lenis, ScrollTrigger reads from Lenis, and the WebGL canvas renders on demand
from that same ticker. Scroll-linked values that shouldn't trigger React renders
(hero progress, pointer position) live in `lib/viewState.ts` and `lib/pointer.ts`
and are read inside animation frames.

### The 3D layer

An icosahedron with a custom vertex/fragment shader pair — domain-warped fBm
displacement, normals re-derived on the GPU, Fresnel rim and a procedural sheen.
No post-processing, no render targets, one draw call.

It is code-split and only imported once the browser is idle, so it never blocks
first paint. `hooks/useDeviceTier.ts` gates subdivision, DPR and particle count
on device memory and cores rather than viewport width, and the scene stops
rendering entirely when it scrolls out of view.

### Accessibility

Every text colour clears WCAG AA against the page background (the ratios are
recorded in `styles/tokens.css`). `prefers-reduced-motion` disables the reveal,
parallax and cursor, and freezes the 3D object while keeping it visible. The
custom cursor is desktop-only and additive — the native cursor is never hidden.
Without WebGL, a styled static fallback takes the object's place.
