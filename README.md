# Ishema Feminist Collective — self-contained website

The public website and staff editor run on your computer or your own server. **Core viewing, staff sign-in, content editing, pictures and the contact inbox do not require an online database, identity service or media host.**

Contact: `info@ishemafeministcollective.org`.
Official accounts: Instagram, Facebook and TikTok `@ishema_feminist`; LinkedIn `https://www.linkedin.com/company/141793966/`.

## 1. Install and run

Install **Node.js 22 or later** and **Bun 1.x**. An internet connection is needed once to install packages. After installation, local operation does not require an internet connection. Start from the repository root:

```sh
bun install
bun run staff:setup
bun run dev
```

The setup command asks for your staff email and a new password of at least eight characters. The password input is hidden. Use the organisation email above if desired. No account is created automatically, and the old hosted account/password is not copied into this edition.

Open the local URL printed by Vite (normally `http://127.0.0.1:5173`, or port 8080 inside the Lovable editor). Visit `/auth` to sign in, then `/staff` to manage collections or open any public page to edit the website itself.

`bun run dev` starts both the local file service (port 8787) and Vite. Do not use `vite dev` alone: staff saving and contact enquiries require the local file service.

### Commands

| Command | Purpose |
| --- | --- |
| `bun install` | Install all packages from the root package manifest/lockfile |
| `bun run staff:setup` | Create or replace the local staff account; signs out old sessions |
| `bun run dev` | Run local file storage and the website together |
| `bun run build` | Create the production SPA and assets |
| `bun run start` | Serve the built site, local content and media on port 8787 |
| `bun run test:local` | Test permissions, local persistence, pictures and enquiries |
| `bun run test -- --maxWorkers=2` | Run application tests |
| `bun run lint` | Check repository lint rules |
| `bun run format` | Format source files |
| `bun run source:zip` | Create a clean downloadable source ZIP under `/tmp` |

## 2. How staff edit

### Actual website pages

Sign in and open the Home, About, Team, Work, Stories, Resources, Events, Opportunities, Visibility, Contact or Donate page. The same header, footer, typography, graphics and public layout remain visible. A staff bar appears at the bottom:

- **View:** normal page navigation.
- **Edit words:** click a word/paragraph, change its text and save. A heading with differently styled words contains multiple editable pieces; click each piece independently.
- **Pictures:** click existing artwork or a picture, upload a PNG, JPEG, WebP or GIF, and save. The upload stays in your local files. This replaces an existing visual position; it does not add arbitrary new page sections.
- **Restore original:** remove that specific override.
- **Download icon:** download the public content JSON (this is not a full media/private-data backup).
- **Sign out icon:** end the session.

Text edits are scoped to the current page. The same original wording appearing several times on that page changes together. Header, menu and footer wording uses a shared scope across all pages. Link captions can be changed visually; link destinations remain defined in source. Form input values, filters and other interactive application state are not page-copy fields. Picture positions are tied to the existing page structure; after structural source changes, review saved picture positions.

### Collections and inbox at `/staff`

- Stories: title, URL slug, category, date label, artwork style, summary, article text and published/draft status.
- Events: title, kind, date, upcoming/past status, colour, description and published/draft status.
- Resources: title, type, format label, colour, description and download link.
- Opportunities: title, type, deadline, open status, details and application link.
- Social posts: official post link and caption.
- Messages: incoming enquiries, name, email and text; read/delete locally.
- Login IPs: local sign-in history and time. Behind a reverse proxy the recorded socket address can be the proxy address rather than the original visitor.

Use collection forms to add/delete items or change filterable fields. Use page editing for displayed page wording and replacing graphics. Public content responses omit unpublished stories/events. Private messages, sessions and staff credentials are never returned by the public content endpoint.

## 3. Files containing the website

| File/folder | Contents |
| --- | --- |
| `src/data/site-content.json` | Included starting collections and default public wording captured from every current public page plus the shared header/footer/menu |
| `data/content.json` | Active content file, created on first run; collections and page text/picture overrides |
| `data/media/` | Uploaded pictures/documents, served at `/media/<filename>` |
| `data/private.json` | Private staff password hash, hashed session references, enquiries and login history |
| `public/ishema-logo.jpg` | Actual local logo bytes, not an external asset reference |
| `public/fonts/` | Satoshi font files and their local stylesheet |
| `src/components/site/Art.tsx` | Original custom graphic artwork, included in source |
| `src/styles.css` | Styling, semantic colour tokens, typography and editing outlines |
| `src/routes/*.tsx` | Public page layouts and original default copy; runtime overrides are applied from the content file |
| `src/lib/content.ts` | Original focus-area content, regions, artwork indices and sample definitions |
| `src/lib/social.ts` | Official social destinations and safe-link/date helpers |

Everything needed for local core use is included in source or created inside `data/`. There is no separate database software to install. Local JSON files provide the persistent content store. Default copy remains in page source for layout rendering and in the included content file; staff overrides are the active saved values. This is not a system that rewrites React source every time staff save.

`data/` is intentionally excluded from Git: it contains private enquiries and credentials. It still belongs to your local website folder and **must be backed up separately**. The initial seed under `src/data/` is included in the repository.

## 4. Passwords and recovery

Never add a plain-text password to this README, source code or a downloadable public archive. Passwords are salted and hashed with scrypt. Session cookies are HttpOnly and SameSite=Strict; the file contains hashed references rather than raw session tokens. Sessions last eight hours. Repeated incorrect sign-ins are limited by the running service.

- To change your password while signed in, use `/reset-password` or the dashboard's **Change password** link. Enter the current password and the new password twice.
- If you forget it, stop the local website, run `bun run staff:setup` on the machine hosting the site, and choose a new password. This requires access to that machine, not email recovery.
- No public sign-up endpoint exists.
- Advanced automated setup can supply `LOCAL_STAFF_EMAIL` and `LOCAL_STAFF_PASSWORD` to the setup process. These are secrets; do not put them in committed configuration or print them.

## 5. Backup, restore and move to another machine

For a complete backup, stop the site and copy:

1. The project source (including `src/data/site-content.json` and `public/`).
2. The entire active `data/` folder, including `content.json`, `media/` and `private.json`.

Keep the full backup private: it contains staff account hashes and enquiries. Do not distribute `private.json` publicly. The dashboard JSON download includes content and picture paths, **not picture bytes or private records**. Keep `data/media/` alongside that JSON if backing up content only.

Restore by placing the saved `data/` folder at the root of the installed project before starting it. Moving a populated `content.json` into another installation does not carry pictures unless `media/` is also copied. Do not delete `data/` during updates. If no active file exists, the starter file is copied once; subsequent restarts retain existing edits.

`LOCAL_DATA_DIR` can specify another persistent storage directory. The same setting must be supplied to development/start/setup commands. The default is the root `data/` directory. Use a single running service per data directory; do not run independent processes writing the same files.

## 6. Your own production server

```sh
bun install
bun run staff:setup
bun run build
bun run start
```

The production service serves the generated SPA shell and assets from `.output/public`, `dist/client` or `dist`, along with local content and media. Refreshes on public paths fall back to the SPA shell. Content edits do not need rebuilding; structural source changes do.

By default it listens only on `127.0.0.1:8787`. Put a trusted HTTPS reverse proxy in front for public access. Set `LOCAL_HOST` to change binding and `LOCAL_API_PORT` to change the service port. Forward `Host`/`X-Forwarded-Host` and `X-Forwarded-Proto: https` consistently through a trusted proxy. Keep the content directory outside the web server's static public root. Use a persistent disk, restrict file access to the service account, and schedule private backups. Do not expose Vite's development server as a production website.

**Lovable publishing is not the hosting solution for this local edition:** its hosted app cannot run the standalone persistent file service. Without that service, public pages display the bundled content snapshot instead of going blank, but staff saves and the contact inbox are unavailable. Use your computer or a server capable of running the supplied Node service for the complete website. Existing historical online data is not deleted by this code change; the new website no longer reads or writes it.

## 7. What still needs the internet

- Clicking social links opens the actual social websites. Automatic Instagram embeds were replaced with local artwork so viewing the website does not contact Instagram.
- Enquiries are saved in the local inbox. No automatic email delivery or login-alert email service is included. Sending an email requires your own configured mail service and an internet connection; `mailto:` links open the visitor's mail application.
- Donations retain the existing email enquiry flow. Card payment processing cannot operate offline and is not implemented here.
- Dependencies must be installed before offline use. Bundled fonts, artwork and logo do not fetch remote media.

## 8. Root file map

| Path | Purpose |
| --- | --- |
| `package.json`, `bun.lock`, `bunfig.toml` | Install manifest, dependency versions and Bun settings |
| `README.md` | Installation, staff editing, storage, security, backups and source guide |
| `vite.config.ts` | TanStack/Vite setup, SPA output and dev forwarding to the local service |
| `vitest.config.ts`, `tsconfig.json` | Tests and strict TypeScript configuration |
| `scripts/local-run.mjs` | Starts Vite and local storage together |
| `scripts/local-server.mjs` | Same-origin HTTP service: public reads, staff sign-in/saves, picture serving, inbox and built-site serving |
| `scripts/local-store.mjs` | File persistence, validation, password hashing and public draft filtering |
| `scripts/staff-setup.mjs` | Owner-only local account setup/recovery |
| `scripts/local-server.test.mjs` | Real local-service tests using temporary data directories |
| `scripts/source-zip.py` | Clean source archive generator; excludes private data and repository metadata |
| `AGENTS.md`, `roadmap.md` | Architecture rules and task checklist |
| `components.json` | Existing design-component generator settings |
| `eslint.config.js`, `.prettierrc`, `.prettierignore` | Lint/format settings |
| `.gitignore` | Excludes dependencies, generated builds and private local data |
| `init`, `.env`, `drizzle/`, `supabase/` | Historical platform/bootstrap/database files; not required for local core storage/auth and not invoked by local startup |

## 9. Routes and supporting files

| File | Page or purpose |
| --- | --- |
| `src/routes/__root.tsx` | Shared header/footer, local font links, notifications and website editor wrapper |
| `src/routes/index.tsx` | Home |
| `src/routes/about.tsx` | Story, mission, vision, values and objectives |
| `src/routes/about_.team.tsx` | Team and founders by initials |
| `src/routes/work.index.tsx` | Work overview |
| `src/routes/work.$slug.tsx` | Six focus-area detail pages |
| `src/routes/stories.index.tsx`, `src/routes/stories.$slug.tsx` | Story list and individual articles |
| `src/routes/resources.tsx` | Resources |
| `src/routes/events.tsx` | Events |
| `src/routes/opportunities.tsx` | Opportunities |
| `src/routes/visibility.tsx` | Online visibility and official account links |
| `src/routes/contact.tsx` | Local enquiry form and contact details |
| `src/routes/donate.tsx` | Donation enquiry page |
| `src/routes/auth.tsx` | Local staff sign-in |
| `src/routes/staff.tsx` | Content/inbox dashboard; actual access enforced by the local service |
| `src/routes/reset-password.tsx` | Signed-in password change |
| `src/router.tsx`, `src/routeTree.gen.ts` | TanStack router setup and generated route map (do not edit generated map) |
| `src/start.ts`, `src/server.ts` | TanStack request/error handling; not the persistent local service |
| `src/lib/local-api.ts` | Browser calls to the same-origin local service and collection types |
| `src/lib/public.functions.ts` | Public collection queries and contact submission; no online database calls |
| `src/lib/staff.functions.ts` | Dashboard CRUD calls to local service |
| `src/components/staff/WebsiteEditor.tsx` | Staff bar, actual-page wording editor and picture replacement |
| `src/components/staff/StaffEditors.tsx` | Collection forms |
| `src/components/site/Layout.tsx` | Header, menu, footer, logo and shared page heading |
| `src/components/site/AboutSubnav.tsx` | About/Team navigation |
| `src/components/site/Art.tsx`, `Arches.tsx` | Original custom graphics |
| `src/components/site/Reveal.tsx`, `FinalCta.tsx` | Animation wrappers and closing banner |
| `src/components/site/InstagramPreview.tsx`, `SocialIcon.tsx` | Local social artwork and social icons/links |
| `src/components/ui/` | Reusable buttons, dialogs and other existing design controls |
| `src/test/` | Application tests and test setup |
| `src/integrations/supabase/` | Historical generated integration files; local runtime does not use their clients/auth, and shared types remain compile-time only |

## 10. Verification and limits

Local-service tests cover signed-out refusal, saved wording/picture/enquiry persistence through restart, public draft/private-data filtering, cross-site refusal and script upload rejection. Existing routing/social-account tests remain in place. Browser verification signs in with a temporary account, edits real homepage words, replaces artwork, reloads and checks every current public page without external requests.

The production static-file path must also be checked on the target server after building there. This edition has one local staff account and uses single-process file writes, not a multi-server collaborative database. Avoid simultaneous edits to the same field; the last completed save wins. Existing resources contain document placeholders without actual PDFs; upload real documents or provide real links when available.
