# 🍦 CreamHoney — Artisan Ice Cream Landing Page

A premium, cinematic landing page for **CreamHoney**, a luxury artisan ice cream brand. Built as a fully static site with rich animations, scroll-driven reveals, and an 80-frame canvas-based hero background sequence. [Visit Website ➡️](https://procoder-manik.github.io/CreamHoney/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat&logo=greensock&logoColor=white)

---

## ✨ Features

| Feature | Description |
|---|---|
| **Cinematic Hero** | 80-frame JPEG sequence rendered on `<canvas>` at 24 fps with a loading progress bar |
| **Scroll Animations** | Intersection Observer-based reveal system with staggered transitions |
| **GSAP Entrance** | Hero text layers animate in via GSAP timeline for a cinematic feel |
| **FAQ Accordion** | Fully accessible accordion with `aria-expanded` / `aria-controls` |
| **Countdown Timer** | Live countdown clock (resets daily) in the CTA banner |
| **Counter Animation** | Animated number counters (easeOutExpo) triggered on scroll |
| **Flavor Card Tilt** | Subtle 3D mouse-tracking tilt on flavor product cards |
| **Newsletter Form** | Client-side form with animated submit feedback |
| **Smooth Scroll** | Hash-link smooth scrolling with navbar offset compensation |
| **Back to Top** | Floating button that appears after 400px of scroll |
| **Mobile Menu** | Hamburger toggle with animated open/close transitions |
| **Marquee Banner** | Infinite-scroll promotional ticker bar |
| **Reduced Motion** | All animations respect `prefers-reduced-motion` — falls back to stills and instant transitions |

---

## 📂 Project Structure

```
CreamHoney/
├── index.html          # Single-page markup (1,036 lines)
├── css/
│   └── styles.css      # Design system + all component styles (~1,588 lines)
├── js/
│   └── main.js         # Navbar, reveals, FAQ, counters, hero sequencer, GSAP, tilt
├── hero/               # 80 JPEG frames for the canvas background animation
│   ├── A_smooth,_cinematic_..._000.jpg
│   ├── A_smooth,_cinematic_..._001.jpg
│   └── ... (80 files, ~24 MB total)
├── images/             # Additional image assets (currently empty — uses Unsplash CDN)
├── .gitignore
└── README.md
```

---

## 🎨 Design System

### Color Palette

All colors are defined as CSS custom properties in `:root` for easy theming:

| Token | Value | Usage |
|---|---|---|
| `--clr-bg` | `#0a0806` | Page background |
| `--clr-gold` | `#f5c842` | Brand accent / CTAs |
| `--clr-gold-light` | `#fce27a` | Highlights |
| `--clr-cream` | `#fff8e6` | Headings |
| `--clr-text` | `#fff0d0` | Body text |
| `--clr-coral` | `#ff7a5c` | Secondary accent |

### Typography

| Font | Usage |
|---|---|
| **Playfair Display** | Headlines & display text |
| **Inter** | Body copy, labels, buttons |
| **Dancing Script** | Decorative quotes |

### Spacing

Follows a strict **8px grid system** (`--space-1` through `--space-16`).

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Any static file server (or just open `index.html` directly)

### Run Locally

The simplest way to serve the site with live reload:

```bash
# Using npx (no install required)
npx serve .

# Or using Python
python -m http.server 3000

# Or using PHP
php -S localhost:3000
```

Then open **http://localhost:3000** in your browser.

> **Note:** Opening `index.html` directly via `file://` will work for most features, but CORS restrictions may prevent loading Unsplash images and Google Fonts.

---

## 🏗️ Page Sections

1. **Navbar** — Fixed, glassmorphism header with desktop links + mobile hamburger menu
2. **Marquee Bar** — Gold promotional ticker (free delivery, natural ingredients, etc.)
3. **Hero** — Full-viewport cinematic canvas animation with centered headline + CTAs
4. **Craftsmanship** — 4-card feature grid (Pure Ingredients, Handcrafted, Honey Infused, Flash-Frozen)
5. **Our Story** — Split layout with overlapping images and founder backstory
6. **Flavors** — 6-card product grid with prices and order buttons
7. **Why Choose Us** — Image + benefits list (quality, purity, sustainability, guarantee)
8. **Stats** — Animated counter bar (127k+ customers, 48+ flavors, 4.9★, 12+ years)
9. **Testimonials** — 3-card review grid with avatars and star ratings
10. **FAQ** — Accordion with 5 questions and accessible expand/collapse
11. **CTA Banner** — Urgency section with live countdown timer
12. **Newsletter** — Email signup form with 15% off incentive
13. **Footer** — Brand info, navigation columns, social links, legal

---

## 🔧 External Dependencies

All loaded via CDN — **no `npm install` required**.

| Library | Version | Purpose |
|---|---|---|
| [GSAP](https://greensock.com/gsap/) | 3.12.5 | Hero text entrance animations |
| [ScrollTrigger](https://greensock.com/scrolltrigger/) | 3.12.5 | Scroll-linked animation triggers |
| [Font Awesome](https://fontawesome.com/) | 6.5.1 | Icons throughout the UI |
| [Google Fonts](https://fonts.google.com/) | — | Playfair Display, Inter, Dancing Script |

Product and story images are served from [Unsplash](https://unsplash.com/) via their CDN.

---

## ♿ Accessibility

- Semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`)
- ARIA attributes on interactive elements (`aria-label`, `aria-expanded`, `aria-controls`, `role`)
- Screen-reader-only class (`.sr-only`) for form labels
- `prefers-reduced-motion` respected — all animations disabled, canvas shows a still frame
- Keyboard-navigable FAQ accordion
- Skip-link-ready structure

---

## 📱 Responsive Design

The layout is fully responsive with breakpoints at:

- **≤ 768px** — Single-column layouts, mobile menu, stacked grids
- **≤ 1024px** — Adjusted grid columns and spacing
- **≥ 1240px** — Max-width container for large screens

---

## 📝 License

This project is for demonstration and portfolio purposes. All product images are sourced from [Unsplash](https://unsplash.com/) under their [license](https://unsplash.com/license). CreamHoney is a fictional brand.

---

<p align="center">
  Crafted with ♥ and real honey.
</p>
