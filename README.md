# UX Researcher Portfolio

A modern, responsive portfolio website for a UX Researcher specializing in quantitative methodologies and product analytics.

## Features

- Clean, professional design with serif/sans-serif type pairing
- Responsive layout (desktop, tablet, mobile)
- Animated data visualization in the hero section
- Scroll-triggered fade-in animations
- **Password-protected portfolio pieces** — thumbnails are blurred and require a password to unlock
- Session-based unlock state — once a project is unlocked, it stays unlocked for the browser session
- Individual case study pages with structured content (Overview, Challenge, Methodology, Findings, Impact)
- Mobile-friendly navigation with hamburger menu
- Contact form (static — wire up to a backend or service like Formspree)

## Project Structure

```
├── index.html              # Main portfolio page
├── css/
│   ├── style.css           # Global styles
│   └── project.css         # Project detail page styles
├── js/
│   ├── main.js             # Main page interactions + password modal
│   └── project-auth.js     # Auth guard for project detail pages
├── projects/
│   ├── project-onboarding.html
│   ├── project-survey.html
│   ├── project-retention.html
│   ├── project-metrics.html
│   └── project-segmentation.html
└── assets/
    └── images/             # Place your images here
```

## Password Protection

Portfolio pieces are protected with a client-side password check. The default password is:

```
uxresearch2026
```

To change the password, update the `PORTFOLIO_PASSWORD` constant in both:
- `js/main.js` (line 14)
- `js/project-auth.js` (line 8)

> **Note:** This is client-side protection intended as a reasonable barrier for portfolio viewing, not a security-critical mechanism. For stronger protection, consider a server-side solution.

## Customization

### Content
- Replace placeholder text in `index.html` with your real bio, experience, and skills
- Replace placeholder case study content in `projects/*.html` with your actual project details
- Update contact information (email, LinkedIn URL)
- Add your photo to replace the placeholder in the About section

### Styling
- Colors can be adjusted via CSS custom properties in `css/style.css` (`:root` block)
- Fonts are loaded from Google Fonts (Inter + Source Serif 4)

## Deployment

This is a static site — deploy to any static hosting provider:
- **GitHub Pages:** Push to a `gh-pages` branch or enable Pages in repo settings
- **Netlify:** Drag and drop the folder, or connect the repo
- **Vercel:** Import the repo directly
