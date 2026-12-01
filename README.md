# Ranuthi Portfolio

A 3D animated portfolio built with **React 19**, **Tailwind CSS 4**, **Vite 8**, **Three.js**, **GSAP** and **Lenis** (smooth scroll).

## Run it (first time)

1. Install **Node.js 22 LTS** from https://nodejs.org (Vite 8 needs Node 20.19+ or 22.12+). Check with `node -v` in a terminal.
2. Unzip the project and open the folder in VS Code (**File → Open Folder**).
3. Open the terminal in VS Code (**Terminal → New Terminal**) and run:

```bash
npm install
npm run dev
```

4. Open the address it prints (usually http://localhost:5173) in Chrome.

## Change your content

| What | Where |
| --- | --- |
| Name, email, links, photo and CV file names | `src/data/content.js` → `profile` |
| About text | `src/data/content.js` → `aboutParts` |
| Projects (title, text, tags, link, animation style) | `src/data/content.js` → `projects` |
| Skills | `src/data/content.js` → `stackGroups` and `techs` |
| Your photo | put `photo.jpg` in the `public` folder |
| Your CV (the Download CV buttons) | replace `public/Ranuthi_Pehansa_Peiris_CV.pdf` with your new PDF, same name |
| Colors and fonts | `src/index.css` → `@theme` |

Project animation styles: `bars`, `grid`, `phone`, `plot`. Add a `link: 'https://...'` to a project to show a "View project" button.

## Build for the web

```bash
npm run build
```

The finished site is created in the `dist` folder. Upload that folder to Netlify, Vercel or GitHub Pages.

## Folder map

```
src/
  App.jsx               page layout
  data/content.js       all your text and projects
  components/           Hero, About, Work, ProjectCard, Stack, Reel, Contact, Nav, Scene3D ...
  lib/world.js          the 3D ring and tunnel (Three.js)
  lib/scenes.js         the animated card previews and showreel (canvas)
  hooks/                smooth scroll and canvas loop helpers
  index.css             Tailwind setup, colors, fonts, animations
```

## Troubleshooting

- **Text in the bottom-left says "3D off"**: your browser blocked WebGL. In Chrome open Settings → System → turn on "Use graphics acceleration when available", then restart Chrome. The site still works with a 2D background.
- **No photo shows**: the file must be `public/photo.jpg`. Turn on "File name extensions" in Windows File Explorer to make sure it is not `photo.jpg.jpg`.
- **`npm` is not recognized**: install Node.js (step 1) and restart VS Code.
