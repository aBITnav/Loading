# Loading Studio — 104 Pure-CSS Loading Screens & Loaders

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-6366f1?style=for-the-badge)](https://abitnav.github.io/Loading/)
[![Loaders](https://img.shields.io/badge/Unique%20CSS%20Loaders-104-10b981?style=for-the-badge)](#categories)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0%20(Pure%20HTML%2FCSS%2FJS)-06b6d4?style=for-the-badge)](#project-structure)

An interactive **104-item Pure-CSS Loading Screens & Loaders UI Inventory** built with zero build step, Material Design 3 + Glassmorphism studio controls, live full-screen loading previews, real-time accent & speed customization, and 1-click standalone HTML/CSS copy.

> **Live Gallery:** [https://abitnav.github.io/Loading/](https://abitnav.github.io/Loading/)  
> **Legacy Heritage Demo:** [Original `Cup/` Loading Animation](https://abitnav.github.io/Loading/Cup/cup.html) (preserved and re-imagined as `#001 Classic Coffee Cup Fill`)

---

## Highlights

- **104 Genuinely Unique Pure-CSS Loaders** (`.ld-001` – `.ld-104`), each with its own dedicated CSS geometry, markup, and `@keyframes` choreography.
- **10 Curated Categories** with live counts and instant filtering.
- **Sticky Glassmorphic Studio Bar**:
  - **Dark Mode (default) & Light Mode toggle** persisted in `localStorage`.
  - **Instant Search** by name, tag, category, or `#ID` (press `/` to focus).
  - **6 Accent Palettes**: Indigo, Cyan, Emerald, Rose, Amber, and Violet.
  - **Live Speed Slider** (`0.5x` – `2.0x`) powered by CSS custom property `--speed`.
  - **Pause / Resume Toggle** + automatic `@media (prefers-reduced-motion: reduce)` support.
- **Real Full-Screen Preview**: Launch any loader inside a frosted-glass full-viewport loading screen (`ArrowLeft` / `ArrowRight` to browse, `Esc` to exit).
- **1-Click Copy Code Modal**: Copy standalone **HTML**, **CSS** (pre-populated with your active accent & speed variables), or a **Combined HTML + `<style>`** drop-in snippet.

---

## Categories

| # | Category | Count | Sample Loaders |
|---|----------|-------|----------------|
| 1 | **Liquid & Organic** | 11 | Classic Coffee Cup Fill (`#001`), Wave Fill Sphere, Lava Blob, DNA Double Helix, Hourglass Sand, Cell Mitosis |
| 2 | **Geometric & Origami** | 11 | Folding Cube, Isometric 3D Grid, Hex Hive, Triangle Morph, Prism Rotate, Mandala Bloom |
| 3 | **Orbital & Cosmic** | 10 | Solar System Orbit, Binary Stars, Atom Electrons, Eclipse Corona, Saturn Orbit, Gyroscope 3D |
| 4 | **Minimal & Material** | 11 | Material 3 Indeterminate Arc, Apple Activity Spinner, Fluent Chase Ring, Focus Iris, Swiss Cross Spin |
| 5 | **Kinetic & Physics** | 10 | Newton's Cradle, Pendulum Arc, Bouncing Ball + Shadow, Domino Cascade, Interlocking Gears, Pac-Chomp |
| 6 | **Audio & Signal** | 10 | Equalizer Bars, Sine Wave Dots, ECG Heartbeat, Radar Sweep, Vinyl Turntable, Oscilloscope |
| 7 | **Cyber & Matrix** | 10 | Glitch Scan, Terminal Blink, Binary Rain, Circuit Pulse, Laser Scanline, Cyber Shield |
| 8 | **Progress & Skeleton** | 10 | Card Shimmer Skeleton, Profile Skeleton, Candy Stripe Bar, Segmented Battery, Speedometer Gauge |
| 9 | **Typography & Brand** | 10 | Bouncing Letters, Typewriter Caret, Flipping Tiles, Split Reveal, Glitch Word, Slide Counter |
| 10 | **Playful & Creative** | 11 | Paper Plane Loop, Rocket Thrust, Clock Hands, Compass Spin, Ferris Wheel, Infinity Ribbon, Origami Butterfly |

---

## Project Structure

```text
.
├── index.html        # Loading Studio interactive gallery entrypoint
├── styles.css        # Material 3 + Glassmorphism UI & responsive grid styles
├── loaders.css       # All 104 unique pure-CSS loader styles & @keyframes (.ld-001 .. .ld-104)
├── loaders-data.js   # Structured 104-loader inventory metadata & standalone CSS snippets
├── app.js            # Vanilla ES6 studio controller (search, filters, modals, persistence)
├── Cup/              # Original legacy Cup loading animation preserved intact
│   ├── cup.html
│   ├── styles.css
│   ├── p.gif
│   └── q.gif
├── LICENSE
└── README.md
```

---

## Local Preview

Zero install or build step required. Open `index.html` directly or serve locally:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000/](http://localhost:8000/).

---

## License

MIT — see [LICENSE](LICENSE).
