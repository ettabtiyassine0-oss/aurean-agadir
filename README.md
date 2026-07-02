# Azurean Agadir — Resort Website

A luxury resort website built with Next.js 14, React, Tailwind CSS, and
Framer Motion. This README explains what's real, what's placeholder, and
exactly what needs to happen before this can be shown to real guests.

---

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
npm run start
```

**Note on this build:** this project was scaffolded in a sandboxed
environment with no access to the npm registry, so `npm install` and
`next build` could not be run or verified here. The code has been
manually checked for import correctness, matching prop types, and
balanced syntax, but you should run `npm install && npm run build` in a
normal environment as the first step, and fix anything that surfaces
before doing anything else with this project.

---

## What's real vs. placeholder — read this before showing the client

This is the single most important section of this README. Luxury
hospitality is a trust-sensitive category — shipping something that
*looks* finished but quietly misrepresents the resort can cost more
trust than it gains.

### ✅ Real and production-ready
- All layout, animation, responsive behavior, and interaction code
- The booking form's client-side validation and submit flow
- The `/api/booking` endpoint's server-side validation
- All copy structure (organized centrally in `src/lib/content.ts` so
  it's trivial to edit)

### ⚠️ Placeholder — must be replaced before launch

**Photography & video.** Every "image" on this site is a hand-built SVG
gradient illustration (see `src/components/WatercolorArt.tsx`), not a
photo of the actual resort. The hero section also has no real video —
it's a CSS/SVG animated ocean substitute. **This is intentional and was
a deliberate choice**: generating fake "photorealistic" images of a
resort that doesn't have real photography yet would mean shipping
something that misrepresents the property to guests deciding where to
book. Every spot where a real photo or video needs to go is marked with
a comment in the code (search for "PLACEHOLDER" or "VIDEO PLACEHOLDER").
Once the client has real photography, swapping it in is a matter of
replacing the `<WatercolorArt variant="..." />` calls with `<Image />`
components — not a redesign.

**Booking form delivery.** The form works end-to-end and validates
correctly, but submitted inquiries currently only appear in the server
console log — they are **not** emailed or saved anywhere a human would
see them. See the TODO block in `src/app/api/booking/route.ts` for the
two straightforward options (email via a service like Resend, or
writing to a database) and exactly what code to add. This requires
credentials only the client/resort can provide.

**Ambient sound.** The sound toggle button is fully functional UI, but
there is no audio file loaded — see `src/components/SoundToggle.tsx`.
Drop a licensed ocean-ambience MP3 into `public/audio/ocean-ambience.mp3`
and it works immediately.

**All names, prices, and descriptions** (room names, restaurant names,
prices, testimonials) are placeholder content written to match the
brief's tone — not the client's actual offerings. Edit
`src/lib/content.ts` to replace with real information.

---

## Project structure

```
src/
  app/
    layout.tsx          — root layout, fonts, SEO metadata
    page.tsx             — assembles all sections in order
    globals.css           — watercolor textures, custom keyframes
    api/booking/route.ts  — booking form submission handler
  components/             — one file per section/UI piece
  lib/
    content.ts             — ALL editable text lives here
```

If you only need to change text (prices, names, descriptions), you
should only ever need to open `src/lib/content.ts`.

---

## Deployment

This project is not yet deployed anywhere. The two common paths:

1. **Vercel** (simplest for Next.js): connect the GitHub repo, it
   builds and deploys automatically on push. Free tier is sufficient
   for early traffic.
2. **Source code handoff only**: if the contract calls for delivering
   the repository rather than a live URL, this folder (once
   `node_modules` is excluded, which `.gitignore` already handles) is
   what gets pushed to GitHub and handed over.

Confirm which of these the contract actually requires before assuming
either one.
