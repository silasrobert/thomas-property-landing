# Thomas Property — Landing Page

A responsive marketing landing page for **Thomas Property**, a local real estate team.
Built with plain HTML, CSS, and vanilla JavaScript — no build step required.

> Implements Linear ticket **TES-5**.

## Sections
- Sticky navigation with mobile menu
- Hero with headline, CTAs, and a property search bar
- Featured listings (placeholder data in `js/data.js`)
- "Why us" value props
- About
- Contact form with client-side validation
- Footer

## Run locally
Any static file server works. For example:

```bash
npm start          # serves at http://localhost:8080
# or
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Test
Validation logic is covered by a dependency-free test runner:

```bash
npm test
```

## Customizing
- **Listings** — edit `LISTINGS` in `js/data.js`.
- **Branding / colors** — CSS variables at the top of `css/styles.css`.
- **Copy & contact details** — `index.html`.

Placeholder copy, colors, and imagery are used throughout and are meant to be replaced with real brand assets.
