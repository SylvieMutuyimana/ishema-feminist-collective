<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Run persistent storage and staff authentication only in the standalone Node local service under `scripts/`; hosted Workers cannot durably write the project files.
- Keep public collections and page overrides in `data/content.json`, seeded from `src/data/site-content.json`; atomic file replacement preserves edits across restarts.
- Fall back to the bundled content snapshot for public reads when the local service is unavailable, so hosted/static previews render; staff writes must still surface the service error.
- Keep hashed credentials, hashed sessions, enquiries and login logs only in ignored `data/private.json`; public content responses must never include them.
- Use the existing public layouts for staff page editing and apply scoped text/media overrides without changing navigation destinations; the editor preserves the site's visual design.
- Serve local media through the local service and bundle fonts/logo under `public/`; core viewing and editing must not require an external content service.
- Keep publication in `scripts/local-publish.mjs`, behind the existing local staff session and explicit digest-bound confirmation; only validated public content and referenced media may be staged/pushed, never private files, unrelated changes, or force pushes.
- Use `vite.portable.config.ts` and `build:public` for independent static deployment to `dist/static`; keep the existing preview configuration separate so the public site does not depend on a hosted writable filesystem.
- Windows launchers track their own wrapper identity and stop marker under ignored root `data/launcher`; never identify application ownership from port occupancy alone or kill all Node processes.
