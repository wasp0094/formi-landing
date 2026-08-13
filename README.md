# Formi, pre-launch landing page

Marketing site for Formi, a practice management platform for physiotherapists
and a guided recovery app for their patients. Pre-launch: the page sells a demo
call, not a signup.

## Running it

```bash
npm run dev
```

Then open http://localhost:3000. Build with `npm run build`.

## Stack

- Next.js 16 (App Router) with TypeScript
- Tailwind CSS v4, tokens defined in `src/app/globals.css` under `@theme`
- [Motion](https://motion.dev/) for scroll reveals and the hero entrance
- GSAP with ScrollTrigger, used only for the pinned section in `HowItWorks`
- Phosphor Icons
- Satoshi and General Sans, self hosted via `next/font/local`

## Structure

```
src/
  app/
    globals.css      design tokens, type scale, layout utilities
    layout.tsx       fonts and metadata
    page.tsx         section order
    fonts/           self hosted woff2
  components/
    Nav.tsx  Footer.tsx
    ui/              Button, Reveal, Logo (generated, see ATTRIBUTION.md)
    sections/        one file per page section
public/images/       photography, committed rather than hotlinked
```

## Design rules this page follows

The page was built against two design skills, both vendored into
`.claude/skills/` so future work stays consistent:

- `taste-skill` for anti-generic frontend rules
- `ui-ux-pro-max` for industry design system data

The rules that most shape the code:

- **One accent.** `--color-accent` is the only non neutral colour on the page,
  and it is `#187382`, lifted straight from the brandmark rather than derived.
- **One radius system.** Pill for anything interactive, 20px for large media,
  12px for small cells.
- **One theme.** The page is light throughout. The single deliberate switch is
  the closing call to action, used once and at the end.
- **No em dashes or en dashes** anywhere in visible copy. Enforced by review;
  `grep -rn '—\|–' src/` should return nothing.
- **No fake product UI.** There are no invented dashboards, no div built
  screenshots, no mock charts. Photography and typography carry the page.
- **No fabricated proof.** No logo wall, no testimonials, no invented metrics.
  Formi has no customers yet and the page never implies otherwise.
- **Motion is motivated.** Reveals are a small rise and fade. GSAP owns exactly
  one section. There are no scroll event listeners; everything uses
  ScrollTrigger, `whileInView`, or `useInView`.
- **Reduced motion** collapses every animation, both in CSS and per component.

## The one external claim

The statistic in the second section is the only third party claim on the page.
It is sourced to Bassett, *New Zealand Journal of Physiotherapy*, 2003, and the
wording deliberately says "non-adherent or partially adherent", because that is
what the source measured.

The commonly circulated version of this stat, that 50 to 65 percent of patients
"do not complete" their programme, is not supportable. Bassett's own figure for
failing to complete a course of physiotherapy is roughly 10 percent. If you
reuse this number in a deck or a pitch, use the wording on this page, not the
stronger version.

## Conversion

Every "Book a demo call" control renders `components/ui/BookDemo`, which reads
its destination from `BOOKING_URL` in `src/lib/site.ts`. Change the scheduler
there and every instance follows. Booking opens in a new tab so the reader does
not lose the page.

## Deployment

Hosted on Vercel and connected to this repository, so deploys are automatic.

- **Push to `main`** builds and promotes to production.
- **Push any other branch, or open a pull request,** builds a preview
  deployment and comments the URL on the PR.

There is no need to run `vercel` by hand. If you ever do want a one off deploy
from your machine, `vercel` gives a preview and `vercel --prod` goes live.

The page currently sets `robots: noindex, nofollow` in `src/app/layout.tsx`.
That is deliberate while Formi is pre-launch. Flip both to `true` on the day
you actually want to be found.

## Before launch

- Replace the stock photography with licensed Indian clinical imagery. See
  `ATTRIBUTION.md`.
- Add a real contact address. The site deliberately has none: the only address
  it carried was not a working mailbox, and booking a call is currently the
  single route in.
- Point the domain and set a real Open Graph image.
