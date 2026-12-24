# WoodSide by Priyali — B2B Commercial Interiors & Turnkey Execution

Full-stack web platform for **WoodSide by Priyali** (`Plot No. 111, Sector 104, Dwarka Expressway, Gurugram, Haryana` — Founded 2010 by **Priyansh Dhawan**).

## Key Features
- **Olive Emerald & Antique Gold Rounded Design System**: Editorial typography paired with rounded cards, buttons, modals, and an interactive New Year B2B Commercial Offer welcome dialog with snowfall animation.
- **B2B Commercial Positioning & Key Developer Partners**: Showcases Corporate Offices & Workspaces, Luxury Salons & Studios, Malls & Retail Showrooms, and Large-Scale Turnkey Projects alongside brand emblems for **Signature Global**, **Anant Raj**, **Ansal**, **KFG Developers**, and **CBS**.
- **10,000 Sq. Ft. Factory & Material Brand Partners**: Interactive showcase displaying partner brand badges, supplied products, and commercial scopes (Hettich, Grass, CenturyPly, Fenix NTM, ICA, Sirca, Action Tesa, Merino, Cross Bond, Specta, etc.).
- **Interactive Commercial & Modular Configurator**: Square-footage estimator tied directly to inquiry submissions (`priyanshudhawan@gmail.com` & SQLite / static lead store).
- **Instagram & Reels Showcase (`@woodsideluxurykitchenwardrobe`)**: Live Reel showcase with HD Studio Player and Instagram Embed toggle.
- **Authenticated Owner Studio CMS**: Secured passcode authentication supporting media uploads (JPG/PNG/WEBP/MP4/MOV), commercial listings, Reels, portfolio case studies, owner profile updates, and client lead management via SQLite (`node:sqlite`).

## Local Development & Production Start

Requires **Node.js 24+** (`node:sqlite` built-in).

```bash
npm install
npm run typecheck
npm run build
npm start
```

- Production server: `http://localhost:4000`
- Development (Vite + Express proxy): `npm run dev` (`http://localhost:5173` + API `:4000`)

## Deployment

- Static frontend deploys cleanly via `gh-pages` to **`https://woodsidehabitat.in/`** (`public/CNAME` -> `woodsidehabitat.in`).
- Full-stack deployment options: `render.yaml` (Render Blueprint) and `Dockerfile` (mount `/var/lib/woodside` with `WOODSIDE_STORAGE_DIR` and configure `WOODSIDE_OWNER_PASSCODE` / `WOODSIDE_SESSION_SECRET`).
