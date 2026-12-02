# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** K-12 students across Classes 1 through 12 exploring STEM concepts independently as a self-guided visual playground.

## Product Purpose

Sparkology Lab (presented under the Spark Educational ERP brand) provides a direct, exploration-first entry point into a 12-grade interactive STEM simulation curriculum. Rather than presenting a catalog or syllabus form, the landing page lets students scrub seamlessly across Classes 1–12, discover how STEM domains branch and mature by grade level, preview animated physics/math/biology/robotics concepts directly on the tree, and launch straight into interactive simulations (`sims/class-01/*.html` through `sims/class-12/*.html`).

## Positioning

Instead of organizing K-12 STEM as grade-level menus, cards, or text lists, Sparkology Lab turns curriculum progression itself into a living spatial organism: a single sunlit laboratory where both the learners and a bonsai tree evolve together from a Class 1 sapling into a 7-branch Class 12 canopy of hands-on simulations.

## Operating Context

- Students interact via touch swipe, mouse drag, scroll wheel, or keyboard arrow keys (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`) across desktop and mobile viewports, including safe-area-inset mobile screens.
- Deep-linking to a specific grade is supported via URL hash (`#c=1` through `#c=12`).
- Clicking or tapping a curriculum bud triggers a full-viewport launch transition into the corresponding simulation page (`sims/class-{01..12}/{sim}.html`).

## Capabilities and Constraints

- **Architecture:** Zero-dependency static web application (`index.html`, `styles/main.css`, and six modular vanilla JavaScript files under `scripts/` attaching to `window.Spark`).
- **Curriculum Progression (`scripts/curriculum-map.js`):**
  - **Classes 1–2 (Sapling):** 2 branches (`stem-foundations`, `logic-making`) with 4 simulation buds (`pendulum`, `matter`, `patterns`, `motion`).
  - **Classes 3–4 (Young Tree):** 3 branches (`mechanics`, `math`, `robotics`) with 6 simulation buds (`pendulum`, `gears`, `geometry`, `matter`, `rover`, `kinematics`).
  - **Classes 5–6 (Mature Canopy):** 6 branches (`mechanics`, `math`, `matter`, `ai`, `biology`, `robotics`) with 15 simulation buds adding `waves`, `functions`, `atomic`, `molecular`, `neural-net`, `gradient`, `vision`, `cells`, `genetics`, and `actuators`.
  - **Classes 7–12 (Full Canopy):** 7 branches (adds `electronics` with `circuits` and `sensors`, totaling 17 simulation buds per grade).
- **Kinetic Concept Previews (`scripts/kinetic-glyphs.js`):** 12 procedural HTML5 Canvas animations (`pendulum`, `wave`, `optics`, `atom`, `helix`, `cell`, `geometry`, `parabola`, `neural`, `robotArm`, `rover`, `gears`) mapped to simulation buds.
- **Theme Boundary (Confirmed):** The landing-page aesthetic and zero-chrome spatial stage apply strictly to the landing page (`index.html`). Downstream simulation pages and other product surfaces will use varied themes tailored to their respective experiences.

## Brand Commitments

- **Brand Asset:** `assets/spark.webp` (`alt="Spark Educational ERP"`), pinned as the single persistent brand anchor in the top-left corner.
- **Client Benchmark:** The current landing page implementation is client-approved at 10/10; future landing-page maintenance must preserve its zero-chrome diegetic interaction model, 12-grade visual progression, and playful student evolution.

## Evidence on Hand

- Implemented landing page and assets in workspace:
  - `index.html`, `styles/main.css`
  - `scripts/main.js`, `scripts/curriculum-map.js`, `scripts/swipe-engine.js`, `scripts/bonsai-highlighter.js`, `scripts/kinetic-glyphs.js`, `scripts/student-cosmetics.js`
  - `assets/lab-bg.webp`, `assets/students.webp`, `assets/spark.webp`, `assets/bonsai/class-01.webp` through `assets/bonsai/class-12.webp`
- **Confirmed Absence:** The simulation destination pages referenced in `scripts/curriculum-map.js` (`sims/class-01/*.html` through `sims/class-12/*.html`) are not yet present in this repository and must not be assumed implemented or linked as live working pages without building them first.

## Product Principles

1. **Explore before reading:** Students discover grade progression and STEM topics through direct manipulation, visual growth, and kinetic motion rather than text navigation.
2. **Continuous 12-grade growth:** Every grade from Class 1 to Class 12 is represented as an unbroken continuum where curriculum breadth and learner maturity scale together.
3. **Playful rigor:** Whimsical grade-by-grade student transformations disarm intimidation while bioluminescent STEM glyphs anchor each bud in authentic scientific and engineering phenomena.
4. **Landing-page autonomy:** The flagship landing experience owns its dedicated spatial stage without forcing a single uniform visual theme onto downstream simulations.

## Accessibility & Inclusion

- **Input Parity:** Grade scrubbing responds across pointer drag/swipe, wheel scroll, and keyboard arrow keys (`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`).
- **Known Gap / Undecided Constraint:** No explicit WCAG conformance target was set; currently, `<title>` is empty, branch/bud SVG targets have no keyboard focus order or ARIA labels, and `prefers-reduced-motion` is unhandled. Any future accessibility pass on the landing page must preserve its zero-visible-chrome visual surface while adding non-visual screen-reader and keyboard semantics if requested.
