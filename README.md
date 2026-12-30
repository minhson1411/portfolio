# Michael Nguyen: Portfolio

React + TypeScript + Vite, with a three.js hero scene and a contact form stored
in Supabase. It runs on the free tiers of Vercel and Supabase.

```bash
npm install
npm run dev        # dev server
npm run build      # type-check and build to dist/
npm run preview    # serve the build locally
```

## Set up the contact form (Supabase)

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste all of `supabase/schema.sql`, and run it once.
3. Copy the **Project URL** and the **publishable** key from the project's API
   settings. Never use the secret or `service_role` key in this app.
4. For local use, copy `.env.example` to `.env.local` and fill in both values.

Messages appear in **Table Editor > contact_messages**. Visitors can only add a
message; they cannot read, change or delete any. The database also limits how
many arrive per hour. Until both values are set, the form points people to
LinkedIn instead.

Supabase pauses free projects that go unused for a while. If the form stops
working, open the Supabase dashboard and restore the project.

## Deploy (Vercel)

1. Push this repository to GitHub and import it at [vercel.com/new](https://vercel.com/new).
   Vercel detects Vite, so the default settings are correct.
2. Under **Environment Variables**, add `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_PUBLISHABLE_KEY`.
3. Deploy. If you add or change a variable later, redeploy to apply it.
4. Replace the canonical, `og:url` and `twitter:url` addresses in `index.html`
   with your `vercel.app` address.

## Layout

```
src/
├── content/      All resume text as typed data: edit here to change the site
├── sections/     One component per page section
├── components/   Nav, contact form, project diagrams, reveal animation
├── three/        Hero scene, and the agent-systems scene (systemShapes.ts holds its shapes)
├── hooks/        Reduced motion, device tier, card tilt, magnetic button
├── lib/          Scroll, pointer, contact request
└── styles/       Design tokens and global styles
supabase/         Database schema for the contact form
legacy/           The previous static site, kept for reference
```

## Notes

- The portrait is a normal image. The 3D scene holds an invisible cut-out of the
  same shape, which is how agents pass behind it. If you change the portrait's
  size, update both `HeroCanvas.module.css` and `PORTRAIT` in `AgentScene.tsx`.
- three.js loads after first paint and stops rendering when off screen. Without
  WebGL the portrait is shown on its own.
- The agent-systems copy is in `content/systems.ts`. Its order must match the
  shapes in `three/systemShapes.ts`. The avatar plays
  `assets/audio/avatar-voice.wav`; if you replace it, update `avatarScript` to
  match the new words.
- The use cases in `content/useCases.ts` are example scenarios, not past projects.
  The `trust` list is the exception: every line there must match `experience.ts`.
- `prefers-reduced-motion` stops the 3D movement, reveals and card tilt.
