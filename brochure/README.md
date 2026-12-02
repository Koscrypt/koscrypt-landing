# Koscrypt sales brochure

An eight-page sales brochure in Spanish. It covers AI automations, security in the AI era, and software development and consulting. It uses the website's visual identity: the neumorphic palette from `styles/neumorphism.css`, Poppins and Open Sans, and the logo and lock artwork.

The folder sits outside `public/`, so the live site does not serve it.

## Files

| Path | Content |
| --- | --- |
| `index.html` | Brochure source. Each `<section class="page">` is one A4 landscape page. Below 1180 px wide it becomes a responsive web page. |
| `brochure.css` | Styles, with screen, mobile and print rules. |
| `koscrypt-brochure.pdf` | Print-ready export, 297 × 210 mm, with clickable links. |
| `assets/logo.svg` | Logo used on every page: a copy of `public/img/logo/koscrypt-logo-light.svg`, the dark wordmark for light backgrounds. Replace this one file to change the logo everywhere. |
| `assets/hero-lock.svg` | Static copy of `public/img/about/hero-lock.svg` with the animation removed, for print. |
| `assets/certs/` | Certification badges copied from `public/img/partners/`. |

## Content sources

- **Contact details:** `src/content/site.js`.
- **Service copy:** `src/content/services.js`, `src/content/faq.js` and the About section.
- **Automation cases:** internal tools Koscrypt built. The page presents them as internal tools, not as client results.
- **Claims and metrics:** none are invented. Any client, testimonial or metric must come from the owner before it is added.

## Export the PDF

Open `index.html` in Chrome and print it to PDF. Set margins to none and enable background graphics. The page size comes from the CSS `@page` rule.

To export headless instead:

```sh
chrome --headless=new --no-pdf-header-footer --virtual-time-budget=8000 \
  --print-to-pdf=brochure/koscrypt-brochure.pdf "file:///<absolute-path>/brochure/index.html"
```

Google Fonts must be reachable during the export. Otherwise the PDF falls back to system fonts.
