# Cicero&Co — Rebuild from scratch (Milestone 1)

A fresh React + Vite project scaffold; not derived from the old source.

## What's included
- Responsive shell, sidebar navigation and mobile menu
- Home dashboard with links into feature areas
- Practice room: camera permission, local preview, timer, start/pause/reset, topic and notes
- Knowledge tips page
- Profile nickname saved locally
- Feedback form saved locally
- Honest placeholder screens for features requiring backend

## Run locally
1. Install Node.js (LTS).
2. Open a terminal in this folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Notes
- Camera access requires localhost or HTTPS and browser permission.
- Camera preview is local; the app does not upload video.
- AI evaluation, account auth, social features, leaderboard and rewards are not connected yet.
- Google Fonts uses Nunito; the CSS fallback stack keeps Vietnamese text readable if the font cannot load.
- This scaffold uses hash navigation so GitHub Pages can host without server-side routing rewrites.
