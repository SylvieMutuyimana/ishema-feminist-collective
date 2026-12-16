# Ishema Feminist Collective — self-contained website

The public website and staff editor run on your computer or your own server. **Core viewing, staff sign-in, content editing, pictures and the contact inbox do not require an online database, identity service or media host.**

Contact: `info@ishemafeministcollective.org`.
Official accounts: Instagram, Facebook and TikTok `@ishema_feminist`; LinkedIn `https://www.linkedin.com/company/141793966/`.

## 1. Install and run

### Windows: double-click startup (new)

Keep the full repository in a writable local folder. Windows 10 version 1809 or later / Windows 11 is required for Bun. Double-click **`Edit the Website.cmd`** at the root. Choose **1. Edit the website**, **2. View the website**, or **3. Exit**. Exit does not install anything or start servers.

For Edit or View, the launcher checks Node.js 22+, Bun 1.x and essential installed packages. Each missing installation has a separate **y/N permission prompt**. Declining stops startup without deleting content; any prerequisites already installed remain installed. Node is downloaded from the official `nodejs.org` release directory; its SHA-256 checksum and Windows signature are checked before running the installer. Bun uses its official PowerShell installer. Dependency installation uses `bun install --frozen-lockfile`. It does not reinstall valid detected tools or packages. If Windows requests administrator approval or a restart, follow that request and reopen the launcher.

Only when no local staff account exists, Edit offers the existing account setup. It never resets an account during startup. Enter passwords only through the existing setup/sign-in interfaces, not launcher prompts. The browser opens `http://127.0.0.1:8080/auth` for Edit, or `http://127.0.0.1:8080/` for View. Keep the separate server window open.

Save your work, then double-click **`Stop Editing.cmd`**. It verifies the tracked launcher PID, creation time, project folder and random launch identity; requests shutdown through its stop marker; and only if necessary terminates that verified process tree. It never kills every Node/Bun process, guesses ownership from an occupied port, or deletes saved content. A site started manually is not owned by this launcher: stop that site with Ctrl+C in its terminal.

Runtime tracking lives in ignored `data/launcher/`, even if active content uses `LOCAL_DATA_DIR`. Do not delete this tracking while the launcher is running. One launcher instance per project is supported.

### Manual startup (existing)

Install **Node.js 22 or later** and **Bun 1.x**. An internet connection is needed once to install packages. After installation, local operation does not require an internet connection. Start from the repository root:

```sh
bun install
bun run staff:setup
bun run dev
```

Run `bun run staff:setup` only for first-time account creation or intentional owner recovery, not on every startup. If an account already exists, the command requires typing `REPLACE`; any other answer cancels without changing it. The setup command asks for your staff email and a new password of at least eight characters. The password input is hidden. Use the organisation email above if desired. No account is created automatically, and the old hosted account/password is not copied into this edition.

Open the local URL printed by Vite (normally `http://127.0.0.1:5173`, or port 8080 inside the Lovable editor). Visit `/auth` to sign in, then `/staff` to manage collections or open any public page to edit the website itself.

`bun run dev` starts both the local file service (port 8787) and Vite. Do not use `vite dev` alone: staff saving and contact enquiries require the local file service.

### Commands

| Command | Purpose |
| --- | --- |
| `bun install` | Install all packages from the root package manifest/lockfile |
| `bun run staff:setup` | Create or replace the local staff account; signs out old sessions |
| `bun run dev` | Run local file storage and the website together |
| `bun run build` | Existing preview/self-hosted build |
| `bun run build:public` | Independent public static build for Vercel, output `dist/static/` |
| `bun run start` | Serve the built site, local content and media on port 8787 |
| `bun run test:local` | Test local authentication/persistence and confirmed public-only publishing |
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
- **Publish Website (new):** review and explicitly confirm a batch of approved public content for GitHub/Vercel; see section 11.
- **Sign out icon:** end the session.

Text edits are scoped to the current page. The same original wording appearing several times on that page changes together. Header, menu and footer wording uses a shared scope across all pages. Link captions can be changed visually; link destinations remain defined in source. Form input values, filters and other interactive application state are not page-copy fields. Picture positions are tied to the existing page structure; after structural source changes, review saved picture positions.

### Collections and inbox at `/staff`

- Stories: title, URL slug, category, date label, artwork style, summary, article text and published/draft status.
- Events: title, kind, date, upcoming/past status, colour, description and published/draft status.
- Resources: title, type, format label, colour, description and download link. **New:** upload a PDF or supported image using **Upload resource document or image**; save the resource before publishing.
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

`public/media/` (new) contains only media referenced by the approved public snapshot after publication. These files become public on GitHub and Vercel. Unused local uploads are not copied.

`data/` is intentionally excluded from Git: it contains private enquiries and credentials. It still belongs to your local website folder and **must be backed up separately**. The initial seed under `src/data/` is included in the repository.

## 4. Passwords and recovery

Never add a plain-text password to this README, source code or a downloadable public archive. Passwords are salted and hashed with scrypt. Session cookies are HttpOnly and SameSite=Strict; the file contains hashed references rather than raw session tokens. Sessions last eight hours. Repeated incorrect sign-ins are limited by the running service.

- To change your password while signed in, use `/reset-password` or the dashboard's **Change password** link. Enter the current password and the new password twice.
- If you forget it, stop the local website, back up `data/private.json`, run `bun run staff:setup` on the machine hosting the site, explicitly type `REPLACE`, and choose a new password. This changes only the account and clears sessions; content, enquiries and login history remain. This requires access to that machine, not email recovery.
- No public sign-up endpoint exists.
- Advanced automated setup can supply `LOCAL_STAFF_EMAIL` and `LOCAL_STAFF_PASSWORD` to the setup process. These are secrets; do not put them in committed configuration or print them.

## 5. Backup, restore and move to another machine

For a complete backup, stop the site and copy:

1. The project source (including `src/data/site-content.json` and `public/`).
2. The entire active `data/` folder, including `content.json`, `media/` and `private.json`.

Keep the full backup private: it contains staff account hashes and enquiries. Do not distribute `private.json` publicly. The dashboard JSON download includes content and picture paths, **not picture bytes or private records**. Keep `data/media/` alongside that JSON if backing up content only.

Restore by placing the saved `data/` folder at the root of the installed project before starting it. Moving a populated `content.json` into another installation does not carry pictures unless `media/` is also copied. Do not delete `data/` during updates. If no active file exists, the starter file is copied once; subsequent restarts retain existing edits.

`LOCAL_DATA_DIR` can specify another persistent storage directory. The same setting must be supplied to development/start/setup commands and inherited by the Windows launcher. Use an absolute directory **outside the Git checkout** for custom data. Never place it under `public/`, `src/`, `dist/`, or another tracked directory. Back it up separately; the clean source ZIP is not a private-data backup. The default is the root `data/` directory. Use a single running service per data directory; do not run independent processes writing the same files.

## 6. Your own production server

```sh
bun install
bun run staff:setup
bun run build
bun run start
```

The production service serves the generated SPA shell and assets from `.output/public`, `dist/client` or `dist`, along with local content and media. Refreshes on public paths fall back to the SPA shell. Content edits do not need rebuilding; structural source changes do.

By default it listens only on `127.0.0.1:8787`. Put a trusted HTTPS reverse proxy in front for public access. Set `LOCAL_HOST` to change binding and `LOCAL_API_PORT` to change the service port. Forward `Host`/`X-Forwarded-Host` and `X-Forwarded-Proto: https` consistently through a trusted proxy. Keep the content directory outside the web server's static public root. Use a persistent disk, restrict file access to the service account, and schedule private backups. Do not expose Vite's development server as a production website.

**Static Vercel/GitHub deployment (new) is covered in section 11.** It publishes only the approved snapshot and assets, not the writable local service. Lovable hosting also cannot run that standalone persistent file service. Without that service, public pages display the bundled content snapshot instead of going blank, but staff saves and the contact inbox are unavailable. Use your computer for staff editing and local enquiries, or a server capable of running the supplied Node service for the complete writable website. The Vercel public copy cannot accept local staff saves or collect contact submissions; email links and social destinations remain available. Existing historical online data is not deleted by this code change; the new website no longer reads or writes it.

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
| `Edit the Website.cmd`, `Stop Editing.cmd` | New double-click Windows entry points |
| `scripts/launcher.ps1`, `scripts/run-site.ps1`, `scripts/stop-launcher.ps1` | New consent-based installation, tracked startup and isolated shutdown |
| `scripts/local-publish.mjs` | New public snapshot/media validation and confirmed local GitHub publication |
| `scripts/local-publish.test.mjs` | New publication safety, no-op, conflict and retry tests |
| `vite.portable.config.ts` | New independent TanStack/Vite/Nitro build configuration; no hosted account required |
| `scripts/prepare-static.mjs` | New static output preparation and SPA entry creation |
| `vercel.json` | New Vercel build/install/output settings and public-page rewrites |
| `data/publication.json` | New local publication receipt; commit hash, content digest and push status only |
| `data/launcher/` | New ignored Windows process identity and shutdown markers |
| `public/media/` | New approved public uploaded assets |
| `dist/static/` | Generated public static deployment; excluded from Git with `dist/` |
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
| `src/components/staff/StaffEditors.tsx` | Collection forms and resource file upload |
| `src/components/staff/PublishWebsite.tsx` | New shared publication review, explicit push confirmation, progress and errors |
| `src/components/site/Layout.tsx` | Header, menu, footer, logo and shared page heading |
| `src/components/site/AboutSubnav.tsx` | About/Team navigation |
| `src/components/site/Art.tsx`, `Arches.tsx` | Original custom graphics |
| `src/components/site/Reveal.tsx`, `FinalCta.tsx` | Animation wrappers and closing banner |
| `src/components/site/InstagramPreview.tsx`, `SocialIcon.tsx` | Local social artwork and social icons/links |
| `src/components/ui/` | Reusable buttons, dialogs and other existing design controls |
| `src/test/` | Application tests and test setup |
| `src/integrations/supabase/` | Historical generated integration files; local runtime does not use their clients/auth, and shared types remain compile-time only |

## 10. Verification and limits

The current local suite has 27 passing tests covering sign-in/out, password change, existing-account preservation, story add/edit/delete, wording/picture/enquiry persistence through restart, public draft/private-data filtering, cross-site refusal and script-upload rejection, plus publishing authentication, confirmation, public-media copying, missing assets, no-op, conflict rejection, concurrent publication and safe failure retries. Publishing tests inject Git/build operations; they do not push to a real remote. Existing routing/social-account tests remain in place. Existing earlier browser checks covered page editing and image persistence. For this update, browser checks used a temporary local account and exercised the publication review, Cancel without pushing, and digest-bound confirmation with a simulated GitHub response; no real push was performed. The independent static build also rendered Home and Stories without the local service and without uncaught browser errors. An isolated clean production build with a changed story title confirmed the new approved snapshot is included in the public JavaScript and private local files are absent. Six existing application tests pass.

The production static-file path must also be checked on the target server after building there. This edition has one local staff account and uses single-process file writes, not a multi-server collaborative database. Avoid simultaneous edits to the same field; the last completed save wins. Existing resources contain document placeholders without actual PDFs; upload real documents or provide real links when available.


## 11. Save locally, then publish to GitHub and Vercel (new)

### Short staff guide: Open → Log in → Edit → Save → Publish → Stop

1. **Open:** double-click `Edit the Website.cmd`; select Edit.
2. **Log in:** enter your existing staff email/password in the browser.
3. **Edit:** use `/staff` for collections, or **Edit the website** for wording/pictures on the existing public layouts.
4. **Save:** click Save in each editor. Changes are saved locally and can be reviewed before publication. Saving an individual edit does **not** commit, push, deploy or contact GitHub.
5. **Publish:** click **Publish Website** in the dashboard or public-page staff bar. Read the public-content notice. Cancel keeps everything local. Click **Confirm & push to GitHub** only when you approve that content and its referenced files for the configured repository and public website.
6. **Check:** successful push means GitHub received the commit. **Deployment pending** does not mean the site is live. Check that commit in Vercel's Deployments page; after Ready, open the production domain and verify the changed pages/files.
7. **Stop:** finish saves, wait for any publication request to complete, then use `Stop Editing.cmd`. Stopping does not roll back saved changes.

The application reuses its existing content store, staff session, dashboard, visual editor and upload endpoint. The publication action and Windows launchers are new; authentication/storage have not been replaced.

### What publication actually does

`GET /api/local/publish-status` reports readiness; `POST /api/local/publish` requires an existing staff session, same-origin request, explicit `confirm: true` and the content/media digest reviewed by staff. The trusted local Node service performs all Git operations. No GitHub credential is sent to browser code.

On confirmation it validates collections and page overrides, filters draft stories/events and draft-article overrides, and checks referenced uploaded files exist. It compares approved content with `src/data/site-content.json` and approved asset bytes with `public/media/`. Only referenced images/PDFs are copied there; stable `/media/<filename>` links continue to work. Previously published unused generated media is removed from the public copy, not from local `data/media/`. Do not put unrelated manually maintained files in `public/media/`.

It checks the existing checkout/branch/upstream, rejects unrelated working/staged changes and tracked private data, and fetches the configured GitHub branch **only after confirmation**. If the remote is newer or the local branch has unrelated unpublished commits, it stops without merging, resetting or force-pushing. It prepares the public snapshot/assets, runs `bun run build:public`, then stages only the snapshot and generated approved media. One batch becomes one publication commit and a normal push to the existing upstream. No changed content means no commit/push/deployment.

The private active content file is never replaced by publication. Password hashes, sessions, enquiries, login history and unpublished stories/events never enter the public snapshot. **Public page wording and files you approve are public**; do not include sensitive information there. Already published Git history/assets are not erased by a later deletion.

A failed push leaves a local receipt in `data/publication.json` and can retry the same commit rather than creating a duplicate. If you edit again after a failed push, ask the owner to reconcile the pending commit first. A failed build leaves prepared public files for a later retry, while `data/content.json` and private files remain safe. If commit hooks/identity fail after staging, the owner must resolve the staged publication before retrying; unrelated staged changes are never silently cleared.

### One-time owner configuration: GitHub and Vercel

The owner, not regular staff, needs to:

- Install Git for Windows from `https://git-scm.com/downloads/win`, and open this project as a real **GitHub clone**, not an extracted ZIP. A ZIP can run/edit locally but lacks Git history/upstream for publication.
- Configure Git author name/email and the existing local branch to track the intended GitHub branch. The application reads `branch.<current>.remote` and `branch.<current>.merge`; it does not choose a branch or change remotes. HTTPS `https://github.com/OWNER/REPOSITORY.git` or SSH `git@github.com:OWNER/REPOSITORY.git` is supported. Use Git Credential Manager or SSH keys on the local computer, not credentials embedded in URLs, React code or committed files. Noninteractive Git access must already work.
- Keep the checkout clean except for publication-managed `src/data/site-content.json` / `public/media/` changes. Save source changes separately before staff publication. Ensure root `/data/` remains ignored and `src/data/site-content.json` remains tracked. Keep custom `LOCAL_DATA_DIR` outside the checkout.
- Connect this repository to a Vercel project and select the intended **Production Branch**. Publication to another connected branch may create a preview, not update production.
- Use the root `vercel.json`: framework **Other**, install `bun install --frozen-lockfile`, build `bun run build:public`, output `dist/static`, Node.js 22+. Keep the repository root as Vercel's root directory. The standalone `vite.portable.config.ts` uses installed packages directly and does not require a Lovable account.
- Set custom domains in the Vercel project and complete their DNS configuration separately. No remote/domain is changed by the staff button.

This workspace currently has platform-managed remotes, not a verified owner GitHub upstream. No real GitHub push, Vercel project integration, custom-domain migration or production deployment was performed here.

**Deployment verification:** no Vercel API polling or token support is implemented. The app deliberately reports **Deployment pending** after a push and displays the commit hash; verify it manually in Vercel. No extra Vercel secret is required for this workflow. GitHub integration/deployment availability depends on the owner's service configuration.

Vercel serves static approved content/assets only. It does not run `scripts/local-server.mjs`, store sessions/private messages, or accept staff uploads/saves. The public Contact form cannot deliver enquiries on this static edition; visitors can use the displayed email address/mail links. Automatic email delivery and login-alert emails remain unimplemented.

Owner deployment references: [Vercel configuration](https://vercel.com/docs/project-configuration/vercel-json), [Vercel build settings](https://vercel.com/docs/builds/configure-a-build), [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite), [official Node download](https://nodejs.org/en/download), [official Bun installation](https://bun.com/docs/installation).

## 12. Security, data protection and troubleshooting

### Security and backups

Existing controls remain: scrypt password hashing, hashed session tokens, HttpOnly/SameSite=Strict cookies, eight-hour sessions, login rate limits, validated staff writes, same-origin checks, public/draft filtering, bounded uploads with supported file signatures, and nosniff/sandbox headers for served uploads. Owner setup now requires explicit confirmation to replace an existing account. The application has one staff account; no public registration or email password-reset service exists.

New controls include digest-bound publication approval, server-only Git operations, GitHub-only upstream validation, no force-push/automatic merge, strict publication file selection, private-data exclusions, a single active publication, and verified launcher-process shutdown. Do not expose the local development service to the internet. Restrict filesystem access, secure the Windows user account, use disk encryption and private backups, and never commit backup copies of private files. Deleting an enquiry in the inbox does not remove it from older backups; manage backup retention according to your organisation's needs. These controls are not a certification or a substitute for a full security audit.

Back up the active content/media/private directory and project source before account recovery, major source updates or machine moves. `data/publication.json` and `data/launcher/` are operational state, not credentials; do not restore stale launcher state on a different computer. Keep the publication receipt with the corresponding checkout if retrying an interrupted push. Published public assets are available in `public/media/`, but that is not a complete local upload backup. No installation/start/stop/publish action intentionally deletes or resets private content.

### Troubleshooting

| Problem | What to do |
| --- | --- |
| Windows blocks the `.cmd` or PowerShell launcher | Confirm the downloaded source is trusted, extract it fully, and use a writable folder. Organisation device policy may block scripts; use the documented manual commands or have the device administrator approve the trusted launcher. Do not disable global security policy. |
| Node installation cancelled, signature/checksum failure, or missing permissions | Installation stops. Check internet access and install Node.js 22+ from the official download page. Reopen the launcher after any requested restart. Existing content is untouched. |
| Bun not found after installation | Close/reopen the launcher; confirm Bun 1.x and the user `.bun\bin` PATH using the official installation instructions. |
| Dependency installation fails | Check network/disk access and run `bun install --frozen-lockfile` from the project root. Do not delete `data/`; if the lockfile/manifests disagree, ask the owner to fix the source package versions. |
| Installation declined | Startup ends. No application runs; already completed prerequisite installations stay installed. Reopen later if desired. |
| Port 8080 or 8787 already occupied | Use Stop Editing for this launcher-owned site. Never terminate unrelated applications. Advanced users can set `LOCAL_WEB_PORT` / `LOCAL_API_PORT` in the launcher's environment; Vite forwards to the same `LOCAL_API_PORT`. |
| No configured staff account | Edit offers `bun run staff:setup` once. View works without an account. Never reset an existing account as a startup workaround. |
| Incorrect login or too many attempts | Check the local account email/password, not an old hosted account. Wait 15 minutes after rate limiting. For forgotten passwords, stop, back up and use owner setup with `REPLACE`. |
| Content appears missing after restart | Check the same absolute `LOCAL_DATA_DIR` is used. Do not delete/reseed files. Restore the complete saved content and media folder from a private backup if needed. |
| Staff saves say to start the local website | Open the local URL via the launcher or `bun run dev`, not the static Vercel/hosted preview. Both the local file service and Vite must be running. |
| Publish reports missing GitHub/upstream | Use a real GitHub clone, configured tracking branch and local credentials. ZIP downloads cannot push. Platform-managed remotes are not a substitute for the owner's GitHub upstream. |
| Unrelated files/staged changes or tracked private data block publication | The owner must resolve the checkout safely. Do not bypass the check, force-add private data or clear unrelated work. Private backups and generated custom data must stay outside tracked folders. |
| GitHub has newer changes | Ask the owner to reconcile source/remote changes. Publishing never force-pushes or overwrites remote commits; local staff edits remain safe. |
| Publish/build/push fails | Local saves remain safe. Check Git identity, GitHub credentials/network, and run `bun run build:public` to inspect build errors. Retry a pending failed push before making a new publication; resolve staged commit failures through the owner. Never delete `data/` to repair publishing. |
| Missing picture/document during publication | Upload that file again and save its resource/picture field. Referenced files must exist in the active media directory. Only PNG/JPEG/WebP/GIF/PDF are accepted; maximum upload size is 12 MiB. |
| Nothing changed | No commit/push/deployment is triggered. Save an approved public change first; draft-only changes are not published. |
| GitHub push succeeded but site is old | Check the displayed commit in Vercel, its build logs, repository and Production Branch. Wait for a Ready deployment, then verify the production domain. The app never reports the site live on push alone. |
| Deep links fail on Vercel | Use the included `vercel.json` and `dist/static` output; public page requests need its SPA rewrite, while `/assets/`, `/media/`, `/fonts/` and `/api/` are excluded. |
| Upload works locally but not in production | Save its page/resource reference, publish, verify the referenced file is in `public/media/` in the commit, and check Vercel deployed that commit. Local unused uploads are deliberately not published. |
| Stop Editing refuses process ownership or reports no tracked website | It will not stop unrelated processes. Use Ctrl+C in the manually started site's terminal. If the tracked process is stale, confirm the original server is stopped before reopening the launcher. |

### Verification still required on the owner's machines

Windows fresh/existing installations, permission/cancellation paths, real Windows process-tree shutdown and unrelated-process preservation have not been executed in this Linux workspace. Real GitHub pushes and Vercel deployments have not been exercised. The PowerShell launchers and configuration must be checked on the destination Windows computer, then one approved publication checked against the intended Vercel Production Branch. Local automated tests and the independent build pass as described in section 10; do not interpret that as verification of these external environments.
