# Karan Rajbhar — Portfolio

A superhero comic-inspired portfolio for Karan Rajbhar, Data Analyst and Node.js Backend Developer based in Surat, Gujarat.

The design is original: the spider emblem, web patterns and city skyline are hand-drawn SVG/CSS/canvas created for this site. It is inspired by superhero comic aesthetics and is not affiliated with Marvel or Sony. No third-party artwork, logos or character images are used.

## Features

- Spotlight hero: moving the cursor reveals a hidden "masked identity" layer under the everyday one.
- Crossed, angled marquee strips with skills, pausing on hover.
- Canvas particle background with faint connecting "web" lines.
- CSS 3D tilt project cards with perspective and layered depth.
- Layered SVG city skyline silhouettes with parallax feel.
- GSAP ScrollTrigger reveal animations.
- Fully responsive, with `prefers-reduced-motion` support.

## Tech stack

- React 19 + Vite
- Tailwind CSS
- GSAP (ScrollTrigger)

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # optional: preview the production build
```

The production output is written to `dist/`.

## Edit content

All text content — profile, skills, projects, experience and education — lives in
`src/data/content.js`. Edit that one file to update the site.

## Deploy on Netlify

This repo includes `netlify.toml` (build command `npm run build`, publish directory
`dist`, SPA redirect), so deployment is:

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and select the repo.
3. Netlify reads `netlify.toml` automatically — confirm and deploy.
4. Optionally attach a custom domain under **Domain management**.

## License

Personal portfolio. Content and design are the property of Karan Rajbhar.
