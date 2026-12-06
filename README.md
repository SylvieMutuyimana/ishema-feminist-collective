# Ishema Feminist Collective — Website & Staff CMS

Official website and staff content management dashboard for **Ishema Feminist Collective**, a Rwanda-based LBQGNC feminist movement (`https://ubuzimaqueer.site`).

- **Contact email:** `info@ishemafeministcollective.org`
- **Social channels:** Instagram (`@ishema_feminist`), Facebook (`@ishema_feminist`), TikTok (`@ishema_feminist`), LinkedIn (`https://www.linkedin.com/company/141793966/`)
- **Stack:** TanStack Start v1, React 19, TypeScript (strict), Tailwind CSS v4, Radix UI (shadcn/ui), TanStack Query, Zod, Vitest, and Lovable Cloud (managed PostgreSQL database, auth, and server functions).

---

## 1. Prerequisites & Installation (Project Root)

Everything required to install dependencies and configure the workspace lives at the repository root (`package.json`, `bun.lock`, `bunfig.toml`).

### Required tools
- **Bun `1.x`** (recommended — matches `bun.lock`) or **Node.js `22+`** with **npm `10+`**
- **Git**

### Install dependencies
Run from the repository root:

```sh
bun install
```

Or with npm:

```sh
npm install
```

### Key packages installed (in `package.json`)
- **Framework & routing:** `@tanstack/react-start`, `@tanstack/react-router`, `@tanstack/react-query`, `@tanstack/router-plugin`, `react`, `react-dom`, `vite`, `nitro`, `@lovable.dev/vite-tanstack-config`
- **Styling & UI:** `tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`, `@radix-ui/react-*`, `lucide-react`, `sonner`, `class-variance-authority`, `clsx`, `tailwind-merge`
- **Forms & validation:** `zod`, `react-hook-form`, `@hookform/resolvers`
- **Backend & database tooling:** `@supabase/supabase-js`, `drizzle-orm`, `drizzle-kit`, `postgres`
- **Testing & code quality:** `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `typescript`, `eslint`, `prettier`

### Environment variables
- `.env` at the project root is **auto-managed by Lovable Cloud**. Do not edit it manually or commit private keys/passwords to Git.
- Server-side functions read backend connection settings from server environment variables; client-side code reads public `VITE_*` variables.

---

## 2. Running, Building & Testing

All scripts are defined in `package.json` and run from the repository root (substitute `npm run` for `bun run` if using npm):

| Command | What it does |
| --- | --- |
| `bun run dev` | Runs `node init && vite dev` to start the local development server with hot reload |
| `bun run build` | Runs `node init && vite build` to create a production bundle |
| `bun run build:dev` | Creates a development-mode build |
| `bun run preview` | Serves the built production bundle locally (`vite preview`) |
| `bun run test` | Runs the Vitest test suite once (`vitest run`) |
| `bun run test:watch` | Runs Vitest in interactive watch mode |
| `bun run lint` | Runs ESLint across the repository |
| `bun run format` | Formats all project files with Prettier |

### Publishing vs. live database changes
- **App code (UI, routes, server functions):** Tested in preview immediately; goes live on the public URL when you click **Publish** in Lovable.
- **Database migrations & live rows:** Apply directly to the connected Lovable Cloud database without needing a separate publish.

---

## 3. Updating Content (Staff Login & Dashboard)

Staff members manage dynamic website content through the built-in CMS without editing code.

- **Sign-in URL:** `/auth`
- **Dashboard URL:** `/staff` (protected — redirects to `/auth` if signed out)
- **Staff email:** `info@ishemafeministcollective.org`
- **Staff password:** **Intentionally omitted from this repository for security.** Never commit passwords to Git. Keep the password in your team's password manager. If you need to reset or change it, click **Forgot password?** on `/auth` to receive a recovery link that opens `/reset-password`.
- **Access control:** Public sign-ups are disabled. Only accounts with the `admin` role in `public.user_roles` (checked via `public.has_role`) can open `/staff` or mutate database records.

### What can be edited in `/staff`
1. **Stories** — Create, edit, delete stories and toggle **Published** vs **Draft** (public visitors only see published stories).
2. **Events** — Add or edit upcoming and past gatherings, dates, categories, and color tones.
3. **Resources** — Manage toolkits, guides, reports, labels, and download URLs.
4. **Opportunities** — Post or close vacancies, calls for applications, grants, and announcements.
5. **Social / IG** — Add Instagram post/reel URLs and captions featured on the Home and Online Visibility pages.
6. **Messages** — View and delete incoming Contact form submissions (`contact_submissions`). *(Automatic email forwarding to `info@ishemafeministcollective.org` requires verifying a sender domain in Lovable.)*
7. **Login IPs** — Audit log showing staff sign-in timestamps, IP addresses, and user agents (`login_events`).

### Editing static site copy & brand info
- Focus areas, brand color tones, default regions, and fallback data live in `src/lib/content.ts`.
- Social media URLs and handles live in `src/lib/social.ts`.
- Page-specific static copy (About, Team founders by initials, Donate tiers, Home copy) lives in the corresponding route files under `src/routes/`.

---

## 4. Repository Structure & File Guide

### Root files
| Path | Purpose |
| --- | --- |
| `README.md` | This guide — setup, commands, staff CMS workflow, and full repo map |
| `package.json` | Dependencies, devDependencies, and runnable scripts |
| `bun.lock` | Locked dependency tree for reproducible installs with Bun |
| `bunfig.toml` | Bun package manager settings and supply-chain guard exclusions |
| `vite.config.ts` | Vite + TanStack Start + Nitro build configuration (`@lovable.dev/vite-tanstack-config`) |
| `vitest.config.ts` | Vitest test runner configuration (`jsdom`, `@` path alias, test setup) |
| `tsconfig.json` | Strict TypeScript compiler configuration and `@/*` path alias |
| `drizzle.config.ts` | Drizzle Kit migration configuration pointing to `drizzle/migrations` |
| `components.json` | shadcn/ui component generator configuration (`new-york` style, Tailwind CSS v4) |
| `eslint.config.js` | ESLint linting rules |
| `.prettierrc` / `.prettierignore` | Prettier formatting rules and ignored paths |
| `.gitignore` | Files and build artifacts excluded from Git |
| `.env` | Auto-generated Lovable Cloud environment config *(do not edit)* |
| `init` | Project bootstrap script executed before `vite dev` / `vite build` |
| `AGENTS.md` | Project guidelines for automated coding agents |
| `roadmap.md` | Checklist of completed site milestones |
| `supabase/config.toml` | Auto-generated backend project configuration *(do not edit)* |

### Database (`drizzle/`)
| Path | Purpose |
| --- | --- |
| `drizzle/migrations/0000_cms_and_staff.sql` | Initial schema: `user_roles`, `has_role()`, staff trigger, `stories`, `events`, `resources`, `opportunities`, `instagram_posts`, `contact_submissions`, `login_events`, RLS policies, and starter rows |
| `drizzle/migrations/0001_stories_published_rls.sql` | Adds `is_published` column to `stories` and restricts public `SELECT` to published stories only |
| `drizzle/migrations/meta/` | Drizzle migration snapshots and `_journal.json` |
| `drizzle/schema.ts` | Auto-generated placeholder *(do not edit)* |

### Public assets (`public/`) & app assets (`src/assets/`)
| Path | Purpose |
| --- | --- |
| `public/favicon.png` | Site favicon |
| `public/robots.txt` | Search engine crawler directives |
| `src/assets/ifc_logo.jpg.asset.json` | Asset pointer for the Ishema Feminist Collective logo |

### Application entry & global styling (`src/`)
| Path | Purpose |
| --- | --- |
| `src/router.tsx` | Creates the TanStack Router instance and TanStack Query `QueryClient` |
| `src/start.ts` | TanStack Start middleware (`attachSupabaseAuth`, `errorMiddleware`, `csrfMiddleware`) |
| `src/server.ts` | Custom SSR server entry wrapping errors into a friendly 500 error page |
| `src/styles.css` | Tailwind CSS v4 setup, Satoshi font tokens, brand color variables (navy, purple, coral, blue, gold, orange, cream), and utility classes |
| `src/routeTree.gen.ts` | Auto-generated route tree *(regenerated by TanStack Router — do not edit)* |

### Routes (`src/routes/`)
TanStack Start uses file-based routing. Every `.tsx` file under `src/routes/` defines a URL:

| File | URL | Purpose |
| --- | --- | --- |
| `src/routes/__root.tsx` | *(root layout)* | HTML document shell, Satoshi Fontshare stylesheet, `<SiteHeader>`, `<SiteFooter>`, auth state listener, `<Toaster>`, 404 & error boundaries |
| `src/routes/index.tsx` | `/` | Home page — hero, collective introduction, focus areas, Instagram preview band, and call to action |
| `src/routes/about.tsx` | `/about` | About Ishema — founding story (2024), mission, and 8 core organizational values |
| `src/routes/about_.team.tsx` | `/about/team` | Our Team subpage — collective leadership model and founding members (listed by initials & pronouns for privacy) |
| `src/routes/work.index.tsx` | `/work` | Overview of Ishema's six focus areas |
| `src/routes/work.$slug.tsx` | `/work/:slug` | Detailed page for a single focus area |
| `src/routes/stories.index.tsx` | `/stories` | Public listing of published stories from the database with category filtering |
| `src/routes/stories.$slug.tsx` | `/stories/:slug` | Individual story reader page with related published stories |
| `src/routes/resources.tsx` | `/resources` | Public library of toolkits, guides, reports, and publications |
| `src/routes/events.tsx` | `/events` | Upcoming and past community events |
| `src/routes/opportunities.tsx` | `/opportunities` | Open and closed vacancies, calls, grants, and announcements |
| `src/routes/visibility.tsx` | `/visibility` | Online Visibility hub — official social channel cards, live Instagram embed, featured posts, recent stories, and public resources |
| `src/routes/contact.tsx` | `/contact` | Contact form (saves submissions via `submitContactFn`) plus official email and all four social links |
| `src/routes/donate.tsx` | `/donate` | Donation support tiers and contribution entry points (currently directed to `info@ishemafeministcollective.org` pending a Rwanda-compatible payment link) |
| `src/routes/auth.tsx` | `/auth` | Staff sign-in and password reset request page; logs login IP via `recordLoginFn` |
| `src/routes/reset-password.tsx` | `/reset-password` | Password recovery confirmation screen opened from reset emails |
| `src/routes/_authenticated/route.tsx` | *(auth guard)* | Client-only layout guard (`ssr: false`) that redirects unauthenticated users to `/auth` |
| `src/routes/_authenticated/staff.tsx` | `/staff` | Staff CMS dashboard with all 7 management tabs |
| `src/routes/README.md` | *(docs)* | Quick reference for TanStack file-based routing conventions |

### Site & staff components (`src/components/`)
| Path | Purpose |
| --- | --- |
| `src/components/site/Layout.tsx` | Global `SiteHeader` (logo, ticker, Contact/Donate buttons, full-screen menu overlay) and `SiteFooter` (links, socials, staff link) |
| `src/components/site/AboutSubnav.tsx` | Sub-navigation pill switching between **Who we are** (`/about`) and **Our team** (`/about/team`) |
| `src/components/site/Arches.tsx` | Signature animated SVG rainbow arches motif derived from the Ishema logo |
| `src/components/site/Art.tsx` | Custom SVG graphic compositions (variants `0`–`4`) used across pages and story cards |
| `src/components/site/FinalCta.tsx` | Shared closing call-to-action banner linking to Contact and Our Work |
| `src/components/site/InstagramPreview.tsx` | Live `@ishema_feminist` profile embed and featured Instagram post/reel grid |
| `src/components/site/Reveal.tsx` | IntersectionObserver scroll-reveal animation wrapper |
| `src/components/site/SocialIcon.tsx` | Icons for Instagram, Facebook, LinkedIn (`lucide-react`) and custom TikTok SVG glyph |
| `src/components/site/public/fonts/` | Static legacy font files *(unused by active pages; Satoshi loads via Fontshare in `__root.tsx`)* |
| `src/components/staff/StaffEditors.tsx` | Create/edit modal forms used in `/staff`: `StoryEditor`, `EventEditor`, `ResourceEditor`, `OpportunityEditor`, `SocialPostEditor` |
| `src/components/ui/*.tsx` | Reusable shadcn/ui primitives (dialogs, buttons, inputs, tabs, `sonner` toasts, etc.) |

### Libraries, server functions & backend integrations (`src/lib/`, `src/integrations/`, `src/hooks/`)
| Path | Purpose |
| --- | --- |
| `src/lib/public.functions.ts` | Public `createServerFn` readers (`getStoriesFn`, `getStoryBySlugFn`, `getEventsFn`, `getResourcesFn`, `getOpportunitiesFn`, `getSocialPostsFn`), TanStack Query option factories, and `submitContactFn` |
| `src/lib/staff.functions.ts` | Authenticated admin `createServerFn` endpoints (`getStaffStatusFn`, `recordLoginFn`, `getDashboardDataFn`, `saveStoryFn`, `saveEventFn`, `saveResourceFn`, `saveOpportunityFn`, `saveSocialPostFn`, `deleteItemFn`) |
| `src/lib/content.ts` | Static focus area definitions, color tone mappings, categories, regions, and default graphic indices |
| `src/lib/social.ts` | Official `SOCIAL_CHANNELS` array, Instagram embed URL parser (`getInstagramPostEmbedUrl`), safe URL checker, and event date badge formatter |
| `src/lib/utils.ts` | `cn()` helper combining `clsx` and `tailwind-merge` |
| `src/lib/error-capture.ts` | Server error capture helper used by `src/server.ts` |
| `src/lib/error-page.ts` | Fallback HTML renderer for unhandled 500 server errors |
| `src/lib/lovable-error-reporting.ts` | Client error reporting bridge for root error boundaries |
| `src/hooks/use-mobile.tsx` | Responsive mobile viewport detection hook |
| `src/integrations/supabase/*` | Auto-generated backend clients (`client.ts`, `client.server.ts`), auth middleware/attacher (`auth-middleware.ts`, `auth-attacher.ts`), preview auth storage, cron auth helper, and generated DB `types.ts` *(do not edit)* |

### Tests (`src/test/`)
| Path | Purpose |
| --- | --- |
| `src/test/setup.ts` | Vitest DOM setup (`@testing-library/jest-dom`, `scrollTo` and `matchMedia` shims) |
| `src/test/app-routing.test.tsx` | Verifies the router resolves `/` to a real route rather than 404 |
| `src/test/social-channels.test.ts` | Verifies all four official social accounts (Instagram, Facebook, TikTok, LinkedIn) and their HTTPS URLs |

---

## 5. Database Tables & Security Rules

All application tables live in the `public` schema with Row-Level Security (RLS) enabled:

| Table | Public access | Staff (`admin`) access |
| --- | --- | --- |
| `stories` | `SELECT` where `is_published = true` | Full read (including drafts), insert, update, delete |
| `events`, `resources`, `opportunities`, `instagram_posts` | `SELECT` | Full read, insert, update, delete |
| `contact_submissions` | `INSERT` only (validated length rules) | Read & delete |
| `login_events` | None | Authenticated users insert own login event; `admin` reads all |
| `user_roles` | None | Authenticated users read own roles; checked via `public.has_role()` |
