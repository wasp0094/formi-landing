# Asset attribution

## Brand identity

Formi's own artwork, supplied as SVG. Not third party, no licence question.

`src/components/ui/Logo.tsx` is **generated**, not hand written. Run
`node scripts/genlogo.mjs` to rebuild it from the source SVGs, which live
outside this repo in `OneDrive/Documents/formi`. The path data is copied
verbatim so the mark and wordmark stay exact; do not edit it by hand.

| Variant | Use |
| --- | --- |
| `lockup` | Badge plus wordmark. Nav and footer. |
| `badge` | Rounded teal tile with the mark. Tight spaces, app icons. |
| `mark` | Strokes alone, inherits `currentColor`. |

`src/app/icon.svg` is the badge, served automatically by Next as the favicon.

Two notes on how the supplied artwork was adapted:

- **The tagline was dropped.** The supplied lockup reads "Your recovery,
  continued.", which is the patient facing line from the mobile app. This site
  sells to physiotherapists and leads on "Your practice. Under control.", so
  the lockup here is badge plus wordmark only.
- **The wordmark was recentred.** In the source it sits high, because the
  tagline sits beneath it. Without the tagline it is shifted down 8.35 units so
  it centres against the badge.

The accent colour throughout the site is `#187382`, taken directly from the
badge fill rather than derived, so the site and the identity match exactly.

## Photography

All four photographs are from Unsplash, used under the
[Unsplash License](https://unsplash.com/license), which permits commercial use
without attribution. Credit is recorded here as good practice, and because you
will want the source IDs if you ever need to re-crop or replace them.

Files live in `public/images/` and are committed to the repo rather than
hotlinked, so the page never depends on a third party CDN staying up.

| File | Unsplash photo ID | Used in |
| --- | --- | --- |
| `hero-session.jpg` | `photo-1540205895360-4ad4cffb3aa8` | Hero |
| `assessment.jpg` | `photo-1645005512968-0c1fe99f0093` | What Formi is, therapist block |
| `home-programme.jpg` | `photo-1758272421829-7028296dee8f` | What Formi is, patient block |
| `hands-on-care.jpg` | `photo-1519823551278-64ac92734fb1` | Capabilities grid |

Source URL pattern: `https://images.unsplash.com/<photo-id>`

### Known gap, worth fixing before launch

Every person shown is white or European looking. Formi launches in India and
sells to Indian physiotherapists, so this is a real mismatch between the page
and its audience. Unsplash's free library does not currently hold usable South
Asian physiotherapy imagery. Before going public, replace at least the hero and
the two "What Formi is" photographs with licensed images from Getty, iStock or
Adobe Stock, all of which have strong Indian clinical libraries. A commissioned
shoot in one of your first cohort clinics would be better still, and would
remove the stock look entirely.

No photograph on this site is captioned as a named customer, and no quote is
attributed to any person shown. Formi has no customers yet, so nothing on the
page may imply otherwise.

## Typefaces

Both faces are from [Fontshare](https://www.fontshare.com/) by the Indian Type
Foundry, free for personal and commercial use. They are self hosted in
`src/app/fonts/` and loaded through `next/font/local`, so there is no external
font request at runtime.

- **Satoshi** (400, 500, 700, 900), used for display and headings
- **General Sans** (400, 500, 600), used for body copy

Neither face carries Devanagari coverage. If the site is ever translated into
Hindi, pair in Noto Sans Devanagari rather than substituting the whole system.

## Icons

[Phosphor Icons](https://phosphoricons.com/) via `@phosphor-icons/react`, MIT
licensed. Used at `light` and `bold` weights only. No icon on this page is
hand drawn as inline SVG path data, apart from the Formi wordmark itself, which
is a brand mark rather than an icon.
