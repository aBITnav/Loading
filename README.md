# Cup Loading Animation

A lightweight, pure-CSS loading animation snippet featuring an open-topped cup container (`#cup`) filled with an animated rising graphic (`Cup/p.gif`) over a cycling background.

## How It Works

- **Cup frame (`#cup`)**: Centered in the viewport with a white border (`5px solid #fff`), open top (`border-top: none`), and rounded corners (`border-radius: 19px`, tightened at the top corners to `5px`).
- **Rising fill (`@keyframes up`)**: Moves `background-position` from `center 900%` to `center 50%` over an `8s linear infinite` loop so `Cup/p.gif` rises into view inside the cup.
- **Background cycle (`@keyframes a`)**: Smoothly transitions `body` `background-color` across `cyan`, `#100`, `#303`, `#010`, `#077`, `#fff`, `#00a`, and back to `cyan` on a synchronized `8s linear infinite` loop.

## Project Structure

```text
.
├── index.html       # Root demo entrypoint (for direct preview & GitHub Pages)
├── Cup/
│   ├── cup.html     # Original standalone cup demo page
│   ├── styles.css   # Cup layout and CSS keyframe animations
│   ├── p.gif        # Animated GIF displayed inside #cup
│   └── q.gif        # Additional GIF asset included in Cup/
├── LICENSE
└── README.md
```

## Preview

Open `index.html` (or `Cup/cup.html`) directly in a browser, or serve the repository locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`. Because `index.html` lives at the repository root, the demo also works directly with GitHub Pages.

## Embed in Another Page

1. Copy `Cup/styles.css` and `Cup/p.gif` into your project (keeping `p.gif` relative to `styles.css`, or update `url(p.gif)` to match your asset path).
2. Link the stylesheet and add the `#cup` element:

```html
<link rel="stylesheet" href="Cup/styles.css">
<div id="cup" role="status" aria-label="Loading"></div>
```

If you only want the cup loader without animating the full page `body` background, omit the `body` rule and `@keyframes a` from `styles.css`.

## License

MIT — see [LICENSE](LICENSE).
