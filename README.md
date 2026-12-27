# HeroBiz — React Business Website

A modern, fully responsive business website built with **React 19** and **Vite**. HeroBiz presents a digital agency with services, pricing, portfolio, team, testimonials, blog, FAQ and contact sections — all as reusable React components with interactive features throughout.

![HeroBiz homepage](screenshot.png)

## Features

- **Mega-menu dropdown** in the header — opens on hover (desktop) and click, closes on outside click or `Escape`, fully keyboard accessible, with icon + description links to Pricing, Testimonials, FAQ, Team, Blog and Contact
- **Sticky header** with shadow on scroll and **active nav highlighting** as you move through sections
- **Mobile menu** with an accordion-style dropdown
- **Animated counters** (clients, projects, support hours, team) that count up when scrolled into view
- **Scroll-reveal animations** on every section (respecting `prefers-reduced-motion`)
- **Interactive tabs** explaining the working process, plus a video introduction modal
- **Pricing toggle** — switch between monthly and yearly billing (20% saving)
- **Filterable portfolio** with hover overlays and a lightbox preview (`Escape` to close)
- **Team section**, **auto-playing testimonial slider** (pauses on hover, arrows + dots), and an **FAQ accordion**
- **Blog cards** with expandable excerpts
- **Contact form** with labels, inline validation errors and a success message
- **Back-to-top button**, accessible focus states, ARIA labels and semantic HTML throughout

## Tech Stack

- [React 19](https://react.dev/) — component-based UI with hooks (`useState`, `useEffect`, `useRef`)
- [Vite](https://vite.dev/) — dev server and production build
- [Bootstrap Icons](https://icons.getbootstrap.com/) — icon font
- Plain CSS — custom responsive layout (no CSS framework)
- [Oxlint](https://oxc.rs/) — linting

## Project Structure

```
src/
  components/
    Navbar.jsx        Header, mobile menu, mega-menu dropdown
    TopComponent.jsx  Hero section
    Detail.jsx        Features, CTA, video modal, process tabs
    Services.jsx      Services grid
    Pricing.jsx       Pricing plans with billing toggle
    Portfolio.jsx     Filterable portfolio + lightbox
    Extras.jsx        Stats counters, Team, Testimonials, FAQ, Back-to-top
    Blogs.jsx         Blog cards
    Contact.jsx       Contact info + validated form
    Footer.jsx        Footer with real section links
  App.jsx             Page composition + scroll-reveal
  index.css           All styles
public/images/        Site images
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:5173)
npm run dev

# Lint
npm run lint

# Production build
npm run build

# Preview the production build
npm run preview
```

## Screenshots

| Homepage |  |
| --- | --- |
| ![Homepage](screenshot.png) | More screenshots coming soon |

## Author

**Subhan Khalid** — Full-Stack MERN Developer, Lahore, Pakistan

- GitHub: [@codewithsubhankhalid](https://github.com/codewithsubhankhalid)
- LinkedIn: [Subhan Khalid](https://www.linkedin.com/in/subhan-khalid-379592443/)
- Instagram: [@codewithsubhankhalid](https://www.instagram.com/codewithsubhankhalid/)
