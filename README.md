# Mumbai Builds 

Landing site for **Mumbai Builds** — a Mumbai-wide student innovation platform.
Tagline: *Build What Matters*.



## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) + React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Scroll | [Lenis](https://github.com/darkroomengineering/lenis) smooth scroll on the GSAP ticker |
| Animation | GSAP + ScrollTrigger (reveals, parallax, timeline train), Framer Motion (FAQ accordion, hero terminal) |
| Type | Google Sans (via Google Fonts, incl. the Devanagari subset) |

## Getting started

```bash
npm install
npm run assets     # generate public/art/*.svg (also runs automatically on build)
npm run dev        # http://localhost:3000
```

## Layout

```
src/
  app/
    layout.tsx           root shell, font links, <body> background
    globals.css          theme vars, keyframes, marquee, FAQ gradient border
    page.tsx             section order
  components/
    SmoothScroll.tsx     Lenis + GSAP ticker + [data-speed] parallax
    GlobalBackground.tsx page-wide aurora wash + film grain
    Navbar.tsx           glass nav, scroll-progress bar, mobile sheet
    Hero.tsx             headline, lockup, CTAs
    FormatHighlight.tsx  36-hour hybrid format + entry fee band, under the hero
    CodeTerminal.tsx     typing code window (30ms/char, token colouring)
    OverviewSection.tsx  "in collaboration with" banner
    InsightPanel.tsx     reusable panel (Eligibility, Prize Pool)
    TimelineSection.tsx  local-train timeline, train rides the rail on scroll
    TracksSection.tsx    track tabs + featured card + Competition Format panel
    FinaleSection.tsx    Grand Finale run of day
    ValueSection.tsx     what participants take away
    PartnersSection.tsx  open partner slots by tier
    PeopleGrid.tsx       reusable grid (Mentors, Jury)
    SponsorsSection.tsx  call for sponsors
    JourneySection.tsx   infinite marquee gallery
    OrganizersSection.tsx hover-reveal organiser cards (3-across core grid)
    FaqSection.tsx       accordion
    CommunitySection.tsx community CTA with parallax frames
    Footer.tsx
  content/
    site.ts              ALL copy: eligibility, prizes, tracks, timeline,
                         finale schedule, value, FAQ, contacts, footer
```

## Editing content

Everything textual is in `src/content/site.ts`. The components are
presentational — change copy, dates, prize amounts, tracks, FAQs and contacts
there and nothing else needs touching.

**Registration link:** `REGISTRATION_URL` at the top of `src/content/site.ts`
is an empty placeholder — no Devfolio/Unstop link exists in this repo yet. Drop
the live URL in there and both "Register Now" CTAs (hero + navbar) point at it,
opening in a new tab. Until then they fall back to the inert `#register` anchor.

The FAQ answers were drafted from the Mumbai Builds brief (eligibility, team
size, fees, rounds, tracks, prizes, what to bring, travel, finale selection). If
you have final approved FAQ copy, replace the `faqs` array.

## Assets

`scripts/gen-assets.mjs` writes 37 original SVGs into `public/art/`:

- `logo.svg`, `hero-mark.svg`, `initiative.svg` — wordmark and hero lockup
- `emblem-mumbai.svg`, `emblem-region.svg` — insight-panel emblems
- `landmark-mumbai.svg`, `landmark-region.svg` — overview skylines
- `train.svg` — the timeline train
- `track-*.svg` — one artwork per track
- `prize-emblem.svg` — the Prize Pool trophy (the ₹ is drawn as stroke paths,
  not `<text>`, so it cannot fall back to a tofu box)
- `avatar-01..12.svg` — mentor / jury / organiser placeholders
- `gallery-01..12.svg` — marquee tiles
- `partner-slot.svg`, `community.svg`

Replace any file in `public/art/` with a real image (keeping the filename and
roughly the aspect ratio) and the layout holds.

Supplied (non-generated) artwork lives in `public/art/assets/`. The four
insight-panel card thumbnails — `where-you-study.webp`,
`inter-college-teams.webp`, `beyond-the-cash.webp`, `on-the-record.webp` — are
rendered `object-contain` inside a square tile, so a 4:3 source is letterboxed
rather than cropped.

**Browser tab icon:** `public/art/assets/mumbai_builds_tab_logo.jpg` is the
source. `src/app/icon.png` (512×512) and `src/app/apple-icon.png` (180×180) are
resized from it; Next's App Router file convention emits the `<link rel="icon">`
and `<link rel="apple-touch-icon">` tags. Re-run the resize after swapping the
source — there is no `favicon.ico` in the tree, on purpose.

## Accessibility & motion

`prefers-reduced-motion: reduce` disables Lenis, skips the hero typing
animation, freezes the marquee, and forces all GSAP reveal targets to their
final visible state, so no content is ever stuck at `opacity: 0`.
