# Portfolio v2

A static multi-page personal portfolio website for **Nifras** (AI & Data Science student and solo full-stack developer), built with semantic HTML5, responsive CSS3, and vanilla JavaScript.

## Features

- **Four Semantic Pages:** Home (`index.html`), About (`about.html`), Projects (`projects.html`), and Contact (`contact.html`).
- **Accessibility:** Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), a skip-to-main-content link, visible `:focus-visible` outlines, `aria-current="page"` navigation state, labelled form fields, `role="status"` feedback, and `@media (prefers-reduced-motion: reduce)` support.
- **Responsive Layout:** Mobile-first CSS Grid and Flexbox layouts with breakpoints at `600px` (tablet) and `900px` (desktop), plus fluid typography and spacing via `clamp()`.
- **Light & Dark Theme:** CSS custom properties that follow the system `prefers-color-scheme: dark` preference by default, paired with a persistent `localStorage` toggle button injected by `theme.js`.
- **Projects Showcase:** Grid of featured projects (`DonateHub`, `Telegram Drive`, `StudyMate AI`, `Vision AI`, `MoodTune`, and `Smart Share`) linking to their GitHub repositories.
- **Contact Form:** Client-side required-field form (`contact.html` + `contact.js`) that composes and opens a pre-filled `mailto:` email draft.
- **SEO & Crawling:** Per-page `<meta>` description, author, and Open Graph tags, inline SVG favicon, and `robots.txt`.

## Tech Stack

- **Markup:** HTML5
- **Styling:** CSS3 (Grid, Flexbox, Custom Properties, Google Fonts: `Manrope` & `Unbounded`)
- **Scripting:** Vanilla JavaScript (ES6+)
- **Dependencies:** None (zero build tools or npm packages required)

## Prerequisites

- Any modern web browser
- Optional: a local static file server (e.g., Python 3 `http.server` or VS Code Live Server) for local development

## Installation & Usage

1. Clone the repository:

   ```bash
   git clone https://github.com/nfsprogramming/Portfolioo-v2.git
   cd Portfolioo-v2
   ```

2. Open `index.html` directly in your browser, or serve the directory locally:

   ```bash
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000`.

## Configuration

Before deploying, update the recipient email address in `contact.js`:

```js
const MY_EMAIL = 'you@example.com'; // change this to your email
```

## Project Structure

```text
.
├── index.html      # Home / hero landing page
├── about.html      # Background and skills list
├── projects.html   # Featured projects grid
├── contact.html    # Contact form page
├── style.css       # Shared theme variables, layout, and responsive styles
├── theme.js        # Light/dark theme initialization and header toggle button
├── contact.js      # mailto: form submission handler
├── robots.txt      # Search engine crawler rules
├── LICENSE         # MIT License
├── README.md       # Project documentation
└── .gitignore      # Git ignore rules
```

## Testing & Build

This is a static site with no build step or automated test suite. To package the site for static hosting or release, archive the site files (`*.html`, `style.css`, `*.js`, `robots.txt`, `LICENSE`, `README.md`).

## Download / Releases

Pre-packaged static site archives are available on the [GitHub Releases](https://github.com/nfsprogramming/Portfolioo-v2/releases) page.

## Limitations

- The contact form in `contact.js` relies on the visitor's local email client via `mailto:` rather than a server-side or third-party form backend, and ships with the placeholder address `you@example.com`.
- Typography (`Manrope` and `Unbounded`) is loaded from Google Fonts and falls back to `sans-serif` when offline.

## Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/your-change`).
3. Commit your changes and open a pull request.

## License

Licensed under the [MIT License](LICENSE).
