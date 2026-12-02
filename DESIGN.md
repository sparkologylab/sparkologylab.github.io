---
name: Sparkology Lab — Living Lab Bonsai
description: Client-approved 10/10 zero-chrome spatial landing page uniting a sunlit robotics lab, a 12-grade growing bonsai curriculum, playful student progression, and bioluminescent kinetic STEM glyphs.
colors:
  primary: "#39ff7a"
  sap-stream: "#8affb2"
  bud-core: "#dcffe8"
  mint-trace: "#c8ffdc"
  emerald-deep: "#22d97c"
  stage-void: "#141714"
  glass-canopy-inner: "rgba(14, 34, 22, 0.86)"
  glass-canopy-outer: "rgba(8, 18, 12, 0.92)"
  portal-veil: "rgba(8, 28, 16, 0.98)"
  pure-flash: "#ffffff"
rounded:
  full: "50%"
spacing:
  edge-inset: "16px"
  viewport-clamp: "56px"
  glyph-offset: "44px"
components:
  glyph-ring:
    backgroundColor: "{colors.glass-canopy-outer}"
    rounded: "{rounded.full}"
    size: "96px"
  glyph-canvas:
    size: "76px"
  bloom-portal:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
    size: "24px"
  brand-logo:
    width: "90px"
---

# Design System: Sparkology Lab — Living Lab Bonsai

## Overview

**Creative North Star: "The Living Lab Bonsai"**

This design system captures the exact philosophy of the client-approved landing page (`index.html`). It rejects conventional marketing landing-page chrome—there are no navigation bars, hero headlines, feature cards, buttons, modals, or visible text labels anywhere on the stage. Instead, the entire viewport acts as a full-bleed architectural diorama inside a sunlit glass-walled robotics laboratory, where two students on the left and a pine bonsai tree on the right grow together across Classes 1 through 12.

Interaction is completely diegetic and tactile. Scrubbing across the stage cross-fades twelve photographic bonsai growth stages while smoothly scaling the students and swapping whimsical, grade-coded SVG cosmetics—from a Class 1 propeller beanie and pacifier up to Class 12 Einstein hair, orbiting atoms, and graduation caps. Inspecting any branch canopy dims surrounding foliage and awakens a bioluminescent emerald nervous system: flowing sap conduits, staggered glowing twigs, and interactive buds crowned by a frosted-obsidian reticle streaming real-time Canvas physics and engineering glyphs before blooming into a full-screen launch portal.

*Scope note:* This system governs the **landing page only**. Downstream simulation pages (`sims/class-XX/*.html`) and other product surfaces intentionally adopt varied themes rather than inheriting this landing stage's visual rules.

**Key Characteristics:**
- Zero visible UI text or conventional web chrome (`<title>` empty, zero headings/cards/buttons); meaning lives purely in photography, vector cosmetics, organic SVG overlays, and animated Canvas glyphs.
- Continuous 12-stage temporal scrubbing (`Class 1`–`Class 12`) binding photographic cross-fade, student physical scaling (`0.72` to `1.12`), and discrete SVG cosmetic milestones.
- Bioluminescent emerald overlay layer (`#39ff7a` / `#8affb2` / `#dcffe8`) floating strictly on top of cool daylight studio photography (`#141714` backdrop).
- Procedural kinetic iconography rendered live at 60fps in HTML5 Canvas inside a frosted glass orbital ring.

## Colors

A dual-layer chromatic discipline: cool, daylight-balanced photography of a modern glass robotics lab and living foliage grounded by a dark `#141714` stage frame, electrified solely by a narrow bioluminescent chlorophyll-emerald spectrum for interactive telemetry and transitions.

### Primary
- **Bioluminescent Emerald** (`#39ff7a`): The signature living-signal color. Used for kinetic Canvas glyph strokes and focal dots, active bud core drop-shadows, hovered bud halos, cyber visors, headphones, and orbiting student atoms.
- **Luminous Sap** (`#8affb2`): Flowing internal branch conduit stroke (`3.5px` dashed Bezier path) that animates along active canopy branches.
- **Chlorophyll Core** (`#dcffe8`): Soft glowing center of each unhovered curriculum bud (`r=6`), calming the eye until peak hover/focus.
- **Phosphor Trace** (`#c8ffdc`): Pale mint-white secondary stroke for mechanical rods, dashed visor scanlines, and secondary glyph accents.
- **Refracted Jade** (`#22d97c`): Deeper spectrum emerald used as the third refracted beam in the optical prism glyph.

### Neutral
- **Obsidian Moss** (`#141714`): Root viewport background (`html, body`) framing the aspect-locked `1376:768` scene without harsh pure black.
- **Deep Canopy Glass** (`rgba(14, 34, 22, 0.86)`): Inner radial highlight of the floating `#glyph-ring` glass lens.
- **Midnight Pine** (`rgba(8, 18, 12, 0.92)`): Outer radial body of `#glyph-ring`, giving high-contrast backing for luminous `#39ff7a` Canvas animations over bright lab windows.
- **Portal Canopy Veil** (`rgba(8, 28, 16, 0.98)`): Outer radial ring of `#bloom-portal` that floods the viewport during simulation launch.
- **Peak Flash** (`#ffffff`): Reserved exclusively for focused/hovered bud cores and incident prism light beams.

### Named Rules
**The Bioluminescent Overlay Rule.** The emerald accent spectrum (`#39ff7a` family) is reserved strictly for interactive SVG/Canvas telemetry, glowing buds, and playful cyber-science student props—never for background fills or static decoration at rest.

**The Chromatic Restraint At Rest Rule.** Before pointer engagement, the bonsai and laboratory read as natural daylight photography; luminous emerald elements remain invisible (`opacity: 0`) until a branch is activated or focused.

## Layout

The landing page operates as a single fixed, non-scrolling, aspect-locked diorama (`1376 / 768` native ratio) centered inside a `100% × 100%` `#stage` (`position: fixed; inset: 0; overflow: hidden`).

- **Aspect-Locked Scene Frame (`#scene-frame`):** Sized with `width: max(100vw, calc(100dvh * (1376 / 768)))` and `height: max(100dvh, calc(100vw * (768 / 1376)))` so SVG overlays (`students-overlay` `0 0 720 1080`, `branch-overlay` `0 0 900 720`, both `preserveAspectRatio="xMidYMax meet"`) remain pixel-locked to the underlying raster cutouts.
- **Two-Anchor Foreground Composition:**
  - **Left Anchor (`#students-layer`):** `left: 8.6%; bottom: 0; width: 26.2%; height: 67.5%`, scaling from `0.72` to `1.12` around `center bottom`.
  - **Right Anchor (`#bonsai-layer`):** `right: 0.4%; bottom: 0; width: 61.5%; height: 86.2%`, anchored at `center bottom` with dual cross-fading frames (`#bonsai-a`, `#bonsai-b`).
- **Safe-Area Brand Pin (`#brand-logo`):** Fixed top-left at `top: max(16px, env(safe-area-inset-top))` and `left: max(16px, env(safe-area-inset-left))`, scaled fluidly via `clamp(56px, 6.2vw, 90px)`.
- **Portrait / Narrow Viewport Adaptation (`@media (max-aspect-ratio: 105/100)`):** Unlocks `#scene-frame` to `100vw × 100dvh`, shifts `#lab-bg` focal origin to `42% center`, and re-proportions `#students-layer` (`left: 1%; width: 43vw; height: 55dvh`) and `#bonsai-layer` (`right: -1%; width: 67vw; height: 58dvh`) so students and bonsai stay side by side without clipping.

### Named Rules
**The Grounded Baseline Rule.** Foreground subjects (`#students-layer`, `#bonsai-layer`) always anchor to `bottom: 0` with `transform-origin: center bottom` and `object-position: center bottom`, ensuring feet and plinth stay planted on the lab floor across every grade scale and viewport ratio.

## Elevation & Depth

Depth is achieved through **photographic scene compositing paired with selective tonal dimming and bioluminescent light emission**—never Material drop-shadow cards.

When any branch canopy activates (`.has-active-branch`), the raster bonsai recedes (`filter: brightness(0.80) saturate(0.88)`, `220ms ease`) so active SVG telemetry and floating glass controls pop cleanly forward without obscuring tree structure.

### Shadow & Glow Vocabulary
- **Branch Aura Emission** (`filter: drop-shadow(0 0 12px rgba(48, 255, 118, 0.85)) drop-shadow(0 0 26px rgba(24, 235, 96, 0.55))`): Soft dual-radius green luminescence framing the active canopy region.
- **Sap Conduit Glow** (`filter: drop-shadow(0 0 8px #39ff7a)`): Focused neon highlight along the animated sap stream.
- **Bud Core & Focused Halo Glow** (`filter: drop-shadow(0 0 8px #39ff7a)` at rest; `filter: drop-shadow(0 0 14px rgba(57, 255, 122, 0.95))` on hover/focus): Pinpoint bloom signaling a clickable simulation target.
- **Glyph Ring Frosted Glass** (`box-shadow: 0 0 22px rgba(42, 255, 118, 0.45), inset 0 0 18px rgba(42, 255, 118, 0.18)` + `backdrop-filter: blur(8px)`): Suspended optical lens separating the live Canvas glyph from the sunlit glass lab behind it.

### Named Rules
**The Dim-to-Illuminate Rule.** Never raise contrast with heavy dark overlays across the whole screen; dim only the `#bonsai-layer` frames (`brightness(0.80) saturate(0.88)`) so the glowing emerald layer claims foreground priority while keeping the lab bright and inviting.

## Shapes

Every interactive surface on the landing stage rejects rectangular boxes and sharp corners in favor of two pure geometries:

- **Organic Bezier Silhouettes:** Branch hit/aura regions use smooth closed cubic Bezier lobes (`C`) hugging each pine cloud; sap conduits and twig stems use quadratic Bezier curves (`Q`) with rounded line caps (`stroke-linecap: round`).
- **True Circles (`50%` radius):** Curriculum buds (`r=6` core inside `r=16` halo), the floating `#glyph-ring` (`96px × 96px`), and the expanding `#bloom-portal` (`24px` seed scaling to `165x`) are strictly circular, echoing organic cells, atoms, and lenses.

## Components

Every component is an inline, chrome-free stage artifact rather than a traditional UI control.

### Interactive Branch & Sap Conduit (`.branch-group`)
An invisible canopy hotspot that transforms a foliage cloud into a living circuit on hover or tap.
- **Shape:** Closed cubic Bezier region (`.branch-hit`, `.branch-aura`) paired with an internal quadratic sap curve (`.branch-sap`).
- **States:** `opacity: 0` at rest; `.is-active` enables `2.6s` breathing aura (`rgba(48, 255, 118, 0.26)` fill, `rgba(120, 255, 165, 0.92)` `3px` stroke) and `1.3s` `sap-flow` stroke-dashoffset stream (`#8affb2`, `3.5px`).

### Curriculum Bud & Staggered Twig (`.twig-stem`, `.twig-bud-group`)
Tactile, staggered seed nodes emerging from the end of a branch's sap path.
- **Shape:** Quadratic twig stem (`2px`, `rgba(132, 255, 174, 0.85)`) terminating in concentric SVG circles (`r=16` `.bud-halo`, `r=6` `.bud-core`).
- **States:** Hidden at `scale(0.25)` and `opacity: 0` at rest; reveals over `320ms cubic-bezier(0.22, 1, 0.36, 1)` with `45ms` per-bud stagger. Hover/focus (`.is-focused`) intensifies halo fill (`rgba(57, 255, 122, 0.42)`), widens stroke (`3px`), and snaps core fill from `#dcffe8` to `#ffffff`.

### Kinetic Glyph Ring (`#glyph-ring` + `#glyph-canvas`)
A suspended circular microscope lens floating `44px` above the focused bud, clamped `56px` inside viewport edges.
- **Shape & Surface:** `96px × 96px` circle (`50%` radius), `1.5px` emerald border (`rgba(98, 255, 152, 0.85)`), frosted dark-chlorophyll radial glass (`backdrop-filter: blur(8px)`), housing a `76px × 76px` live HTML5 Canvas (`160×160` backing buffer).
- **States:** Pops from `scale(0.55)` (`opacity: 0`) to `scale(1)` (`280ms cubic-bezier(0.22, 1, 0.36, 1)`) while running one of 12 real-time procedural STEM glyph animations (`pendulum`, `wave`, `optics`, `atom`, `helix`, `cell`, `geometry`, `parabola`, `neural`, `robotArm`, `rover`, `gears`). On launch, accelerates glyph speed to `2.2x` and plays `bud-bloom-launch` (`850ms`, scaling to `2.2` as it fades).

### Bloom Launch Portal (`#bloom-portal`)
Full-screen radial transition bridging a tapped bud into its destination simulation.
- **Behavior:** Anchored at the bud's viewport coordinates via `--portal-x` / `--portal-y`, expanding from `24px` (`scale(0.2)`) to `scale(165)` over `850ms cubic-bezier(0.32, 0, 0.18, 1)` through `#d7ffe4` → `#30ff76` → `#081c10` before navigating.

### Brand Corner Anchor (`#brand-logo`)
Non-interactive floating identity badge (`assets/spark.webp`), top-left safe-area inset (`16px`), `clamp(56px, 6.2vw, 90px)` wide, `pointer-events: none`.

### Student Progression & Cosmetic Overlay (`#students-layer`)
Playful grade-barometer anchored beside the bonsai.
- **Behavior:** Scales continuously from `0.72` (Class 1) to `1.12` (Class 12) during swipe/wheel/key scrubbing (`SwipeEngine`), snapping over `260ms` cubic ease-out, while `#students-overlay` (`720×1080` SVG) swaps 12 handcrafted cosmetic ensembles (including animated `1.4s` propeller beanie and `5.2s`/`4.4s` orbiting atoms).

## Do's and Don'ts

### Do:
- **Do** preserve **The Zero-Text Stage Rule** on the landing page: zero headings, zero labels, zero cards, zero navbars—communicate exclusively through bonsai maturity, student scaling/cosmetics, glowing buds, and kinetic glyphs.
- **Do** keep `#students-layer` and `#bonsai-layer` anchored to `bottom: 0` inside `#scene-frame` (`1376:768` aspect cover on wide screens; `100vw × 100dvh` below `105/100` aspect ratio) so SVG overlays never drift from their cutouts.
- **Do** cross-fade `#bonsai-a` and `#bonsai-b` continuously with pointer/wheel progress and settle with `260ms` cubic ease-out momentum snapping (`SwipeEngine`).
- **Do** keep interactive emerald glow invisible until branch/bud engagement, dimming the bonsai raster (`brightness(0.80) saturate(0.88)`) rather than adding dark backdrop scrims.
- **Do** restrict this design system to the landing page (`index.html`), leaving downstream simulation pages free to adopt varied themes.

### Don't:
- **Don't** add text tooltips, grade-number pills (`Class 1..12`), or onboarding banners onto the landing stage—the visual growth of the tree and students IS the grade indicator.
- **Don't** introduce rectangular buttons, boxed cards, or standard UI form controls onto the landing stage.
- **Don't** use `box-shadow` elevation on the students or bonsai cutouts; let `bottom: 0` grounding and `brightness(0.80)` dimming handle spatial separation.
- **Don't** break the `1.3s` `sap-flow`, `2.6s` `branch-breathe`, or `850ms` `portal-expand` transition choreography with generic instant cuts.
