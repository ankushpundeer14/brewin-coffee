# BREWIN — Specialty Coffee & Roastery

A bold, brand-led specialty coffee website built with React and Vite. BREWIN delivers an immersive landing experience with cinematic scroll animations, a curated drinks menu, location details, and customer testimonials.

## Features

- **Animated hero experience** — GSAP-powered intro and scroll interactions for a strong first impression
- **Smooth scrolling** — Lenis integration for fluid page navigation
- **Full brand sections** — Hero, story, menu, location, testimonials, and footer
- **Responsive layout** — Designed to work across desktop and mobile screens
- **Modern frontend stack** — React 19, Vite, Tailwind CSS v4, and GSAP

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [GSAP](https://gsap.com/) + ScrollTrigger
- [Lenis](https://lenis.darkroom.engineering/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Install

```bash
git clone https://github.com/ankushpundeer14/brewin-coffee.git
cd brewin-coffee
npm install
```

### Run locally

```bash
npm run dev
```

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```text
public/              # Static assets (images, videos, icons)
src/
  assets/
    ui/component/    # Page sections and UI components
  App.jsx            # App composition
  main.jsx           # Entry point
  index.css          # Global styles
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Notes

- The `public/` directory includes large video assets used by the landing page.
- This repository contains the front-end source for the BREWIN coffee brand experience.

## License

This project is available for personal and educational use.
