# Karan Rajbhar — Portfolio

Spider-Man themed portfolio for Karan Rajbhar, Data Analyst and Node.js
Backend Developer based in Surat, Gujarat. Live at
https://karanray444.github.io/spidey-portfolio/

Built on a friend's portfolio design, used with his permission, with all
content replaced by Karan's own. Not affiliated with Marvel or Sony.

## Features

- Flashlight spotlight hero: cursor/touch reveals the masked layer
- Crossed +4/-4 degree animated marquee strips
- Corner spider webs and web backgrounds throughout
- Custom spider cursor
- Profile photo hanging from a web line
- Technology pills, skills matrix, projects, experience timeline
- GSAP ScrollTrigger animations, responsive nav drawer

## Tech stack

React 19, Vite, Tailwind CSS, GSAP, AOS, Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Build and deploy

```bash
npm run build
```

GitHub Pages serves the `gh-pages` branch. Images are inlined as data
URIs in `src/assets.js` so the repository stays text-only.
The hover/profile photo lives in `src/hoverPhoto.js` — swap that one
file to change it.
