# Handoff spec: Orbit Northwest website

Last updated December 17, 2026. Source of truth: `site.css`, `site.js`, `data.js` and the HTML pages in this folder.
Live preview: https://claude.ai/artifact/DWqcKKMno8bm2bHhYiyxuM

## Overview

Marketing site for Orbit Northwest (Bend, Central Oregon): AI helpers, dashboards and workshops for small local
businesses. The audience is owners and office managers who are busy and not technical, so every screen favors plain
words, one clear next step ("Book a free call") and calm motion.

The look is a hand-drawn night sky at the top of each page that fades into one long cream "day", then back to night
in the footer. Nothing is boxed: no card borders, no divider lines, no eyebrow labels above headings.

Plain static site, no build step. `site.js` injects the nav and footer and renders cards from `data.js`, so all
editable content (dashboards, automations, workshops, contact details) lives in `data.js`.

| Page | File | Notes |
|---|---|---|
| Home | `index.html` | Animated planet hero, services, live dashboard showcase, popular helpers, how it works, closing CTA |
| Dashboards list | `dashboards.html` | Cards from `DASHBOARDS` |
| Dashboard detail | `dashboard.html#<id>` | One template, filled by hash |
| Automations list | `automations.html` | Cards from `AUTOMATIONS`, filter chips by category |
| Automation detail | `automation.html#<id>` | One template, filled by hash |
| Workshops | `workshops.html` | Cards from `WORKSHOPS` |
| About | `about.html` | |
| Contact | `contact.html` | Preview form; does not send yet. Accepts `?topic=` / `#` to preselect |
| Gouda Grounds HQ | `gouda-grounds-hq.html` | Self-contained sample dashboard with its own styles |

## Layout

- Content column: `--max` 1180px, centered (`.wrap`).
- Side gutters: `--gut-l` / `--gut-r` = `max(5vw, 16px, safe-area inset)`. Never less than 16px on a phone.
- Section rhythm: `.band` vertical padding `clamp(56px, 8vw, 104px)`; `.band.tight` uses `clamp(40px, 5vw, 64px)`.
- Section heading block (`.head`): max 60ch wide, 14px gap, `clamp(28px, 4vw, 44px)` below.
- Nav height 68px, sticky, overlapping the hero (`margin-bottom: -68px`); `scroll-padding-top: 90px` so anchors land below it.
- Card grids: three columns, one column under 900px.

## Design tokens

Defined on `:root` in `site.css`. Use the token, not the hex.

### Color

| Token | Value | Usage |
|---|---|---|
| `--ink` | #022121 | Night backgrounds, headings and text on cream |
| `--cream` | #FBF3E2 | Page background, text and buttons on night |
| `--basalt` | #3B4547 | Body copy on cream (8.9:1) |
| `--plum` | #4A2F57 | Primary buttons on cream, text links, selected chip |
| `--teal` | #02C9B3 | Hero accent ("the good stuff."), active nav item, input focus, button glow |
| `--pine` | #029C8E | Keyboard focus ring |
| `--deep-pine` | #0A5650 | Card title on hover, default pill text |
| `--mist` | #F3E8D3 | Deeper cream: hover wash on service rows, chips, default pills |
| `--field` | #FFFCF5 | Form field fill |
| `--lavender`, `--blush`, `--sherbet`, `--seafoam`, `--sage`, `--sunset`, `--slate`, `--lake`, `--paper`, `--gold`, `--pink` | brand kit | Available; most are not used on the current pages |

Hard-coded accent values that should become tokens (see Cleanup):

| Suggested token | Value | Usage |
|---|---|---|
| `--orbit-teal` | #05C6AF | Teal icon ring and star |
| `--orbit-plum` | #6B4A7A | Plum icon ring and star |
| `--orbit-gold` | #F2A427 ring / #FBB341 star | Gold icon ring and star; #FBB341 also fills "on" pills and footer column titles |
| `--orbit-pink` | #F90F8E | Pink icon ring and star, arrow on `.link` |
| `--night-1..3` | #0A3433 / #03201F / #011516 | Home hero radial gradient |

**Color rules:** teal, plum and gold carry the site. Pink is a small spark only (one icon per group of three, link
arrows). No peach. Buttons are plum on cream and cream on night.

### Type

| Role | Family | Size | Weight / line height |
|---|---|---|---|
| Home hero title (`.hx h1`) | Lora (`--f-display`) | `clamp(40px, 5.4vw, 76px)` | 500 / 1.04, −0.02em |
| Inner page title (`.hero.small h1`) | Lora | `clamp(32px, 5vw, 52px)` | 500 / 1.06 |
| Section title (`.head h2`) | Lora | `clamp(28px, 4vw, 40px)` | 600 / 1.15 |
| Service row title (`.svc h3`) | Lora | 24px | 600 |
| Card / step title | Lora | 20px | 600 |
| Hero lede | DM Sans (`--f-body`) | `clamp(17px, 1.6vw, 19px)` | 400 / 1.7, opacity .76 on night |
| Body | DM Sans | 17px | 400 / 1.6 |
| Card body | DM Sans | 16px | 400 |
| Button | DM Sans | 15.5px (nav 14.5px) | 500 |
| Pill | DM Sans | 13px | 600 |
| Footer fine print | DM Sans | 14px | 400, opacity .6 |

Headings use `text-wrap: balance`. Headings are plain: the only colored italic is "the good stuff." in the home hero.
Fonts load from Google Fonts: DM Sans 400–700 and Lora 500, 600, 700 and italic 500.

### Shape and effects

| Token | Value | Usage |
|---|---|---|
| `--r` | 22px | Large radius (service rows) |
| (pill radius) | 999px | Buttons, chips, pills, nav items |
| (field radius) | 14px | Inputs |
| `--glow` | teal ring + 22px and 54px teal glows | Primary button hover |
| `--F` | `clamp(160px, 18vw, 280px)` | Length of the night-to-cream fade |

## Components

| Component | Class | Variants | Notes |
|---|---|---|---|
| Primary button | `.btn.pink` | On cream: plum fill, cream text. On `.hx`, `.hero`, `.night`, `.plum`: cream fill, ink text | Min height 48px, padding 12×26. The class name says "pink" for history; it is plum. |
| Nav button | `.nav .btn.pink` | Outline (cream 35% inset ring) → cream fill on hover | 40px tall |
| Secondary button | `.btn.soft` | Plum | Same as primary on cream |
| Text link (hero) | `.text-link` | | Cream at 85%, arrow gap grows 8→12px on hover |
| Inline link | `.link` | | Plum text, 600 weight, pink arrow that slides 4px on card hover |
| Orbit icon | `.icon` | default teal, `.plum`, `.gold` / `.sherbet`, `.blush` (pink) | 84×56. Line symbol (30px) inside a tilted (−16°) ring that is thick at the ends (4.5px) and thin across the middle (1.5px). The front half of the ring passes in front of the symbol. A 13px four-point star rides the ring. Symbol set from `ic()` in `site.js`. |
| Card | `.card` / `a.card` | | No box. Icon, title, text, then a foot row with a pill and a link. Whole card is the link. |
| Service row | `.svc` | | Icon, title and text, round 44px arrow button. Mist wash on hover. Arrow hidden under 860px. |
| Pill | `.pill` | default mist / deep-pine, `.on` gold / ink | Used for "Saves X hrs a week" |
| Filter chip | `.chip` | `aria-pressed=true` → plum / cream | 40px tall. Automations page. |
| Steps | `ol.steps` | | Three columns, one under 760px. Icon, title, text. No numbers, no lines. |
| Device preview | `.device` | | Gouda Grounds screenshot in a browser frame, tilted −9° / 3° in perspective |
| Footer | `.footer` | `.after-plum` when a plum band sits above it | Badge logo, three link columns with gold Lora titles, fine print |

Each card's icon tint comes from `tint` in `data.js`: `""` (teal), `plum`, `gold`, `sherbet` (also gold), `blush` (pink).
On the home page, every group of three icons uses one of each: teal, pink, gold.

## States and interactions

| Element | State | Behavior |
|---|---|---|
| Primary button | Hover | Rises 1px, teal glow (`--glow`). 0.2s. |
| Primary button | Focus | 2px `--pine` outline, 3px offset |
| Primary button | Disabled / loading | Not designed yet. Suggest 50% opacity, no glow, `aria-busy` while sending. |
| Nav link | Hover / current | 8% cream wash / teal text on 16% teal wash (`aria-current="page"`) |
| Nav | Scrolled past 24px or menu open | 86% ink background with 16px backdrop blur. 0.35s. |
| Card | Hover | Title turns deep pine, link arrow slides 4px, icon star travels the ring. The ring color never changes. |
| Service row | Hover | Mist background, arrow circle fills ink and slides 4px, star travels |
| Icon star | Leave hover | Star pauses wherever it is (animation paused, not reset) |
| Device preview | Hover | Turns to face the viewer and scales to 1.14 (1.04 under 860px). 0.6s, `cubic-bezier(.2,.7,.2,1)`. Anchored at 35% from the left so it never covers the copy. |
| Chip | Hover / pressed | Seafoam / plum with cream text |
| Input | Focus | Teal border and 4px soft teal ring |
| Contact form | Error | Native required-field messages first. Custom message in `#f-err` if name or email is missing or invalid. |
| Contact form | Success | Form is replaced by a thank-you panel with the person's first name and email, and a "Start over" button. Preview only: no message is actually sent. |

## Responsive behavior

| Breakpoint | Changes |
|---|---|
| Desktop (>1024px) | Hero text left, planet right. Three-column cards and steps. Four-column footer. |
| ≤900px | Card grids and dashboard grids go to one column |
| ≤860px | Nav links collapse into a 44×44 menu button. Services go to one column, row arrows hidden. Device preview loses its tilt. |
| ≤820px | Hero stacks: text, then planet. Planet height `clamp(250px, 70vw, 400px)`. Steps and split layouts one column. Footer two columns. |
| ≤760px | Steps one column |
| ≤720px | Automation flow becomes vertical; closing CTA stacks |
| ≤600px | Contact form name/business fields stack |

Tested with no sideways scrolling at 1440, 1280, 640, 390 and 320px wide.

## Edge cases

- **Long names:** card titles wrap (balanced); nothing is truncated. Keep automation names under about 28 characters so they stay on one or two lines in a three-column grid.
- **Orbit labels:** helper labels on the planet should stay short (under 18 characters). They currently get clipped mid-word when passing behind the planet. Fix: fade the whole label instead of masking it.
- **Pills:** `white-space: nowrap`; keep "Saves …" text under about 26 characters.
- **Unknown detail id** (`dashboard.html#nope`): should fall back to the first item or link back to the list. Verify before launch.
- **Missing image:** the device preview has alt text and a white background, so a failed image still reads as a frame.
- **Slow connection:** fonts use `display=swap` (Georgia and system sans show first). The planet scene fades in over 1.4s once the image loads.
- **No JavaScript:** the nav, footer, cards and planet are all injected by script, so the site needs JavaScript. Acceptable for a preview; for launch, consider pre-rendering the nav and footer.
- **Empty filter result:** the automations filter always has at least one match today. If categories change, add a "Nothing here yet" line.

## Animation and motion

| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Hero title lines | Page load | Rise 18px and fade in, staggered 0.12s per line | 0.9s | `cubic-bezier(.2,.7,.2,1)` |
| Hero lede, buttons | Page load | Same rise, at 0.36s and 0.48s | 0.9s | same |
| Planet scene | Page load | Fade in after 0.2s | 1.4s | ease |
| Helpers on the ring | Always | Four dots circle the planet on their own tilted rings (speed 0.13 rad/s, a quarter turn apart). Far half hidden behind the planet. Size and opacity scale with depth. Labels ride above or below their dot. | ~48s per lap | linear |
| Stars | Always | Some flecks twinkle between 35% and 90% opacity | 5s loop | ease-in-out |
| Icon star | Card or row hover | Travels the ring, pauses on leave | 7s per lap | linear |
| Device preview | Hover | Untilts and zooms | 0.6s | `cubic-bezier(.2,.7,.2,1)` |
| Section edges | Static | Night sections fade into cream through eased gradient masks (`--F`); no visible seams | — | — |

With `prefers-reduced-motion: reduce`, every animation above is off and the planet scene is still.

## Accessibility notes

Already in place:
- One `h1` per page, `lang="en"`, alt text on every image.
- Planet scene is `role="img"` with a written description; moving labels are hidden from screen readers.
- Visible 2px focus ring on everything focusable; tab order matches the visual order.
- Chips use `aria-pressed`; menu button has `aria-label` and `aria-expanded`.
- All form fields have labels and `autocomplete`.
- Body text contrast 8.9:1 or better; layout holds at 200% and 400% zoom and with WCAG text-spacing overrides.

To do before launch (from the December 17 audit):
1. Pause/play button on the planet scene (WCAG 2.2.2, Level A). Also pause it when the hero is off screen.
2. "Skip to content" link as the first focusable item, and wrap page content in `<main>` (2.4.1, 1.3.1).
3. Contact form: `role="alert"` on `#f-err`; move focus to the "Thanks" heading (`tabindex="-1"`) after submit (4.1.3).
4. Gouda Grounds dashboard contrast: menu labels to about #6A6F6C, orange avatars to about #B85F12, red pill text to about #A8302A (1.4.3).
5. Mobile menu: close on Escape and return focus to the button; switch its label to "Close menu" while open; add `aria-controls`.
6. Tap areas of at least 44px on footer links and "See how" links (padding only).
7. Footer column titles are `h4` after `h2`: make them plain text or `h2`. Add a hidden `h2` above card grids on list pages.
8. Use `--deep-pine` for the focus ring on cream sections (teal is 3.09:1 there, just over the minimum).

Keyboard: Tab moves through nav, then page content in reading order. Enter follows links and toggles chips. Space
toggles chips and checkboxes. The mobile menu opens and closes with Enter or Space.

## Cleanup for whoever picks this up

`site.css` grew through many design rounds, so later rules override earlier ones. Before adding features:
- `.icon` is defined twice (round teal disc near the top, orbit version lower down). Delete the old one.
- `.steps .n` styles remain but the step numbers were removed.
- `.btn.pink` is plum. Rename to `.btn.primary`, and `.icon.blush` to `.icon.pink`.
- `h2 em` accent styles are unused (headings are plain now).
- Move the hard-coded orbit colors into tokens (see the color table).
