# DESIGN.md: patrickgalicia.com

A dark, playful, **retro CRT-terminal** developer portfolio. Amber-phosphor orange and green-phosphor forest green sit on a near-black screen, with `>` links, DOS prompts and terminal windows. These meet bold Poppins display type and hard-offset "sticker" shadows. The retro layer is **accent level**: it covers the chrome (frames, title bars, nav, prompts, buttons, tags, footer). Body copy stays in clean Poppins. Tokens live in `src/app/globals.css` (`@theme`).

## CRT layer

- **Font:** VT323 (`font-crt`), used for title bars, nav, prompts, buttons, tags, dates, the footer status bar and the 404 page. Never below 18px, and never for paragraphs.
- **Phosphor green:** `phosphor` `#4FBF7A` is a lighter tint of the brand green, used only for small terminal text (prompts, log dates). `secondary` stays for fills, shadows and bands.
- **Glow:** `text-shadow-glow` on the h1 and nav wordmark. `text-shadow-glow-label` (green offset plus amber glow) on the h2 and project titles.
- **Scanlines:** a static fixed `body::after` overlay (3px lines at 12% black plus an edge vignette). It's decorative, with `pointer-events: none`, and is hidden in forced-colors and print. Never animate it.
- **Corners:** square. Radius tokens are 1–2px.
- **Focus:** a 2px dashed amber outline.
- **Components:**
  - `TerminalWindow` / `TitleBar`: amber title bar `[ name.ext ]` with decorative `─□×` controls, a 2px amber frame and a green offset shadow. The project dialog's × is the real close button.
  - `Prompt`: `C:\PATRICK> COMMAND` in phosphor, decorative and `aria-hidden`.
  - `Tag`: `[ skill ]`. Solid amber means daily, dashed outline means familiar.
- **Motion:**
  - Small project tiles reveal an uppercase VT323 name bar on hover and focus.
  - Under reduced motion, everything is static and shown at once.
- **Rhythm:** the Contact section is the one full-bleed forest-green band. The footer is an inverted amber status bar (`READY.`).

## Color

| Token | Value | Use |
|---|---|---|
| `bg` | `#0E0E0E` | Page ground, with a 29px dot grid (`rgb(229 229 229 / .2)` dots) |
| `surface` | `#161616` | Dialogs and the project page card |
| `ink` | `#EDE7DD` | Body text (warm off-white) |
| `muted` | `#A8A29A` | Meta text, nav links, labels |
| `line` | `ink` at 12% | Hairlines (nav border, footer rule) |
| `primary` | `#FF9F29` | Headings, the `>` glyph, primary buttons, focus ring, accents |
| `secondary` | `#1A4D2E` | Offset shadows, the role chip, button borders |

Project tiles add **no colors of their own**. Each tile is a dark screen (`bg`), and its art is drawn as an **amber phosphor duotone**: the `.phosphor` utility applies the `#phosphor` SVG filter in `layout.tsx`, mapping black to `#0E0E0E` and white to `#FF9F29`. On hover and focus the art "powers on" to full color. `backgroundColorHex` in `Projects.ts` is unused.

Never: violet, gradients on UI, more than one accent per element.

## Type

- **Display / body:** Poppins 400 / 600 / 700 / 900 (`font-sans`)
- **Accent:** Source Serif 4 *italic* (`font-serif`), used only for "Hello." and the hero role chip
- **Terminal:** JetBrains Mono (`font-mono`) for nav, meta lines, eyebrow labels and "I am a"

| Role | Size |
|---|---|
| Hero name (h1) | 60 / 72 / 96px, weight 900, tracking tight, orange |
| Section heading (h2) | 48 / 60px, weight 600, orange, ends with a period, `text-shadow: .15rem .15rem 0 secondary` |
| Item heading (h3) | 24 / 30px, weight 700 |
| Body | 16–18px, line-height 1.65–1.75, max ~65ch |
| Meta / eyebrow | 12–14px mono, uppercase for eyebrows |

## Shape and depth

- Radius: square terminal corners. The `md`, `lg` and `xl` tokens are all 2px, and `sm` is 1px.
- **Hard-offset shadow** is the signature: `0.25rem 0.25rem 0 secondary` (`shadow-offset`) on hover. Larger surfaces use `0.5rem` (`shadow-offset-lg`). The portrait carries both colors: orange to the top-left, green to the bottom-right (`shadow-portrait`).
- No blur shadows, glows or glassmorphism, except the sticky nav's backdrop blur.

## Components

- **TerminalLink:** `> label`. The `>` is orange, nudges 4px right on hover and the label turns orange. Off-site links open in a new tab with `noopener`.
- **Button: DOS menu commands.** The label is auto-bracketed (`[ SEE MY PROJECTS ]`), in uppercase VT323 at 22px, 44px tall, square, with a 2px amber border. There are two variants only:
  - **Primary** (one main action per screen): amber fill, black text.
  - **Secondary** (everything else): amber outline and text that inverts to an amber fill on hover and focus.
  - Both lift (-2px, -2px) with the green offset shadow on hover and focus, and drop flat on press.
  - The taste checker's `button-styles` also counts the project tiles as a third style. They are cards, not buttons, so that finding is accepted.
- **Tags:** see `Tag` in the CRT layer. The same component is used in the toolbox and for project stacks.
- **Role chip** (hero only): green block, white serif italic, orange offset shadow. It's a label, never a button.
- **Project bento:** 4 columns on phones and 8 from `md`, on 5.5rem rows. Tier 1 is 4×3, tier 2 is 4×2, tier 3 is 2×1 (2×2 on phones) and tier 4 is 1×1. Tiles have a 2px amber/25 border, an amber glowing title and a phosphor VT323 category label. Hover and focus turn the border full amber, lift the tile with `shadow-offset-lg`, zoom the art by 1.03 and power it on to full color.
- **Project dialog:** native `<dialog>` with a `surface` ground, 2px orange border and green offset shadow. It closes on Escape, the ✕ button or a backdrop click.

## Layout

- One container (`wrap`): max 56rem, with 20px gutters (32px from `md`). Every section shares these edges.
- Sections: `py-16` / `md:py-24`. The hero fills the first screen below the 64px sticky nav.

## Motion

- The hero enters once on load (`animate-rise`, staggered 80ms).
- The hero is one sentence: *Hello. My name is* → name → *I am a* [role chip] → fact clause ("shipping web products since 2019 for …," one size below the hero lines) → *and I'm* + typewriter.
- The typewriter loops through the phrases, with a `[ ❚❚ ]` pause control (44px, `aria-pressed`) to meet WCAG 2.2.2. The block cursor blinks only while it runs. Under reduced motion it's static and the control is hidden. On phones (below `sm`) the typed phrase sits on its own full-width line under "and I'm", with the pause control on the "and I'm" row, so nothing wraps or shifts while it types.
- Hovers: button lift, tile lift, `>` nudge, art zoom. All are transform-only, 200–300ms.
- `prefers-reduced-motion`: animations and transitions are effectively off, and the typewriter shows its first phrase.
- Scrolling: anchor clicks glide (`scroll-behavior: smooth`), but keyboard focus jumps instantly (`html:has(:focus-visible)` sets `auto`).

## Accessibility

- Every focusable element gets a 2px dashed orange `:focus-visible` outline, offset 3px.
- There is a skip link and one `h1` per page. Heading levels never skip.
- Decorative tile art has `alt=""`. Tiles without visible text get an `aria-label`.
