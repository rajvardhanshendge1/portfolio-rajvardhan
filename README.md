# Rajvardhan Shendge — numbered portfolio

React + TypeScript + Vite + React Router. This version follows the five personal portfolio mockups, with an intentionally quiet visual style.

## Run locally
```bash
npm ci
npm run dev
```
Open the Vite URL in your browser. `npm run build` checks TypeScript and builds to dist.

## Navigation
- Fresh browser session: pages 1 (home), 2 (work), and 3 (thought) only.
- Visiting page 3 reveals page 4 (RV).
- Visiting page 4 reveals page 5 (about).
- Progress is saved in sessionStorage for refresh/back navigation, not permanent storage. Clear the session or open a fresh isolated browser context to reset.
- Page 2 rows expand/collapse by clicking or keyboard.
- The six screenshot crops in public/messages appear in order with staggered animation.
- Reduced-motion users receive the same content without animation.

## Edit
- src/main.tsx: page copy, navigation and layout.
- src/data.ts: work names, dates, role descriptions, messages and contact links.
- src/styles.css: typography, spacing and animation.
- public/resume.pdf: resume linked on the homepage.

Before public deployment, verify work dates/role details and home location (the supplied screenshots show Mumbai on home and Boston in About), the resume version and contact details, and consent to display the message screenshots including names and avatars.

## Deploy to Vercel
Create an empty GitHub repo and run:
```bash
git init
git add .
git commit -m "Numbered portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```
Import the repo in Vercel, select Vite, set build command to npm run build and output directory to dist. vercel.json handles route refreshes.
