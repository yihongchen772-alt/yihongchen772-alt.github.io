# Yihong Chen

Source for **[yihongchen772-alt.github.io](https://yihongchen772-alt.github.io)** — a zero-dependency static personal portfolio built with plain HTML, CSS, JavaScript, and inline SVG figures.

## Structure

- `index.html`, `styles.css`, `app.js` — Apple HIG Bento layout, Ceramic Light / OLED Space Black theme persistence, live `EN | 中文` iOS Segmented Control (with `?lang=zh` / `?lang=en` support), and interactive iOS Sheet project details.
- `favicon.svg`, `og-card.svg` — Vector icon and Open Graph preview card.
- `.nojekyll` — Served directly by GitHub Pages without Jekyll processing.

## Local Preview

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` (or `http://localhost:8000/?lang=zh`).
