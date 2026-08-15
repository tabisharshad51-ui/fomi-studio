# Fomi AI Creative Workspace — Executive Submission Rationale

## 📌 Project Overview
- **Project Name:** Fomi AI Studio OS
- **Live Interactive Deployment:** [https://abubakarshahid16.github.io/fomi-studio/](https://abubakarshahid16.github.io/fomi-studio/)
- **Repository:** [https://github.com/abubakarshahid16/fomi-studio](https://github.com/abubakarshahid16.github.io/fomi-studio)

---

## 🎨 Design Philosophy & UX Vision (Max 300 Words Rationale)

Fomi is designed as the operating system for professional AI visual creation. Most AI interfaces treat creativity as a transactional sequence: *Prompt → Generate → Download → Done*. Fomi reimagines this paradigm by placing continuous iteration, progressive discovery, and spatial flow at the core of the workspace.

To eliminate prompt engineering fatigue, Fomi shifts cognitive load from verbose textual descriptions to visual anchors—camera optics, volumetric lighting presets, aesthetic weight chips, and reference dropzones. The interface enforces progressive disclosure: essential creation tools remain non-intrusive at the bottom viewport, while deep node graph pipelines and side-by-side split comparison engines are reachable within a single keystroke (`V`, `1-4`, `Opt+N`).

Spatially, Fomi uses an Obsidian Dark background (`#08090C`) paired with Quantum Emerald (`#00F5A0`) and Electric Cyan accents. Generated imagery remains the visual focal point with zero background noise. The signed-in 5-second Hero experience immediately inspires creation through active project stacks and 1-click style adoption, communicating the core feeling: **"I can create anything."**

---

## 📐 Key Evaluation Criteria Breakdown

### 1. Spatial Layout & Visual Hierarchy
- **8px Grid Rhythm**: Rigid vertical and horizontal rhythm ensures consistent component spacing.
- **Glassmorphism Panels**: Blur backdrops (`backdrop-blur-xl`) separate workspace layers without obscuring context.
- **Obsidian Dark Palette**: Designed to minimize eye strain during long creation sessions while rendering vibrant AI outputs accurately.

### 2. Ergonomics & Workflow Velocity
- **Smart Floating Command Bar**: Positioned at the bottom center, keeping primary creation controls within natural thumb/mouse focus.
- **Instant Style Matrix**: Switch camera lenses (e.g. *85mm f/1.2*, *24mm Anamorphic*) and volumetric lighting setups (*Neon Cyber Rim*, *Golden Hour Sunbeams*) in 1 click.
- **Non-Destructive Branching**: Asset history drawer tracks seed iterations and supports 1-click comparison (`Variation A` vs `Variation B`).

### 3. Technical Architecture & Performance
- **Dynamic Asset Resolution**: Custom `getAssetUrl` helper resolves image URLs dynamically against Vite's `BASE_URL`, eliminating 404 image errors on subpath deployments (GitHub Pages).
- **Vite 5.4 + Tailwind CSS v4**: Instant HMR development experience and zero-unused-CSS bundle generation.
- **Automated Test Coverage**: Vitest suite guarantees element presence, state updates, and navigation logic.
