# Developer Portfolio Website

A clean, modern, and responsive multi-page personal developer portfolio built with semantic HTML5, CSS3, and vanilla JavaScript.

## Features

- **Dark & Warm Accent Theme:** High-contrast `#222222` background paired with `#ea6a33` curved SVG accents and `Poppins` typography.
- **Interactive Navigation:** Slide-out navigation drawer across all pages with keyboard (`Escape`) and backdrop-click support.
- **Bubble Hover Interactions:** Cursor-tracking radial bubble response on action and menu buttons.
- **Responsive Multi-Page Layout:** Optimized for desktop, tablet, and mobile viewports with `prefers-reduced-motion` support.
- **Glassmorphism Contact Form:** Client-side validation, role selection cards, loading/error states, and optional EmailJS integration (no private secrets stored in frontend code).
- **Blurred Overlay Resume Viewer:** Displays rendered resume pages cleanly over a blurred backdrop with click-outside-to-close navigation and a direct PDF download button.

## Project Structure

```text
Portfolio/
├── index.html                 # Home hero landing page with quick navigation actions
├── about.html                 # Profile overview, core skills, and interested skills
├── education.html             # Responsive vertical academic timeline with scroll reveal
├── project.html               # Featured project showcase card with live preview
├── contact.html               # Role-based contact options, form, and social links
├── resume.html                # Blurred overlay resume page viewer & PDF download
├── style.css                  # Shared design tokens, layout, animations, and responsive rules
├── script.js                  # Drawer navigation, button effects, validation, and animations
├── photo.jpg / photo.png      # Hero portrait image and transparent cutout
├── jdi-garments-preview.jpg   # Featured project preview screenshot
├── resume.pdf                 # Downloadable resume document
└── resume-page-*.png          # Rendered resume pages for clean in-browser display
```

## Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** CSS3 (Flexbox, CSS Grid, Custom Properties, Glassmorphism, Keyframes)
- **Interactivity:** Vanilla JavaScript (DOM manipulation, `IntersectionObserver`, `pointermove` tracking)
- **Email Delivery (Optional):** EmailJS Browser SDK

## Local Setup & Customization

1. Clone or download the repository:
   ```bash
   git clone <repository-url>
   ```
2. Open `index.html` directly in any modern browser, or serve the folder with a local static server.
3. Update text content, images (`photo.png`, `jdi-garments-preview.jpg`), and `resume.pdf` / rendered pages to customize the site.
4. To enable direct form email delivery, add your EmailJS public client identifiers (`publicKey`, `serviceId`, `templateId`) in `script.js`.
