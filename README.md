# Loading Studio — 1,040 Pure-CSS Loading Screens & Agentic Loaders

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-6366f1?style=for-the-badge)](https://eabhisoft.github.io/Loading/)
[![Loaders](https://img.shields.io/badge/Unique%20CSS%20Loaders-1%2C040-10b981?style=for-the-badge)](#architecture)
[![Agentic Ready](https://img.shields.io/badge/Agentic%20Ready-llms.txt%20%2B%20catalog.json-06b6d4?style=for-the-badge)](#agentic-plug-and-play)
[![Zero Dependencies](https://img.shields.io/badge/Build%20Step-Zero%20(Pure%20HTML%2FCSS%2FJS)-a855f7?style=for-the-badge)](#project-structure)

An interactive **1,040-item Pure-CSS Loading Screens & Agentic Loaders Studio** built with zero build step: **104 handcrafted pure-CSS archetypes × 10 Design System Aesthetic Skins** mapped across **10 real-world use cases** (featuring a dedicated **AI & Agentic** domain), complete with an interactive **Drag & Drop Studio Canvas**, **Multi-Format Export** (HTML+CSS, React/JSX, Shadow DOM Web Component, Agentic JSON/Prompt), and machine-readable **`llms.txt` + `catalog.json`** discovery.

> **Live Studio:** [https://eabhisoft.github.io/Loading/](https://eabhisoft.github.io/Loading/)  
> **AI Agent Discovery:** [llms.txt](https://eabhisoft.github.io/Loading/llms.txt) &bull; [catalog.json](https://eabhisoft.github.io/Loading/catalog.json)  
> **Legacy Heritage Demo:** [Original `Cup/` Loading Animation](https://eabhisoft.github.io/Loading/Cup/cup.html) (preserved and featured as `#0001`)

---

## Highlights

- **1,040 Uniquely Named, Domain-Ready Loaders** (`ld-0001` – `ld-1040`):
  - **104 Handcrafted Pure-CSS Archetypes** (`.ld-001` – `.ld-104`) across 10 curated motion categories.
  - **10 Distinct Design System Skins** (`skins.css`): Material 3 Tonal, Frosted Glass, Soft Neumorph, Neo-Brutalist, Cyber Neon, Swiss Minimal, 3D Claymorph, Retro Terminal, Aurora Mesh, and Editorial Serif.
  - **10 Real-World Use Cases**: **AI & Agentic** (*"Streaming tokens..."*, *"Orchestrating 4 subagents..."*, *"Calling MCP tool..."*, *"Verifying RAG citations..."*, *"Synthesizing diff..."*), SaaS & Cloud, Fintech & Banking, Developer & IDE, E-Commerce, Media & Audio, Analytics & Data, Gaming & 3D, Mobile & OS, and Editorial & Brand.
- **60fps Performance Architecture**:
  - Smooth **48-card pagination** + **Load +48 More** + live result counters (*"Showing 1–48 of 1,040 loaders"*).
  - Automatic `IntersectionObserver` offscreen animation pausing (`data-offscreen="true"`), CSS `content-visibility: auto`, and `@media (prefers-reduced-motion: reduce)` compliance.
- **Interactive Drag & Drop Studio Canvas**:
  - Drag any gallery card onto the floating **Canvas Drop Dock** or click **+ Canvas**.
  - Preview and reorder loaders inside **4 live target App Frames**: *AI Agent Thinking Stream*, *Cloud Dashboard Card*, *Checkout Modal*, and *Full-Screen Splash*.
  - Live **Property Inspector** for custom captions, size scale (`0.6x–1.8x`), local speed (`0.5x–2.5x`), skin override, and custom accent hex color.
- **Multi-Format & Agentic Export Modal** (on every card AND composed Canvas):
  1. **HTML + CSS** — Zero-dependency drop-in snippet.
  2. **React / JSX** — Clean functional component with props (`label`, `speed`, `accent`, `scale`).
  3. **Web Component** — Self-contained Shadow DOM Custom Element (`<eabhi-loader-0001>` / `<eabhi-loader-stage>`).
  4. **Agentic JSON + 1-Click AI Prompt** — Structured metadata + copyable prompt for Antigravity, Claude Code, Cursor, or any AI agent.
- **Dark Mode (default) & Light Mode Toggle**: Seamless parity across gallery, all 10 skins, Drag & Drop Canvas, Full-Screen Overlay, and Export Modal.

---

## Architecture

| Dimension | Count | Details |
|-----------|-------|---------|
| **Archetypes** | 104 | `Liquid & Organic` (11), `Geometric & Origami` (11), `Orbital & Cosmic` (10), `Minimal & Material` (11), `Kinetic & Physics` (10), `Audio & Signal` (10), `Cyber & Matrix` (10), `Progress & Skeleton` (10), `Typography & Brand` (10), `Playful & Creative` (11) |
| **Design Skins** | 10 | `.skin-material3`, `.skin-glass`, `.skin-neumorph`, `.skin-brutalist`, `.skin-cyber`, `.skin-minimal`, `.skin-clay`, `.skin-terminal`, `.skin-aurora`, `.skin-editorial` (104 items each) |
| **Use Cases** | 10 | `AI & Agentic`, `SaaS & Cloud`, `Fintech & Banking`, `Developer & IDE`, `E-Commerce`, `Media & Audio`, `Analytics & Data`, `Gaming & 3D`, `Mobile & OS`, `Editorial & Brand` (104 items each) |
| **Total Catalog** | **1,040** | `ld-0001` – `ld-1040` with 100% unique IDs, names, live skin stages, and domain captions |

---

## Agentic Plug-and-Play

AI coding agents can fetch and integrate loaders directly without scraping HTML:

- **Discovery Doc:** `https://eabhisoft.github.io/Loading/llms.txt`
- **Catalog Index (~364 KB):** `https://eabhisoft.github.io/Loading/catalog.json`
- **Stylesheets:** `https://eabhisoft.github.io/Loading/loaders.css` & `https://eabhisoft.github.io/Loading/skins.css`

Example prompt to paste into Antigravity, Claude Code, or Cursor:

```text
Drop loader #0001 ("Material Tonal Classic Coffee Cup Fill" — AI & Agentic)
from https://eabhisoft.github.io/Loading/catalog.json into my app.
Use https://eabhisoft.github.io/Loading/llms.txt for stylesheet links and skin markup.
```

---

## Project Structure

```text
.
├── index.html         # Loading Studio SPA entrypoint (Gallery, Drag & Drop Canvas, Agentic API)
├── styles.css         # Material 3 + Glassmorphism studio layout, Canvas, Modal, Dark/Light themes
├── loaders.css        # All 104 handcrafted pure-CSS loader archetypes (.ld-001 .. .ld-104)
├── skins.css          # 10 Design System Aesthetic Skins (.skin-material3 .. .skin-editorial)
├── loaders-data.js    # 104 base archetype metadata & exact standalone CSS snippets
├── catalog-engine.js  # Deterministic 1,040-loader generator (104 archetypes × 10 skins × 10 domains)
├── app.js             # Vanilla ES6 studio controller (pagination, IntersectionObserver, DnD, exports)
├── catalog.json       # Compact machine-readable JSON index of all 1,040 loaders
├── llms.txt           # AI agent discovery & plug-and-play integration spec
├── Cup/               # Original legacy Cup loading animation preserved intact
├── LICENSE
└── README.md
```

---

## Local Preview

Zero install or build step required. Serve locally:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000/](http://localhost:8000/).

---

## License & Copyright

[![License: eAbhiSoft EASL-1.0](https://img.shields.io/badge/License-eAbhiSoft_EASL--1.0-6366f1?style=flat-square)](https://eabhisoft.github.io/eAbhiSoft/license.html)

**Copyright © 2018–2026 [eAbhiSoft](https://eabhisoft.github.io/eAbhiSoft/) — Founded by [Abhinav Jha (`aBITnav`)](https://github.com/aBITnav)**

This project is an official artifact under the **eAbhiSoft** umbrella, licensed under the **[eAbhiSoft Public License v1.0 (`EASL-1.0`)](LICENSE)** (`LicenseRef-EASL-1.0`) — see [COPYRIGHT.md](COPYRIGHT.md), [NOTICE](NOTICE), and the [Interactive License Portal](https://eabhisoft.github.io/eAbhiSoft/license.html).
