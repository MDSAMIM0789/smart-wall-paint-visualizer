# SmartPaint — Smart Wall Paint Visualizer

Original premium UI (own branding, own assets — not Behr's) with the same usability
goals: upload a room photo, paint the walls, compare before/after, download the result.

## What's included

**Frontend (fully working, mock data, runs standalone):**
- React 18 + Vite + Tailwind + React Router + Framer Motion + Axios + React Icons
- Landing page: hero, why-us, how-it-works, popular colors/textures, featured designs, testimonials, FAQ, CTA
- Auth pages (Login/Register) — mock session, ready to wire to the real API
- Dashboard, Color Library (search/filter), Texture Library, Saved Projects, Admin panel
- **Paint Visualizer** — the core feature, real canvas engine (no mocking here):
  - Upload a photo → draws to `<canvas>`
  - **Magic Fill**: click a wall region, flood-fill paints it with color-distance tolerance
  - **Brush**: freehand painting with adjustable size
  - **Polygon**: click points to trace an odd-shaped wall, then fill
  - HEX / RGB / color-picker input, opacity slider, library swatches
  - Undo/redo (Ctrl+Z / Ctrl+Y), reset, zoom
  - Before/After compare slider (drag handle)
  - Download PNG, save project (stored in-memory for the session)
  - Blend engine preserves the photo's original shadow/light so paint looks real, not flat-pasted

**Backend (Express + MongoDB skeleton, matches the requested API):**
- `/api/auth/register`, `/api/auth/login` — JWT auth, bcrypt password hashing
- `/api/colors`, `/api/textures` — Mongoose-backed libraries
- `/api/upload` — Multer image upload
- `/api/project/save|list|:id` — CRUD, scoped to the authenticated user
- Models: User, Project, Color, Texture

The backend is not wired to the frontend yet — `src/services/api.js` already points at
`VITE_API_URL` and is ready to swap in once you run the server and seed the Color/Texture
collections.

## Run the frontend

```bash
npm install
npm run dev
```
Opens at `http://localhost:5173`.

## Run the backend (optional, needs MongoDB running)

```bash
cd server
npm install
cp .env.example .env   # edit MONGO_URI / JWT_SECRET
npm run dev
```

## Not built yet (flagged, not faked)
- Google OAuth login (button is present, not functional)
- Magic Selection (AI segmentation) — placeholder per original brief ("Future Ready")
- Real image compression/cropping pipeline
- Wiring the frontend Color/Texture/Project calls to the live API (currently local mock state)
