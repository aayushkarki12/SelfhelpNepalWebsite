# Self-Help Nepal — website visual proposal

> **Internal development note:** this is a demonstration build for management review.
> All organisational content (copy, programmes, metrics, leadership roles, contacts)
> is placeholder data pending approval. Photography is licensed stock: the people
> shown are stock-photo subjects, **not** beneficiaries.

Static site with no build step. Open `index.html` in a browser, or serve the folder with any static host.

Pages: `index.html` (Home), `about.html` (About), `our-work.html` (Our Work).

## Design direction: "Dhaka & Lungta"

Warm lokta-paper palette with sindur red, prayer-flag (lungta) strings, dhaka-weave bands,
block-print buttons, taped polaroid photos with handwritten captions (Kalam), and Fraunces headlines.
The previous design is kept in `_saved-versions/v2-current-look/` (open its `index.html`).

## Editing content: one file

Everything the client may want to change lives in **`assets/js/site.config.js`**:

| Key | What it controls |
|---|---|
| `org` | Name, wordmark (`["self-help", "nepal"]`: bold part plus italic part), Nepali name, tagline, `logoSrc` (set a path to replace the built-in mark) |
| `theme.colors` | The whole palette (warm lokta paper and sindur red). Change the hex values to rebrand, for example to blue and white once the logo is final. |
| `contact` | Email, phone, hours, social links, CTA label |
| `images` | Every photo path and its alt text |
| `metrics` | Placeholder statistics |
| `programmes`, `values`, `leadership` | Shared content blocks |
| `pages.home / about / work` | Per-page copy |
| `demo` | Demo notes shown in small print. Set `showNotes: false` to hide them. |

Text wrapped in `*asterisks*` renders in the italic serif accent.

## The climbing scene (Home)

The mountain is `assets/photos/annapurna-cutout.webp`, a transparent cut-out of the skyline. The boy follows
the ridge line stored in `assets/js/climb-path.js`. If you replace the mountain image, regenerate that
path so he stays on the ridge. The scroll length is set by `.climb { height }` in `styles.css` (currently 145vh).

## Before going live

- [ ] Replace all placeholder copy, metrics and roles with approved content
- [ ] Replace stock photos with consented, safeguarding-approved photography
- [ ] Add the real logo (`org.logoSrc`) and final brand colours
- [ ] Set `demo.showNotes: false`
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` and the dev-note comment from each HTML file
- [ ] Self-host fonts if required (currently Google Fonts)

## Tech

Plain HTML/CSS/JS. GSAP and ScrollTrigger plus Lenis (smooth scroll) are vendored in `assets/vendor/`.
Respects `prefers-reduced-motion`: animations are disabled and final states are shown.
