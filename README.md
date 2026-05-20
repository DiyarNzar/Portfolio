# Diyar Nzar — Portfolio v2.0

> A premium, glassmorphism-styled developer portfolio built with **Next.js 16**, **React 19**, **Tailwind CSS 4**, and **Framer Motion**. Features an interactive CLI terminal, live QR code generator, scroll-responsive ECG monitor, BSOD crash simulator, and a full admin CMS — all wrapped in a high-contrast dark/light theme.

---

## ✨ Features

### 🎨 Design & UI
- **Glassmorphism Cards** — Frosted glass (`backdrop-blur-xl`) with noise texture overlays, subtle borders, and radial hover glow effects
- **Dark / Light Theme** — WCAG-compliant high-contrast text (`text-slate-900` / `dark:text-white`) with circular reveal transition powered by the View Transitions API
- **Animated Background** — Three CSS-only floating gradient blobs providing depth without JavaScript overhead
- **Responsive Layout** — Mobile-first design with breakpoints at `sm`, `md`, and `lg`
- **Google Fonts** — Inter (sans-serif) and JetBrains Mono (monospace) via `next/font` with zero layout shift

### 🖥️ Interactive Components
- **Interactive Terminal** — Full CLI with commands (`help`, `whoami`, `skills`, `projects`, `clear`). Hidden `sudo su` → `kali --init` Easter egg activates Hacker Mode with CRT scanlines, green text, and ASCII art boot sequence
- **QR Code Generator** — Live demo tool supporting URL, Text, WiFi, vCard, and Email data types. Includes color customization, error correction level controls, and client-side PNG/SVG export
- **System Vitals Widget** — Draggable ECG monitor that tracks page scroll speed as a "heart rate." Features realistic P-wave/QRS-complex/T-wave SVG paths, and a hidden MI → Flatline → Defibrillation Easter egg
- **Crash Simulator** — BSOD-style error screen triggered from the footer's "Danger Button." Includes a `fix --all` command-line recovery interface with reboot animation

### 📊 Content Sections
- **Hero** — Animated role switcher cycling through titles with Framer Motion `AnimatePresence`, status badge, profile image with fallback to initials avatar, and CTA buttons
- **About** — Education and mission cards alongside the interactive terminal
- **Bento Skills Grid** — 4-card responsive grid:
  - 🛡️ **Security** — Kali Linux, Networking (with proficiency dots)
  - 💻 **Core Stack** — Java, Flutter/Dart, Oracle DB/SQL (supports half-dot fractional levels)
  - 🤖 **AI Agent Developer** — Prompt Engineering, LLM Frameworks, Vector Databases, Agentic Workflows
  - 🔧 **Tools & Technologies** — Pill-shaped badges for VS Code, Terminal, OpenAI API, Pinecone, LLMs, Hugging Face, etc.
- **Timeline** — Career & education journey with color-coded dots, gradient vertical line, and Lucide icons. Z-indexed stacking ensures line/dots render above glassmorphism cards
- **Projects** — 2-column grid showcasing QR Code Generator and Portfolio Website with code preview windows, gradient headers, and tag badges
- **Contact** — Form with Formspree backend, inline validation, honeypot spam protection, and social link cards (GitHub, LinkedIn, Instagram, Email, Phone)

### 🔒 Security & Admin
- **Admin CMS** — Protected `/admin` dashboard for managing projects, timeline events, skills, and messages via Prisma ORM
- **Auth** — GitHub OAuth via Auth.js (NextAuth v5) with Prisma adapter. Only the configured `ADMIN_EMAIL` can sign in
- **Route Protection** — Next.js 16 `proxy.ts` convention (migrated from deprecated `middleware.ts`) checks session cookies before granting `/admin` access
- **Environment Validation** — All server env vars validated at startup via Zod. App fails fast with descriptive errors if any required key is missing

### ⚡ Performance
- **Server Components** — Page shell (`page.tsx`) is a pure Server Component. `Footer.tsx` is an RSC with `DangerButton` as a client island
- **Code Splitting** — `QrTool` and `SystemVitals` are lazy-loaded via `next/dynamic` with `<Suspense>` boundaries
- **Turbopack** — Dev server runs with `--turbopack` for sub-second HMR
- **Optimized Fonts** — Self-hosted via `next/font` with `display: swap` for zero FOUT

### ♿ Accessibility
- **High Contrast** — All text passes WCAG AA contrast ratios in both light and dark themes
- **Semantic HTML** — Proper heading hierarchy, landmark regions, and `aria-label` attributes
- **Focus Management** — `focus-visible` outlines, skip-to-content link
- **Form Labels** — All inputs have proper `htmlFor`/`id` associations (WiFi SSID, Password, Security in QR tool)
- **Reduced Motion** — `useReducedMotion` hook integration and `prefers-reduced-motion` CSS support

### 🔍 SEO
- **Metadata** — Dynamic `<title>`, `<meta description>`, and keyword tags from `siteConfig`
- **Open Graph** — Full OG tags with image, type, locale, and site name
- **Twitter Cards** — `twitter:card`, `twitter:title`, `twitter:description` meta tags
- **JSON-LD** — Structured data for search engine rich results
- **Sitemap & Robots** — Auto-generated `sitemap.xml` and `robots.txt`

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router, Turbopack) | 16.1 |
| UI Library | React | 19.0 |
| Animation | Framer Motion | 12.0 |
| Styling | Tailwind CSS + custom design tokens | 4.0 |
| Language | TypeScript | 5.7 |
| Database | PostgreSQL via Prisma ORM | Prisma 7.4 |
| Auth | Auth.js (NextAuth) + GitHub OAuth | v5 |
| Validation | Zod (env vars + CMS schemas) | 4.3 |
| QR Codes | qrcode.react | 4.2 |
| Icons | Lucide React | 0.470 |
| Forms | React Hook Form + Formspree | 7.71 |
| Deployment | Vercel | — |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** or **pnpm**
- **PostgreSQL** database (local or hosted, e.g., Neon, Supabase)

### Installation

```bash
# Clone the repo
git clone https://github.com/DiyarNzar/portfolio.git
cd portfolio

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your actual values (see table below)

# Generate Prisma client
npx prisma generate

# Push database schema (first time only)
npx prisma db push

# Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**.

### Environment Variables

All server variables are validated at startup via Zod (`src/lib/env.ts`). The app will **fail fast** with descriptive errors if any required variable is missing or invalid.

| Variable | Required | Description |
|----------|:--------:|-------------|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `AUTH_SECRET` | ✅ | Auth.js session encryption key (generate with `openssl rand -base64 32`) |
| `AUTH_GITHUB_ID` | ✅ | GitHub OAuth App client ID |
| `AUTH_GITHUB_SECRET` | ✅ | GitHub OAuth App client secret |
| `ADMIN_EMAIL` | ✅ | Email address allowed to sign in to `/admin` |
| `NEXT_PUBLIC_SITE_URL` | — | Public site URL (defaults to `https://diyarnzar.tech`) |
| `NEXT_PUBLIC_FORMSPREE_ID` | — | Formspree form endpoint ID for the contact form |
| `NEXT_PUBLIC_LINKEDIN_URL` | — | LinkedIn profile URL |

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack (HMR) |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx prisma studio` | Open Prisma database GUI |
| `npx prisma db push` | Sync schema to database |

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── admin/              # Protected admin CMS
│   │   ├── actions/        # Server Actions (projects, timeline, skills, messages)
│   │   ├── login/          # GitHub OAuth login page
│   │   ├── layout.tsx      # Admin layout
│   │   └── page.tsx        # Admin dashboard
│   ├── api/auth/           # NextAuth API route
│   ├── layout.tsx          # Root layout (fonts, metadata, providers)
│   ├── page.tsx            # Home page (Server Component shell)
│   ├── error.tsx           # Custom "Kernel Panic" error boundary
│   └── globals.css         # Design tokens, themes, animations, View Transitions
│
├── components/             # React components (18 total)
│   ├── Hero.tsx            # Landing section with animated role switcher
│   ├── About.tsx           # Education & mission cards + terminal
│   ├── BentoSkills.tsx     # 4-card bento grid (Security, Core, AI, Tools)
│   ├── Timeline.tsx        # Career & education timeline
│   ├── Projects.tsx        # Featured projects grid
│   ├── ProjectCard.tsx     # Individual project card with code preview
│   ├── QrTool.tsx          # QR code generator (lazy-loaded)
│   ├── Contact.tsx         # Contact form with Formspree
│   ├── Terminal.tsx        # Interactive CLI with hacker mode
│   ├── SystemVitals.tsx    # ECG monitor widget (lazy-loaded)
│   ├── Navigation.tsx      # Scroll-spy navigation bar
│   ├── ThemeToggle.tsx     # Dark/light toggle with View Transitions
│   ├── Footer.tsx          # Footer (React Server Component)
│   ├── CrashScreen.tsx     # BSOD crash simulator
│   ├── CrashContext.tsx    # System crash/reboot state machine
│   ├── CrashWrapper.tsx    # Visual effects during crash states
│   ├── DangerButton.tsx    # Trigger for crash simulator
│   ├── HackerModeContext.tsx # Global hacker mode state
│   ├── Providers.tsx       # Context provider wrapper
│   ├── InitialsAvatar.tsx  # Fallback avatar component
│   └── icons.tsx           # Custom SVG icons (LinkedIn)
│
├── data/
│   └── portfolio.ts        # Single source of truth for all content
│
├── lib/
│   ├── env.ts              # Zod-validated environment variables
│   ├── auth.ts             # NextAuth configuration (GitHub OAuth)
│   ├── prisma.ts           # Prisma client singleton
│   ├── require-admin.ts    # Admin authorization utility
│   ├── ecg-paths.ts        # Extracted ECG SVG path data & helpers
│   └── schemas.ts          # Zod schemas for CMS form validation
│
├── proxy.ts                # Next.js 16 route protection (replaces middleware)
└── types/                  # TypeScript type augmentations
```

---

## 🎯 Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| Server Component shell | `page.tsx` has zero client JS — all interactivity comes from client islands |
| `next/dynamic` for QrTool & SystemVitals | Reduces initial bundle; these widgets are below the fold |
| Zod env validation (`env.ts`) | Fail-fast on missing secrets instead of runtime crashes |
| `proxy.ts` over `middleware.ts` | Next.js 16 deprecated middleware in favor of the proxy convention |
| Functional state updates in Terminal | Prevents stale closure bugs when rapid commands are entered |
| ECG paths extracted to `ecg-paths.ts` | Reduces SystemVitals from 505 to ~400 lines; pure utility module |
| Footer as RSC | No client state/effects — DangerButton is already a separate client island |

---

## 📄 License

© 2026 Diyar Nzar. All rights reserved.
