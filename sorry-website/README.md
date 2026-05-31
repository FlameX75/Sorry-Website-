# 💌 Sorry Website

An interactive, cute, and heartfelt apology website built with **React + Vite + Tailwind CSS**.

## Features

- 🌸 Soft pastel glassmorphism UI
- 💬 5-frame story that explains what happened
- 🏃 "No" button that runs away and eventually vanishes
- 🎊 Confetti explosion on the final screen
- 🎵 Lofi-ish generative music via Web Audio API (no files needed)
- 💕 Floating hearts & sakura in the background
- 📱 Fully responsive — mobile & laptop

## Folder Structure

```
sorry-website/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/              ← (add your own images here if needed)
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── FloatingElements.jsx
│   │   ├── MusicToggle.jsx
│   │   ├── LandingScreen.jsx
│   │   ├── Frame.jsx
│   │   ├── Question.jsx
│   │   └── FinalScreen.jsx
│   ├── data/
│   │   └── story.js         ← Edit your messages here!
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Getting Started

### Prerequisites
- Node.js ≥ 18
- npm

### Install & Run

```bash
# Clone or unzip the project
cd sorry-website

# Install dependencies
npm install

# Start dev server
npm run dev
```

App runs at: **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

## Customization

### Edit the story
Open `src/data/story.js` and change the `storyFrames` array — each frame has:
- `emoji` — decorative emoji fallback
- `gifUrl` — Giphy URL (swap for any gif you like)
- `title` — slide heading
- `message` — the paragraph text

### Change GIFs
In `src/data/story.js`, update `GIFS.landing`, `GIFS.question`, `GIFS.final` with any Giphy direct GIF URL.

### Change colors
All color variables and button styles are in `src/index.css`. The dominant pink is `#ff3d85` and rose family.

## Deploy for Free

### Option 1 — Vercel (easiest)
```bash
npm install -g vercel
vercel
```

### Option 2 — GitHub Pages
```bash
npm run build
# Push the dist/ folder to gh-pages branch
```

### Option 3 — Netlify
Drag and drop the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

---

Made with 💕 — because some apologies deserve their own website.
