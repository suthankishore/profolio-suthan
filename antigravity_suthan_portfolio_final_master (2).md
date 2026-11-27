# SUTHAN.DEV — FINAL MASTER DESIGN & BUILD BLUEPRINT
## Antigravity handoff · Design enhancement edition

> **IMPORTANT SCOPE RULE:** The original portfolio blueprint is included in full at the end of this document. Its project ideas, page structure, section order, copy, project names, feature descriptions, links, labels, and content are the source of truth.
>
> This edition enhances the **visual design, layout, alignment, spacing, typography, responsive behavior, component styling, visual hierarchy, interaction polish, and presentation quality**. Do not rewrite, remove, simplify, replace, or invent portfolio content. Do not substitute a different portfolio concept.
>
> Build the portfolio described in the original blueprint, but execute it with the professional design system and layout rules below.

---

# PART A — IMPLEMENTATION DIRECTIVE

## A1. Your task

Build the complete SUTHAN.DEV portfolio from the original blueprint included in this file.

The owner has already planned the portfolio content and functionality. Your job is to elevate its design and implementation quality:

- Keep the same identity and overall concept.
- Keep the same pages/views and navigation architecture.
- Keep the same sections and their order.
- Keep the same projects, project features, walkthrough ideas, experience, education, skills, achievements, certifications, and contact content.
- Keep the original copy and facts. Do not silently edit the content.
- Improve the visual system, layout composition, alignment, spacing, responsive design, component consistency, interactions, and polish.
- Make the finished website feel like a premium, professionally art-directed developer portfolio—not a generic AI developer template.

If a source fact or URL is not available in the supplied blueprint, do not invent it. Preserve the existing value or make the relevant field configurable. This is a design implementation task, not a content rewrite.

## A2. Design direction

The owner’s selected direction is:

**Nothing-inspired industrial minimalism + Apple-style product storytelling + Obsidian Black / Chrome Silver / Laser Crimson identity.**

Use the references as visual inspiration, not as a literal copy of their websites.

The result should combine:

- Nothing-inspired precision: dot-matrix details, industrial labels, technical typography, micro-details, restrained hardware-like framing.
- Apple-inspired presentation: excellent spacing, confident large typography, clean grids, cinematic image presentation, deliberate storytelling, polished transitions.
- Professional portfolio usability: visitors should understand the developer, inspect projects, navigate experience, and contact the owner without friction.

Avoid:
- Generic AI portfolio layouts.
- Purple/blue AI gradients.
- Excessive glassmorphism.
- Random floating cards.
- Overuse of neon.
- Unnecessary 3D objects.
- Over-animated backgrounds.
- Inconsistent card radii and spacing.
- Misaligned content, uneven columns, and cramped mobile layouts.

## A3. Priority order

When trade-offs are necessary, follow this priority:

1. Preserve the original content and functionality.
2. Clear information hierarchy and alignment.
3. Responsive layout and usability.
4. Real project presentation and readability.
5. Visual polish and animation.
6. Decorative effects.

Do not sacrifice readability or working functionality for a visual effect.

---

# PART B — PROFESSIONAL DESIGN SYSTEM

## B1. Core palette

Use the following palette consistently throughout every view.

| Token | Value | Purpose |
|---|---|---|
| Obsidian | `#08090B` | Main page background |
| Deep Obsidian | `#050608` | Hero and footer depth |
| Surface 1 | `#0D0F12` | Main card surface |
| Surface 2 | `#13161A` | Elevated panel |
| Surface 3 | `#1A1E23` | Hover / selected surface |
| Chrome Silver | `#C5C9CE` | Secondary text and metallic details |
| Bright Silver | `#E4E6E8` | Strong secondary emphasis |
| Ice White | `#F5F6F7` | Primary text |
| Muted Silver | `#898F98` | Supporting labels |
| Laser Crimson | `#D41514` | Active and high-priority accents |
| Border | `#272B31` | Hairline dividers |
| Border Bright | `#3A4048` | Hover / focus borders |

Define CSS variables and reuse them. Do not scatter arbitrary hex values throughout components.

### Accent discipline

Laser Crimson is a precision accent, not a background color for the entire site.

Use it for:
- Active navigation markers.
- Section index numbers.
- Small status indicators.
- Selected tabs and toggles.
- Important interactive highlights.
- Primary CTA emphasis.
- Small details in the project walkthroughs.

Do not make every heading, icon, border, badge, and button red.

## B2. Chrome / silver treatment

Create a subtle metallic character through:
- Silver typography.
- Fine gradient strokes on selected frames.
- Soft reflective highlights on selected visual surfaces.
- Low-contrast chrome borders.
- Small metallic separators.

Use gradients only as a restrained material treatment. Do not use large silver gradients behind content or make text difficult to read.

## B3. Typography system

Use a maximum of three font families:

- **Space Grotesk:** Large display headings and major section titles.
- **Inter:** Body text, descriptions, buttons, and navigation.
- **JetBrains Mono:** Technical labels, indices, status metadata, URLs, counters, and stack annotations.

Typography rules:
- Use tight tracking only for large display headings.
- Keep body copy comfortable and readable.
- Use consistent font weights.
- Avoid using monospace for long descriptions.
- Do not make all text uppercase.
- Use uppercase primarily for small technical labels.
- Maintain a clear distinction between page title, section title, card title, body copy, and metadata.

Suggested desktop scale:
- Hero headline: clamp approximately 3.8rem–7rem depending on viewport.
- Main page title: 3rem–4.5rem.
- Section title: 2rem–3rem.
- Project title: 1.35rem–2rem.
- Body: 1rem–1.125rem.
- Technical labels: 0.68rem–0.78rem.

Mobile typography must scale fluidly without awkward line breaks or clipping.

## B4. Spacing and grid system

Use a consistent spacing scale based on 4px / 8px increments.

Suggested page container:
- Maximum content width: 1240px–1320px.
- Desktop side padding: 48px–64px.
- Tablet side padding: 32px.
- Mobile side padding: 20px–24px.

Use a consistent vertical rhythm:
- Major section padding: 112px–144px desktop.
- Tablet section padding: 80px–100px.
- Mobile section padding: 64px–80px.
- Heading-to-description gap: 16px–24px.
- Section heading-to-content gap: 36px–52px.
- Card internal padding: 24px–32px.
- Small metadata gaps: 8px–12px.

Do not use arbitrary margins to fix alignment locally. Establish reusable layout primitives and spacing tokens.

## B5. Borders, radii, and surfaces

Use a restrained radius system:
- Small controls: 8px–10px.
- Standard cards: 14px–18px.
- Large showcase panels: 20px–24px.
- Pills: fully rounded only when appropriate.

Not every surface should be a card. Use open editorial sections, hairline rules, and whitespace to prevent a dashboard-like appearance.

Use shadows sparingly. Prefer subtle surface contrast and borders over large glowing shadows.

---

# PART C — GLOBAL LAYOUT AND ALIGNMENT RULES

## C1. Shared page container

Every major page view must align to the same central content grid. Navbar logo, hero content, section headings, project grids, timeline, and footer must share consistent left and right edges.

No section should randomly become wider or narrower without a clear layout reason.

## C2. Navbar

Preserve the original five-tab navigation and behavior.

Design enhancement:
- Use a clean 64px–72px sticky header.
- Obsidian background with restrained translucency and backdrop blur.
- Fine bottom border.
- Logo on the left, navigation centered, resume CTA on the right.
- Active state uses a small crimson line or dot, not a large filled pill.
- Desktop links have consistent spacing and baseline alignment.
- Mobile menu opens as a refined full-width panel or compact drawer with comfortable touch targets.
- Keep the header visually quiet so the content remains dominant.

## C3. Section heading component

Create one reusable section heading pattern:

- Small monospace index / eyebrow.
- Strong title.
- Optional one-line description.
- Optional right-side metadata or CTA.

Align headings to the same grid. Do not center some headings and left-align others without an intentional composition.

## C4. Buttons

Create reusable button variants:

1. Primary: light surface with dark text or crimson accent; use for the main action.
2. Secondary: transparent with subtle silver border.
3. Text link: no box, with arrow movement or underline.
4. Compact icon button: used for gallery controls and modal close.

Button rules:
- Same height within the same action row.
- Consistent horizontal padding.
- Clear hover, focus, pressed, and disabled states.
- No exaggerated scale/bounce animation.
- On mobile, stack or wrap without clipping.

## C5. Cards

Cards should feel like carefully designed product surfaces.

Shared rules:
- Consistent border and radius.
- Consistent internal spacing.
- Clear content hierarchy.
- Strong alignment between title, tags, metadata, and action.
- Hover treatment should be subtle: border brightening, image scale by a few percent, or slight surface shift.
- Do not make every card glow red.
- Use different card compositions only where the content requires it.

## C6. Responsive layout

Design all views for:
- 360px
- 390px
- 768px
- 1024px
- 1440px

Mobile requirements:
- No horizontal overflow.
- No tiny labels or cramped text.
- No hover-dependent interaction.
- Stack split layouts in a logical reading order.
- Keep touch targets comfortably sized.
- Case-study modal becomes a full-screen sheet or dedicated mobile layout.
- Timeline and ledger rows must reflow cleanly.
- Project images must preserve their aspect ratio.

---

# PART D — PAGE-BY-PAGE DESIGN ENHANCEMENTS

**The following instructions change presentation only. All original section content and behavior remain required.**

## D1. HOME VIEW

### Hero composition

Keep the original asymmetric 55% / 45% split.

Left side:
- Vertically center the status, headline, rotating role line, bio, action row, and stack strip.
- Give the headline enough width to wrap intentionally.
- Keep the name as the primary visual anchor.
- Ensure the rotating text does not shift the layout when its content changes. Reserve a stable text area or use a controlled animation container.
- Align action buttons on a common baseline.
- Keep social links secondary to the main CTA.

Right side:
- Treat the three-app showcase as a premium product demo device.
- Use a single cohesive browser/app frame, not three unrelated floating cards.
- Keep tab navigation, URL bar, progress indicator, and content area aligned.
- Use consistent inner padding and a stable preview height.
- Make manual tabs usable on touch and keyboard.
- Keep auto-cycle subtle and pause it when the user interacts or when reduced motion is enabled.
- Do not let the preview dominate the hero headline.

### Dot-matrix background

Preserve the original dot-matrix concept, but refine its execution:
- Use a low-contrast grid.
- Keep the dot size small and spacing consistent.
- Add subtle diagonal wave movement.
- Cursor proximity may add a faint crimson response on desktop.
- Avoid a strong red spotlight or a visually noisy particle field.
- Disable or simplify cursor tracking on touch devices.
- Pause animation when the page is hidden.
- Respect reduced-motion settings.
- Use a CSS fallback if canvas is unavailable.

### Education ledger

Preserve both original rows and all original fields.

Design it as an editorial two-row ledger:
- Three aligned columns: date, qualification/provider, right-aligned result/status.
- Use a shared grid so each row aligns precisely.
- Thin separators only.
- On mobile, stack date above qualification and status below.
- Do not use separate chunky cards.

### Technical skills

Preserve all original skill groups and labels.

Improve the four-column bento grid:
- Equal top alignment.
- Consistent card heights where possible.
- Small category index and label.
- Clear group title and concise technology list.
- Use subtle dividers or compact pills, not oversized tags.
- Use a restrained visual cue per category, not four different accent colors.
- At tablet, use two columns; at mobile, one column.

### Featured projects

Preserve the original top-four project selection and project order.

Improve the 2×2 grid:
- Use large image/screenshot areas.
- Keep card text aligned.
- Project number and category sit in a small metadata row.
- Project title is visually prominent.
- Description has a consistent readable width.
- Technology tags wrap neatly.
- Add a clear case-study affordance.
- Hover image zoom must be subtle.
- Make cards feel like editorial project features, not generic dashboard tiles.

The Explore All CTA should feel like a deliberate archive transition:
- Full-width fine-border panel or a clean centered CTA row.
- Large readable label.
- Small directional arrow.
- Crimson hover/focus indicator.

### Experience timeline

Preserve all original timeline entries and content.

Design:
- A single vertical rail with consistent left alignment.
- Nodes aligned exactly to each entry's index.
- Date and index form a compact metadata column.
- Role, organization, location, and description form the content column.
- Use consistent vertical spacing between entries.
- Avoid boxed timeline cards.
- Keep inline technology labels visually secondary.
- On mobile, reduce the left rail offset without letting text collide with the line.

### Contact section

Preserve all original contact fields, values, form fields, and labels.

Design:
- Two-column layout with contact details on the left and form on the right.
- Align both columns at the top.
- Use open contact rows with hairline separators.
- Make copy actions small and consistent.
- Form should be a refined dark panel with clear labels and ample input height.
- Focus state uses a thin crimson border or ring.
- Submit button aligned consistently with the form.
- Footer uses one clean horizontal row on desktop and a well-spaced stacked layout on mobile.

## D2. ABOUT VIEW

Preserve all original About content, profile information, education, skills, achievements, and certifications.

Design enhancement:
- Use a balanced editorial profile layout.
- Portrait and profile text must align at their top edges.
- Portrait should feel like a premium editorial photograph, not a generic avatar card.
- Keep image treatment monochrome or naturally toned; do not add heavy neon overlays.
- Color/B&W toggle should be a small elegant control.
- Profile headline should have a clear maximum width and deliberate line breaks.
- Engineering pillars should use equal-width columns with aligned labels and descriptions.
- Education ledger should match the Home ledger exactly.
- Skills telemetry should look like a technical readout: category label, skill pills, and one clear contextual detail area.
- Skill interaction should work on hover, click, and keyboard focus.
- Achievements and certificates should use a two-column editorial layout with aligned rows, dates, and organization metadata.
- Certificate links should be consistent text actions, not oversized buttons.
- On mobile, stack all content in the correct reading order.

## D3. PROJECTS VIEW

Preserve the original project archive, all six project cards, filters, active-build section, and all project walkthrough requirements.

Design enhancement:
- Give the Projects page a strong archive introduction.
- Filters should be compact text tabs with a fine crimson active underline.
- Align filter controls to the same content grid as the cards.
- Project cards should have consistent image ratio and metadata placement.
- Keep project titles and descriptions aligned even when titles wrap.
- Use a consistent tag system.
- Distinguish client work, final-year project, and active builds through restrained labels.
- Do not use a different color for every category.
- Active builds should have a clear section divider and two balanced cards.
- Use a status label such as `IN PROGRESS` without excessive glowing effects.

### Case-study modal

Preserve the original interactive case-study content and all specified walkthrough stages.

Improve the presentation:
- Desktop: large centered dialog with a stable split layout.
- Left side: demo stage with tabs/step navigation and a stable preview viewport.
- Right side: case-study content with problem, solution, features, stack, and links.
- Keep modal content scrollable without moving the page behind it.
- Add a clear close control.
- Escape key closes the modal.
- Clicking the backdrop closes only if safe and expected.
- Focus is trapped inside while open and restored when closed.
- Step navigation has a clear active state and progress indicator.
- Demo content must not overflow its stage.
- Buttons and steppers have consistent sizes.
- On mobile: use a full-screen dialog with demo and case-study content stacked; keep close access visible.
- Keep all original sample values and walkthrough copy unchanged.

## D4. EXPERIENCE AND CONTACT NAVIGATION

Preserve the original behavior where Experience and Contact navigation targets their respective Home sections.

Improve:
- Smooth scroll with correct sticky-header offset.
- Active navigation state updates appropriately.
- Scroll behavior respects reduced-motion settings.
- Contact links have clear hover/focus states.
- Footer and contact section align to the shared page container.

---

# PART E — MICRO-INTERACTIONS AND MOTION

Use motion to communicate state and quality, not to decorate empty space.

Recommended:
- 160–240ms control transitions.
- 250–450ms modal transitions.
- 400–700ms subtle section reveal.
- Gentle image zoom on project hover.
- Small arrow translation on link hover.
- Underline expansion for navigation.
- Soft progress movement for the hero showcase.

Avoid:
- Long entrance animations that delay content.
- Large parallax effects.
- Infinite spinning objects.
- Excessive scroll-triggered animation.
- Flashing red elements.
- Animating large text in a way that harms reading.

Always implement `prefers-reduced-motion`.

---

# PART F — COMPONENT AND CODE QUALITY

Use the existing project stack where possible. If the project is new, React + Vite + Tailwind is the preferred implementation.

Suggested component architecture:

```text
src/
  app/
    App.jsx
  components/
    Navbar.jsx
    MobileNavigation.jsx
    SectionHeading.jsx
    Button.jsx
    StatusPill.jsx
    ProjectCard.jsx
    ProjectFilter.jsx
    CaseStudyModal.jsx
    TimelineItem.jsx
    EducationLedger.jsx
    SkillGroup.jsx
    ContactRow.jsx
    ContactForm.jsx
    Toast.jsx
    Footer.jsx
  sections/
    HomeView.jsx
    AboutView.jsx
    ProjectsView.jsx
  data/
    profile.js
    education.js
    skills.js
    projects.js
    experience.js
    achievements.js
    certifications.js
  styles/
    tokens.css
    global.css
```

Implementation rules:
- Keep content in data files.
- Reuse common components.
- Avoid giant single-file components.
- Avoid duplicated styles.
- Use semantic HTML.
- Use accessible buttons and links.
- Use stable keys for mapped components.
- Avoid unnecessary dependencies.
- No dead buttons or placeholder links.
- No console errors.
- Do not change the original content while refactoring components.

---

# PART G — QUALITY ASSURANCE AND FINAL REVIEW

Before declaring the portfolio complete:

## Visual QA
- [ ] Every page shares the same design system.
- [ ] All major sections align to the same content grid.
- [ ] Typography hierarchy is consistent.
- [ ] Section spacing is balanced.
- [ ] Cards have consistent internal alignment.
- [ ] The chrome/silver treatment is subtle.
- [ ] Crimson is used selectively.
- [ ] Nothing-inspired details do not make the page noisy.
- [ ] Apple-inspired spacing and storytelling are present without copying layouts.
- [ ] Project visuals are prominent and readable.

## Content preservation QA
- [ ] All original sections remain.
- [ ] All original project names remain.
- [ ] All original project descriptions and features remain.
- [ ] All original walkthrough stages remain.
- [ ] All original experience and education entries remain.
- [ ] All original skills, achievements, and certifications remain.
- [ ] All original contact fields and navigation behaviors remain.
- [ ] No content has been silently rewritten, deleted, or replaced.

## Responsive QA
- [ ] 360px
- [ ] 390px
- [ ] 768px
- [ ] 1024px
- [ ] 1440px
- [ ] No horizontal overflow.
- [ ] No clipped text or controls.
- [ ] Mobile navigation works.
- [ ] Dialogs and walkthroughs work on touch.

## Functional QA
- [ ] All five navigation tabs work.
- [ ] Hero showcase tabs work.
- [ ] Project filters work.
- [ ] All project cards open the correct case study.
- [ ] Every walkthrough stage works.
- [ ] Copy actions work.
- [ ] Contact form validation works.
- [ ] Toast feedback works.
- [ ] Resume and social links use the supplied URLs.
- [ ] No broken images or links.
- [ ] Keyboard interactions work.
- [ ] Reduced-motion preference is respected.

## Delivery
- Run the production build.
- Fix all errors and warnings that affect the site.
- Test the site in a browser at desktop and mobile sizes.
- Provide a concise summary of implemented pages, interactions, and any assets/URLs that still need owner input.
- Do not stop at a design mockup. Deliver the complete functioning portfolio.

---

# PART H — ORIGINAL PORTFOLIO CONTENT AND FUNCTIONAL SPECIFICATION

**The complete original blueprint is reproduced below. Treat it as the source of truth for all portfolio content and functionality. Preserve it. The design instructions in Parts A–G enhance how this material is presented; they do not replace it.**

---

# MASTER BUILD SPECIFICATION — SUTHAN.DEV (COMPLETE DEVELOPER PORTFOLIO)

**INSTRUCTIONS FOR ANTIGRAVITY:**  
Build the complete, single-page application (SPA) portfolio website for **Suthan Kishore (`SUTHAN.DEV`)** using **HTML5, Tailwind CSS, and Vanilla JavaScript** (or React + Tailwind if requested, preserving 100% identical DOM structure, styling, animations, and data).  
**STRICT RULE:** Follow every single layout rule, navigation behavior, color token, typography choice, interactive modal walkthrough, background animation, image URL, and text detail below **without omitting, altering, or simplifying anything**.

---

## 1. GLOBAL DESIGN SYSTEM & VISUAL TOKENS

* **Theme Aesthetic:** High-Contrast Dark Obsidian & Laser Crimson Engineering Portfolio (Sleek, editorial, zero unnecessary clutter).
* **Color Palette:**
  * Primary Canvas Background: `#080808` (`obsidian`)
  * Card / Elevated Surface: `#0D0D0D` / `#0E0E0E` (`surface`) & `#131313` (`surfaceAlt`)
  * Hairline Borders & Dividers: `1px solid #1E1E1E` / `#222222` (`borderDark`)
  * Primary Text: `#FFFFFF` (`crispWhite`)
  * Secondary Text: `#CDCBCA` (`silver`)
  * Muted Metadata Text: `#8E8D8C` (`mutedSilver`)
  * Primary Brand Accent: `#D41514` (`crimson`) — used strictly for active indicators, pulsing status dots, index numbers (`01 //`), primary buttons, and active interactive walkthrough highlights.
* **Typography (Google Fonts):**
  * Display & Headings: `Space Grotesk` & `Inter` (Bold, tight tracking `-0.02em`)
  * Body Copy: `Inter` (`400`, `500`, `600`, `700`)
  * Technical Metadata, Labels, Badges, URLs & Code: `JetBrains Mono`
* **Animated Dot-Matrix & Crimson Ambient Background (MANDATORY):**
  * Render a full-viewport `<canvas id="hero-matrix-canvas">` fixed behind all content (`pointer-events-none z-0`) paired with a subtle CSS dot-matrix fallback (`radial-gradient(rgba(229, 229, 229, 0.11) 1px, transparent 1px)`, `background-size: 24px 24px`).
  * **Canvas Animation Logic (`requestAnimationFrame`):**
    * Draws a clean `24px × 24px` grid of subtle silver dots (`rgba(205, 203, 202, 0.12)`).
    * Continuously animates a gentle diagonal sine-wave opacity & micro-scale shimmer across the grid so the background feels alive and kinetic at 60fps.
    * **Interactive Cursor Proximity Field:** Tracks `mousemove` coordinates (`mouseX`, `mouseY`); dots within a `180px` radius of the cursor smoothly illuminate in Laser Crimson (`rgba(212, 21, 20, 0.55)`) with a soft radial crimson aura (`rgba(212, 21, 20, 0.08)`), fading smoothly back to silver as the cursor moves away.
* **Notifications:**
  * Always use a floating bottom-right dark toast banner (`#toast` with crimson dot) for clipboard copies, form submissions, and demo actions. **NEVER** use browser `alert()`.

---

## 2. TOP NAVBAR & EXACT 5-TAB NAVIGATION ARCHITECTURE

Render a sticky top glassmorphic header (`bg-[#080808]/90 backdrop-blur-md border-b border-[#222222] h-16 z-40`):
* **Left:** Pulsing `#D41514` dot + bold monospace logo `SUTHAN.DEV` (clicking switches to `HOME` view and scrolls to top).
* **Center Navigation Links (`JetBrains Mono`, uppercase, `xs`):**
  1. **`Home`** → Switches active view to **`HOME` View** and scrolls smoothly to the top.
  2. **`About`** → Switches active view to **`ABOUT` View** and scrolls smoothly to the top.
  3. **`Projects`** → Switches active view to **`PROJECTS` View** (the full 8-project archive) and scrolls smoothly to the top.
  4. **`Experience`** → Ensures **`HOME` View** is active, then smoothly scrolls directly to the **`04 // Experience`** section on the Home page.
  5. **`Contact`** → Ensures **`HOME` View** is active, then smoothly scrolls directly to the **`05 // Contact`** section on the Home page.
* **Right CTA:** `[ Resume ↗ ]` bordered monospace button (`border-[#222222] hover:border-white`).
* **Mobile Menu:** Include a responsive mobile drawer/bar so all 5 links (`Home`, `About`, `Projects`, `Experience`, `Contact`) work cleanly on mobile viewports.

---

## 3. VIEW 01: `HOME` PAGE ARCHITECTURE (DEFAULT LANDING VIEW)

**STRICT CONTENT RULE FOR HOME PAGE:**  
The `HOME` view contains **ONLY** these 6 sections in exact vertical order:  
`Hero Section` $\rightarrow$ `01 // Education & Specialized Training` $\rightarrow$ `02 // Technical Skills` $\rightarrow$ `03 // Featured Projects (Top 04 + Explore All 08 Button)` $\rightarrow$ `04 // Experience` $\rightarrow$ `05 // Contact & Footer`.  
*(Do **NOT** display the profile portrait photo, Achievements, or Certifications on the Home page—those belong exclusively in the `ABOUT` view.)*

### 3.1 HERO SECTION (55% Left / 45% Right Asymmetric Split + Animated Dot-Matrix Canvas)
* **Hero Background Layer:** Full-bleed interactive `<canvas id="hero-matrix-canvas">` running the animated dot-matrix wave + cursor-reactive crimson spotlight glow behind the hero content, with a subtle bottom gradient fade into `#080808`.
* **Left Column (`lg:col-span-7`):**
  * Status Pill: Pulsing `#D41514` dot + `AVAILABLE FOR FULL-STACK DEVELOPER ROLES` (`JetBrains Mono`, uppercase).
  * Main Headline: **`SUTHAN KISHORE.`** (`Space Grotesk` Bold, `4xl` to `7xl`, crimson period).
  * **Word-Morphing Sub-Headline:** `"Full-Stack Web Developer crafting "` + smoothly rotating vertical text morph every `2.8s` in `#D41514`:
    1. `Scalable Django Backends.`
    2. `Interactive React Apps.`
    3. `Commercial Web Platforms.`
  * Bio Paragraph (2 lines): *"Building end-to-end web applications from responsive React interfaces to robust Python backends—focused on real-world usability and clean architecture."*
  * Action Row:
    * Primary Button: **`Explore Projects ↓`** (solid white turning `#D41514` on hover — smoothly scrolls to `03 // Featured Projects` on Home or opens `Projects`).
    * Secondary Button: **`Download Resume ↗`** (outlined button).
    * Text Links: `GitHub ↗` / `LinkedIn ↗` with crimson hover underline.
  * Core Stack Strip (`border-t border-[#222222]`): `CORE STACK // Python • Django • Flask • React • JavaScript • SQL`
* **Right Column (`lg:col-span-5`):**
  * **Interactive 3-App Live UI Showcase Card:** Dark glass browser frame with manual tabs (`01 // POS APP`, `02 // STUDIO`, `03 // VERIFY`), live URL bar, `2px` crimson auto-cycle progress bar (`5s` interval), and interactive mini UI previews:
    * `01 // POS APP`: Active Table Order #04 (`Mutton Dum Biryani ₹240`, `Chicken Chettinad Gravy ₹180`, `Parotta Set ₹60` = `₹480`) + `Generate Bill ↗` button.
    * `02 // STUDIO`: 3-tile gallery (`01. WEDDING`, `02. CINEMA`, `03. EVENTS`) + `4K Candid + Drone Coverage` + `Book via WhatsApp ↗` button.
    * `03 // VERIFY`: SHA-256 hash lookup (`0x9f84c2...e71b40a9`) + `Verified Authentic (100%)` badge.

### 3.2 HOME SECTION `01 // EDUCATION & SPECIALIZED TRAINING` (1px Hairline Editorial Ledger)
* Header: `01 // ACADEMIC FOUNDATION & INDUSTRY UPSKILLING` + Title `Education & Specialized Training.`
* Layout: Clean box-less `divide-y divide-[#1E1E1E] border-b border-[#1E1E1E]` ledger with 2 rows:
  1. `2022 – 2026` | **Bachelor of Technology (B.Tech) in Information Technology** (`Ponjesly College of Engineering • Anna University, Tamil Nadu`) | Right-aligned crimson mono: `CGPA: 8.4 / 10`
  2. `2026 • ONGOING` (crimson) | **Python Full-Stack Web Development** (`Pumo Technovation • Chennai`) | Right-aligned silver mono: `INDUSTRY TRACK`

### 3.3 HOME SECTION `02 // TECHNICAL SKILLS` (4-Column Architectural Bento Grid)
* Header: `02 // CORE ENGINEERING STACK` + Title `Technical Skills.` (`PRODUCTION-TESTED TECHNOLOGIES`)
* Layout: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5` (4 structured bento cards, distinct from the horizontal telemetry matrix on the About page):
  1. **`01 // FRONTEND` (`UI & Web Interfaces`):** `React.js`, `JavaScript (ES6+)`, `HTML5`, `CSS3`, `Tailwind CSS`
  2. **`02 // BACKEND` (`Servers & REST APIs`):** `Python`, `Django`, `Flask`, `FastAPI`, `REST APIs`
  3. **`03 // DATA & OPS` (`Databases & Deploy`):** `SQL / MySQL`, `PostgreSQL`, `SQLite`, `Git & GitHub`, `Vercel & Render`
  4. **`04 // APPLIED AI` (`AI, OCR & Security`):** `RAG / Vector DB`, `OpenCV`, `EasyOCR`, `IPFS`, `Blockchain`

### 3.4 HOME SECTION `03 // FEATURED PROJECTS` (Top 04 Preview + CTA to Full Archive)
* Header: `03 // SELECTED PRODUCTION SYSTEMS` + Title `Featured Projects.`
* Render a symmetric 2x2 grid (`grid-cols-1 lg:grid-cols-2 gap-8`) displaying the **Top 04 Projects** (`01 Thatha Patti Kadai POS`, `02 V2 Cinematic Studio`, `03 Madhuram Honey Store`, `04 ABC Certificate Verification System`).
* Clicking any of these 4 cards opens the exact same **Interactive Case Study Modal** defined in Section 5.
* **Bottom Archive CTA Bar:** Below the 2x2 grid, render a full-width or centered prominent action bar with button:  
  **`[ Explore All 08 Projects & Active Builds → ]`** — clicking switches immediately to the dedicated **`PROJECTS` View** (`01`–`06` + `07 KalkiEdu` & `08 Fieldora`).

### 3.5 HOME SECTION `04 // EXPERIENCE` (Box-Less Vertical Timeline Rail with 3 Glowing Crimson Dots)
* Header: `04 // WORK & INTERNSHIP TIMELINE` + Title `Experience.` (`REAL-WORLD ENGINEERING & CLIENT DELIVERY`)
* **Layout Design (CRITICAL):** Do **NOT** use boxed cards or split tables. Render a sleek **box-less vertical timeline** (`relative pl-8 sm:pl-12 space-y-12`) with a continuous `1px` vertical line (`left-[11px] sm:left-[15px]`) and **3 glowing `#D41514` circular nodes** aligned to open editorial typography:
  1. **Node `01 // 2026` — `Full-Stack Web Development Intern` — OneYes InfoTech Solutions (`CHENNAI, TAMIL NADU` | `VERIFIED INTERNSHIP`):**
     * Engineered a **Location-Based Reminder Application** using GPS geofencing—automatically triggering alarms and alerts when a user approaches a saved target location (e.g., triggering a *"Buy Milk"* alert near a milk shop).
     * Participated in end-to-end **Frontend & Python Backend** development, building responsive UI screens and integrating **REST APIs** for real-time location tracking and task triggers.
     * Leveraged **AI-assisted development workflows** to translate real-world problem statements into clean, functional software solutions.
     * Inline tech: `Python • REST APIs • JavaScript • GPS / Geofencing • Frontend & Backend`
  2. **Node `02 // 2025 – 2026` — `AI / ML Intern` — Applied Machine Learning Track (`REMOTE / INDIA` | `VERIFIED INTERNSHIP`):**
     * Developed an end-to-end **Second-Hand Car Price Prediction** machine learning model—handling dataset cleaning, feature engineering, regression training, and price estimation.
     * Built automated **OCR & Computer Vision** pipelines using **OpenCV** and **EasyOCR** for document text extraction and verification.
     * Integrated trained Python ML models with web application endpoints for real-time prediction and inference.
     * Inline tech: `Python • Machine Learning • Scikit-Learn • OpenCV • EasyOCR`
  3. **Node `03 // 2025 – 2026` — `Freelance Full-Stack Web Developer` — Independent Commercial Delivery (`TAMIL NADU, INDIA` | `05+ LIVE CLIENT SYSTEMS`):**
     * Designed, built, and deployed **5+ commercial web applications** from scratch—including *Thatha Patti Kadai POS*, *V2 Cinematic Studio Portal*, *Madhuram Honey D2C*, *Sidx*, and *Soleva*.
     * Managed complete end-to-end client lifecycle: requirement gathering, relational SQL schema architecture, WhatsApp/API automation, and cloud deployment.
     * Inline tech: `React • Python • Django / Flask • SQL • Vercel & Render`

### 3.6 HOME SECTION `05 // CONTACT & MINIMAL FOOTER`
* Header: `05 // DIRECT INQUIRY & HIRING CONSOLE` + Title `Let’s Build Something Real.`
* **2-Column Split (`grid-cols-1 lg:grid-cols-12 gap-10`):**
  * **Left (`lg:col-span-5`):**
    * Short hiring availability note (`Open to Full-Time Full-Stack Python/React Roles, Internships & Commercial Web Projects`).
    * **One-Click Copy Action Rows** (triggers bottom-right `#toast` confirmation):
      * Email: `suthankishore.dev@gmail.com` (`[ Copy Email ]`)
      * Phone / WhatsApp: `+91 93849 78114` (`[ Copy Number ]`)
      * Location: `Nagercoil / Chennai, Tamil Nadu, India`
    * Direct links: `GitHub ↗` • `LinkedIn ↗` • `Download Resume ↗`
  * **Right (`lg:col-span-7`):**
    * Clean dark surface message console (`bg-[#0D0D0D] border border-[#222222] rounded-2xl p-6 sm:p-8`):
      * Inputs: `Your Name`, `Your Email`, `Inquiry Type` selector (`Full-Time Developer Role`, `Internship Opportunity`, `Freelance Web Project`), `Message` textarea.
      * Submit button: **`Send Message →`** (validates fields, shows `#toast` confirmation `"Message dispatched to Suthan Kishore!"` and resets form).
* **Minimal Footer (`border-t border-[#1E1E1E]`):**
  * Single sleek row: `© 2026 SUTHAN KISHORE` | `ENGINEERED IN TAMIL NADU` | Pulsing crimson dot + `ALL SYSTEMS OPERATIONAL`.

---

## 4. VIEW 02: `ABOUT` PAGE ARCHITECTURE (DEDICATED DEEP-DIVE DOSSIER)

When the user clicks **`About`** in the top navbar, render a dedicated full-page dossier (`view-about`) with **clean editorial styling (NO Nothing-brand dot-matrix hardware portrait frame or heavy boxes)**:

1. **Part `'01 // ENGINEERING PROFILE — About Me.`:**
   * Top right badge: Pulsing crimson dot + `OPEN FOR FULL-STACK PYTHON & REACT ROLES`.
   * **Left (`lg:col-span-4`):** Clean rounded portrait card (`aspect-[4/5] rounded-2xl border border-[#1E1E1E] overflow-hidden`) with portrait image (`https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85` with fallback), bottom gradient caption (`Suthan Kishore • Tamil Nadu, India`), and interactive **`COLOR` / `B&W`** toggle button.
   * **Right (`lg:col-span-8`):**
     * Bold headline: *"Full-Stack Web Developer engineering reliable, production-ready software from database to interface."*
     * Bio narrative highlighting **Python (Django, Flask, FastAPI)**, **React**, **JavaScript**, and 5+ real commercial systems delivered.
     * **3 Open Hairline Engineering Pillars** (`divide-y sm:divide-y-0 sm:divide-x divide-[#1E1E1E] border-t border-b border-[#1E1E1E]`):
       * `01 / FULL-STACK`: React + Python APIs
       * `02 / UI & UX`: Fast Operational UIs
       * `03 / AI & WEB3`: Applied Automation
2. **Part `'02 // ACADEMIC & TRAINING — Education & Specialized Training.`:**
   * Same clean `1px` hairline editorial ledger (`B.Tech IT — Ponjesly College of Engineering, Anna University, CGPA: 8.4/10` + `Python Full-Stack Web Development — Pumo Technovation, Chennai, INDUSTRY TRACK`).
3. **Part `'03 // INTERACTIVE TELEMETRY MATRIX — Technical Skills.`:**
   * Distinct from the Home Page bento grid! Renders a **Live Telemetry Readout Bar** (`TELEMETRY: Hover or tap any skill pill to see where it was used`) + horizontal categorized rows (`01 // FRONTEND`, `02 // BACKEND & APIS`, `03 // DATABASE & AI`). Hovering or clicking any skill pill highlights it in `#D41514` and dynamically displays which real project(s) used that skill.
4. **Part `'04 // COMPETITIVE HACKATHONS, IDEAS & CREDENTIALS — Achievements & Certifications.` (Shown ONLY in the `About` view):**
   * **Left Column (`01 // COMPETITIVE HACKATHONS & IDEAS`):**
     * `01` — `🏆 2nd PLACE • SIH 2025` — **Smart India Hackathon (SIH 2025)** (`PONJESLY COLLEGE OF ENGINEERING • SEP 2025 • TEAM: CODE OPPS`) — Blockchain-based Agricultural Supply Chain Transparency System.
     * `02` — `⚡ VENTURE PROTOTYPE • NIRAL THIRUVIZHA 3.0` — **LandLit AI (Wadhwani Foundation & Naan Mudhalvan)** (`Ignite Bootcamp • March 2026`) — AI-powered land litigation intelligence platform calculating risk scores using village name and survey number.
     * `03` — `🔒 CYBERSECURITY • TCS HQ10` — **TCS HackQuest Season 10** (`Tata Consultancy Services • Dec 2025`) — Ethical hacking challenges & SHA1-verified security audit report.
     * `04` — `🎯 POLICE DEPT CTF` — **Yukthi CTF 2.0 (Online Prelims)** (`TN Police CBCID & Selfmade Ninja Academy • Dec 2025`) — Cybersecurity, digital forensics & web exploitation.
   * **Right Column (`02 // CERTIFICATIONS` with `border-l border-[#1E1E1E]`):**
     * `IBM SKILLSBUILD` — **Generative AI in Action** (`PLAN-9E14CB5C4540 • OCT 2025`) + `[ Verify Certificate ↗ ]` button.
     * `NAAN MUDHALVAN • GUVI` — **OpenCV (Computer Vision)** (`NME2425EAU29242532251 • OCT 2025`) + `[ Verify Certificate ↗ ]` button.
     * `NAAN MUDHALVAN • UIPATH` — **Robotic Process Automation** (`NMO2425EAU27322532251 • OCT 2025`) + `[ Verify Certificate ↗ ]` button.

---

## 5. VIEW 03: `PROJECTS` PAGE ARCHITECTURE (100% LOCKED 8-PROJECT ARCHIVE)

When the user clicks **`Projects`** in the navbar (or **`Explore All 08 Projects & Active Builds →`** on Home), display the complete `04 // SELECTED WORK — Featured Projects.` archive:

### 5.1 2-Tab Filter & 6-Card Grid
* **Filter Tabs:** `ALL (06)` and `CLIENT PROJECTS (05)` with `2px` `#D41514` bottom underline.
* **6 Interactive Project Cards (`grid-cols-1 lg:grid-cols-2 gap-8`):**
  1. **`01 // Thatha Patti Kadai — Restaurant POS & Billing`** (`CLIENT WORK`, `thathapattikadai.vercel.app`, `React`, `Python`, `SQLite`, `Vercel`)
  2. **`02 // V2 Cinematic Studio — Booking, Token Portal & Accounts Suite`** (`CLIENT WORK`, `v2cinematicstudio.in/portal`, `React`, `Python`, `Flask`, `MySQL`, `WhatsApp API`)
  3. **`03 // Madhuram Honey Store — D2C Storefront & WhatsApp Order Flow`** (`CLIENT WORK`, `madhuramhoney.in`, `HTML5`, `CSS3`, `JavaScript`, `WhatsApp API`)
  4. **`04 // ABC Certificate Verification System`** (`FINAL YEAR PROJECT`, `abc-verify.onrender.com`, `Python`, `Flask`, `EasyOCR`, `OpenCV`, `IPFS`)
  5. **`05 // Sidx — Video Editor & Visual Storyteller Portfolio`** (`CLIENT WORK`, `sidxedithouse.vercel.app`, `HTML5`, `CSS3`, `JavaScript`, `Responsive UI`)
  6. **`06 // Soleva — Brand Footwear E-Commerce Platform`** (`CLIENT WORK`, `soleva-listen.netlify.app`, `React`, `JavaScript`, `CSS3`, `State Persistence`)

### 5.2 Click-to-Open Interactive Case Study Modal (For All 6 Projects)
Clicking any card (on `Home` or `Projects`) opens a centered split-screen modal (`lg:col-span-7` Interactive Auto-Playing & Manual Demo Stage + `lg:col-span-5` Case Study Breakdown with `THE PROBLEM`, `THE SOLUTION`, `KEY FEATURES`, `TECH STACK`, `[ Live Demo ↗ ]`, `[ Source Code ↗ ]`):
* **01 POS Walkthrough (5 Steps):** `01 POS Billing` (6 Pexels food cards with live cart `+ / -` steppers) $\rightarrow$ `02 UPI Checkout` (`CASH` vs `UPI` toggle) $\rightarrow$ `03 Receipt` (animated thermal receipt for *Thatha Patti Kadai*) $\rightarrow$ `04 Dashboard` (sales metrics & top products) $\rightarrow$ `05 History` (SQLite audit table).
* **02 Studio Auto-Film (6 Stages):** `01 Book` (shoot inquiry) $\rightarrow$ `02 Token+WA` (`V2-KP26-8841X` + WhatsApp dispatch) $\rightarrow$ `03 Accounts` (`Total ₹65,000 / Advance ₹25,000 / Balance ₹40,000` with interactive `+ Record ₹15,000 Payment` button) $\rightarrow$ `04 Upload` (6 proofs synced) $\rightarrow$ `05 Select` (6 clickable wedding photos toggling `♥ PICKED`) $\rightarrow$ `06 Album` (auto-flipping 3D two-page bound album book with `‹ PREV PAGE` / `NEXT PAGE ›`).
* **03 Honey Walkthrough (4 Steps):** `01 Storefront` (750ml jar + 5-step harvest strip) $\rightarrow$ `02 750ml & Qty` (live `₹650 × qty` stepper) $\rightarrow$ `03 Order Form` (Tamil Nadu delivery form) $\rightarrow$ `04 WhatsApp Order` (formatted WhatsApp order payload).
* **04 ABC Verification Walkthrough (4 Steps):** `01 Scan QR` (camera viewfinder zoom into QR code with laser sweep) $\rightarrow$ `02 Blockchain Page` (`VERIFIED ✓`, IPFS CID, SHA-256 + `📄 Upload PDF & Run AI →`) $\rightarrow$ `03 PDF & OCR` (EasyOCR side-by-side comparison) $\rightarrow$ `04 Tamper Heatmap` (interactive toggle between `FAKE NAME PDF` and `ORIGINAL PDF` showing Green untouched rows vs Red tampered candidate name alert).
* **05 Sidx Walkthrough (4 Steps):** `01 Hero & Stats` (`350+ PROJECTS`, `25+ CLIENTS`, `4+ YEARS EXP`) $\rightarrow$ `02 Global Clocks` (`🇺🇸 USA ET` & `🇦🇪 UAE GST` live timezone cards + `Pr / Ae / Dv / Ps` toolkit) $\rightarrow$ `03 Showreel` (`ALL / YOUTUBE / REELS / WEDDING` filterable video lightbox) $\rightarrow$ `04 Get Quote` (WhatsApp/Instagram inquiry card).
* **06 Soleva Walkthrough (5 Steps):** `01 Shop & Filter` (`ALL / SPORTS / FORMAL / CASUAL` filter + wishlist heart `♥` toggle) $\rightarrow$ `02 Size & PDP` (interactive UK `7–11` size selector) $\rightarrow$ `03 Login & Wishlist` (`Hello, Suthan K` authenticated member dashboard) $\rightarrow$ `04 Bag & Checkout` (interactive `SOLEVA10` `-10%` promo code toggle + order summary) $\rightarrow$ `05 Order Tracker` (`#SOLEVA-2026-8793` 4-stage shipment tracker).

### 5.3 Dedicated Sub-Section Below Grid: `// IN PROGRESS (ACTIVE BUILDS)`
Render a 2-column grid (`grid-cols-1 lg:grid-cols-2 gap-6`) below a `border-t border-[#222222]` divider:
1. **`07 // ACTIVE BUILD` — `KalkiEdu — Tuition Centre ERP & AI Platform` (`IN PROGRESS`):**
   * `✓ BUILT SO FAR:` Public Website & **RAG Chatbot** (chunking + Vector DB + FastAPI `/chat` + Gemini AI).
   * `⚡ BUILDING NOW:` Role-based ERP (**Admin, Teachers, Students, Parents**) for Attendance, Fees, Tests & Marks, Timetable & Reports.
   * `→ PLANNED NEXT:` **Chat & Voice AI Admin Agent** with DB/Fee/Report tools, automated fee & attendance alerts, and cloud deployment.
   * Tags: `React + Vite`, `FastAPI`, `PostgreSQL`, `RAG / Vector DB`, `AI Agent` | `ROLE-BASED RBAC`
2. **`08 // ACTIVE BUILD` — `Fieldora — Field Service Management Platform` (`IN PROGRESS`):**
   * `✓ BUILT SO FAR:` 3-Portal Workflow (**Customer, Admin & Technician**) — instant service booking with Request ID (`FS-1025`), admin technician dispatch, job status updates & 7-stage timeline tracking.
   * `⚡ BUILDING NOW:` Skill & service-area technician matching, workload & availability management, **Chart.js** operations analytics, customer service history & automated **EmailJS** alerts.
   * `→ PLANNED NEXT:` **Live GPS Technician Map Tracking**, customer real-time map view, route directions, ETA calculation, distance-based dispatch & exportable service reports.
   * Tags: `React 18 + Vite`, `Context API`, `REST API`, `Chart.js`, `Maps & GPS` | `3-PORTAL LIFECYCLE`

---

# END OF MASTER SPECIFICATION
