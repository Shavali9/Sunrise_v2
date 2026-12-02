# Previous typography (saved before switching to brand Bariol, 25 Nov 2026)

Restore by reverting the three places below.

## src/index.css (@theme)
```css
--font-display: "Bricolage Grotesque", "Nunito", system-ui, sans-serif;
--font-sans: "Nunito", system-ui, sans-serif;
--font-ml: "Manjari", "Nunito", sans-serif;
```
body: `font-feature-settings: "ss01";`

## index.html (Google Fonts link)
```html
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Nunito:wght@400;500;600;700;800&family=Manjari:wght@400;700&display=swap" rel="stylesheet" />
```

Display = Bricolage Grotesque, body = Nunito (stand-in for Bariol), Malayalam = Manjari.

## Bariol set (replaced by Nexa)
Display and body were Bariol (thin/light/regular/bold + italics), TTFs still in `src/assets/fonts/bariol_*-webfont.ttf`. To restore: replace the `"Nexa"` @font-face block in `src/index.css` with the eight `"Bariol"` rules (urls `./assets/fonts/bariol_<weight>-webfont.ttf`, format truetype) and set `--font-display`/`--font-sans` to `"Bariol", system-ui, sans-serif`.
