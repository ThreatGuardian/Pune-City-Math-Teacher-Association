# पुणे शहर गणित अध्यापक संघ — Pune Shahar Ganit Adhyapak Sangh

Official Marathi-first web portal for **पुणे शहर गणित अध्यापक संघ** (*Pune Shahar Ganit Adhyapak Sangh*), a Pune-city mathematics teachers' association affiliated with the state-level parent organization **महाराष्ट्र गणित अध्यापक महामंडळ (MGAM)** ([mgam.co.in](https://mgam.co.in/)).

Built as a static, route-split React + TypeScript application with local Unicode Marathi typography, editorial motion choreography, smooth scrolling, and a Three.js geometrical instruments backdrop.

---

## Key Features

- **Marathi-First Editorial Architecture & SEO**
  - Document language set to `lang="mr"` with `EducationalOrganization` JSON-LD structured data in [index.html](index.html), dynamic per-route metadata (`title`, `description`, OpenGraph, Twitter tags, and canonical link) via [usePageMeta.ts](src/hooks/usePageMeta.ts), plus [public/robots.txt](public/robots.txt) and [public/sitemap.xml](public/sitemap.xml).
- **Local Unicode Marathi Typography**
  - Self-hosted TrueType fonts under [public/fonts/](public/fonts/) configured in [src/index.css](src/index.css):
    - `Inknut Antiqua ExtraBold` — monumental masthead display
    - `Inknut Antiqua Light` — section and card headings
    - `Gotu` — body copy and metadata
    - `Kalam` — warm editorial lead prose and Devanagari numerals
- **Interactive Visual & Motion System**
  - **Opening Animation** ([OpeningAnimation.tsx](src/components/OpeningAnimation.tsx)): Session-gated (`sessionStorage`) initial curtain reveal on `/` for `पुणे` / `शहर`.
  - **3D Geometrical Backdrop** ([GeometricalToolsCanvas.tsx](src/components/GeometricalToolsCanvas.tsx), [geometricalTools.ts](src/three/geometricalTools.ts)): Non-overlapping Three.js PBR geometrical tools (protractor, set squares, vernier caliper, T-square, compass, ruler, goniometer) driven by scroll.
  - **Scroll Orchestration & Smooth Scrolling** ([ScrollTimeline.tsx](src/components/ScrollTimeline.tsx), [useLenis.ts](src/hooks/useLenis.ts)): Lenis smooth scroll synchronized with GSAP `ScrollTrigger`, including Light ↔ Dark surface transitions and a rotating half-circle orbital photo timeline.
  - **Accessibility & Reduced Motion** ([useReducedMotion.ts](src/hooks/useReducedMotion.ts)): Respects `prefers-reduced-motion: reduce`, includes a skip-to-content link, and provides keyboard focus trapping and `Escape` dismissal in [FullScreenMenu.tsx](src/components/FullScreenMenu.tsx) and [Lightbox.tsx](src/components/Lightbox.tsx).
- **Strict Editorial Governance (`scope` & `status`)**
  - All institutional records in [src/content/](src/content/) implement typed contracts from [src/content/types.ts](src/content/types.ts) with explicit `scope` (`'pune' | 'mgam'`) and `status` (`'verified' | 'unpublished'`) fields.
  - Pune-level information is strictly separated from state-level MGAM records, and unpublished entries remain hidden until verified data is added.

---

## Pages & Routes

All 8 routes are lazy-loaded in [src/App.tsx](src/App.tsx):

| Route | Marathi Label | Description |
| :--- | :--- | :--- |
| `/` | मुख्यपृष्ठ | Hero masthead, kinetic identity panels, activity overview, orbital photo timeline, educational contribution, and latest notices |
| `/about` | आमच्याविषयी | Sangh overview, verified MGAM educational aims, chronological milestones, and teacher/student roles |
| `/activities` | उपक्रम व कार्यक्रम | Filterable catalogue separating Pune Sangh activities (`अ. पुणे शहर संघ`) and MGAM state programmes (`ब. महाराष्ट्र महामंडळ`) |
| `/examinations` | परीक्षा व निकाल | Interactive 4-level MGAM exam explorer (*गणित संबोध चाचणी*, *गणित प्राविण्य*, *गणित प्रज्ञा*, *गणित पारंगत*), logistics slots, and FAQ accordion |
| `/committee` | कार्यकारिणी | Verified 13-member Pune Sangh executive committee alongside MGAM state-level office-bearer references |
| `/gallery` | गॅलरी | Categorized documentary photography archive with full-screen keyboard-accessible lightbox |
| `/news` | बातम्या व सूचना | Filterable announcements & circulars with expandable disclosure panels and `?item=<id>` deep linking |
| `/contact` | संपर्क | Pune contact status, MGAM official contact channels, and a validated Marathi inquiry form (client-side validation + honeypot/timing anti-spam; backend delivery pending) |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Routing** | React `^19.0.1`, React Router DOM `^7.18.7`, TypeScript `^7.0.2` |
| **Build & Styling** | Vite `^8.3.0`, `@vitejs/plugin-react`, Tailwind CSS `^4.3.3` (`@tailwindcss/vite`) |
| **Animation & 3D** | GSAP `^3.15.1` (`ScrollTrigger`), Motion `^12.23.24`, Lenis `^1.3.30`, Three.js `^0.187.0` |
| **Icons & Package Manager** | Lucide React `^0.546.0`, Bun (`bun.lock`) / Node.js |

---

## Project Structure

```text
.
├── index.html                  # Document shell, Marathi SEO tags, JSON-LD schema
├── metadata.json               # App name & Marathi description metadata
├── package.json                # Dependencies and npm/bun scripts
├── bun.lock                    # Frozen dependency lockfile for CI builds
├── tsconfig.json               # TypeScript compiler options
├── vite.config.ts              # Vite + React + Tailwind config & asset copy hook
├── public/
│   ├── fonts/                  # Local Marathi TTF fonts (Inknut Antiqua, Gotu, Kalam)
│   ├── robots.txt              # Crawler policy
│   └── sitemap.xml             # Static route index
└── src/
    ├── App.tsx                 # BrowserRouter, lazy route splitting, shell layout
    ├── main.tsx                # React root mount
    ├── index.css               # @font-face declarations, Tailwind theme tokens, utilities
    ├── components/             # Header, Footer, FullScreenMenu, OpeningAnimation,
    │                           # ScrollTimeline, KineticIdentityPanels, Lightbox,
    │                           # GeometricalToolsCanvas, InteractivePrimitives, etc.
    ├── content/                # Typed CMS-ready Marathi content & governance registries
    │   ├── types.ts
    │   ├── navigation.ts
    │   ├── about.ts
    │   ├── activities.ts
    │   ├── examinations.ts
    │   ├── committee.ts
    │   ├── gallery.ts
    │   ├── announcements.ts
    │   └── contact.ts
    ├── hooks/                  # useLenis, usePageMeta, useReducedMotion
    ├── motion/                 # Motion timing tokens & Devanagari-safe reveal primitives
    ├── pages/                  # 8 route-split page components
    ├── theme/                  # Design color tokens & ScrollThemeProvider
    └── three/                  # Three.js procedural geometrical instrument builders
```

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended — matches `bun.lock` used in CI) or [Node.js](https://nodejs.org/) with `npm`

If `bun` is not installed globally on Windows, you can either install it:

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
# or via npm:
npm install -g bun
```

or run Bun commands through `npx` without a global install (for example, `npx bun install --frozen-lockfile`).

### Installation

```bash
# With Bun (recommended)
bun install --frozen-lockfile

# Without global Bun (uses npx)
npx bun install --frozen-lockfile

# Or with npm for local Node.js development
npm install
```

> **Note:** No runtime environment variables or API keys are required to run or build the frontend. Whenever dependencies in `package.json` are changed, run `bun install` (or `npx bun install`) and commit the updated `bun.lock` so CI builds using `--frozen-lockfile` stay in sync (avoid committing a `package-lock.json` alongside `bun.lock`).

### Development Server

Starts Vite on `http://localhost:3000` (`--host=0.0.0.0`):

```bash
bun run dev
# or: npm run dev
```

### Available Scripts

| Bun | npm | Action |
| :--- | :--- | :--- |
| `bun run dev` | `npm run dev` | Start the Vite development server on port `3000` |
| `bun run lint` | `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `bun run build` | `npm run build` | Create a production bundle in `dist/` (`vite build`) |
| `bun run preview` | `npm run preview` | Preview the production build locally (`vite preview`) |
| `bun run clean` | `npm run clean` | Remove build artifacts (`rm -rf dist server.js`) |

---

## Content Updates & Maintenance

All site copy and institutional records are centralized in [src/content/](src/content/) so updates do not require editing page components:

- **Organization Name & Route Metadata:** [src/content/navigation.ts](src/content/navigation.ts)
- **Homepage & About Copy:** [src/content/about.ts](src/content/about.ts)
- **Executive Committee:** [src/content/committee.ts](src/content/committee.ts)
- **Announcements & Circulars:** [src/content/announcements.ts](src/content/announcements.ts)
- **Activities & Programmes:** [src/content/activities.ts](src/content/activities.ts)
- **Examinations & Documents:** [src/content/examinations.ts](src/content/examinations.ts)
- **Gallery Photography:** [src/content/gallery.ts](src/content/gallery.ts)
- **Contact Information:** [src/content/contact.ts](src/content/contact.ts)

To publish a pending Pune-level record (such as local notices, exam PDFs, or office contact details), update the record with verified information and set `status: 'verified'`.

---

## Deployment

`bun run build` outputs a static single-page application into `dist/`:

- **Install Command:** `bun install --frozen-lockfile`
- **Build Command:** `bun run build`
- **Build Output Directory:** `dist`
- **SPA Routing:** Ensure your hosting provider (such as Cloudflare Pages) falls back to `index.html` for client-side routes (`/about`, `/activities`, `/examinations`, `/committee`, `/gallery`, `/news`, `/contact`).
