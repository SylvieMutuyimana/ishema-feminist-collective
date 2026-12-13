# Staff editing and local website review

## Current result

The website is not yet an independent download. Some content is in its source files, but the editable collections and staff sign-in depend on Lovable Cloud. Installing the existing repository does not include the live database records or make staff editing work offline.

## What staff can currently edit

| Content | Current storage | Staff editing |
| --- | --- | --- |
| Stories and article text | Online database | Add, edit, delete, publish or keep draft |
| Events | Online database | Add, edit, delete, publish or keep draft |
| Resources | Online database | Add, edit, delete; paste a document link |
| Opportunities | Online database | Add, edit, delete |
| Featured social posts | Online database | Add, edit, delete links and captions |
| Contact enquiries | Online database | Read and delete in the staff inbox |
| Login activity | Online database | Read in staff area |
| Home page wording | Mostly page source files | No general wording editor |
| About, values and team | Page source files | No staff editor |
| Work overview and six focus areas | Source content and page files | No staff editor |
| Page headings, introductions, empty states and button labels | Page files | No staff editor |
| Header, menu, footer and shared closing banner | Shared source files | No staff editor |
| Contact details, social account details and donation wording | Source files | No staff editor |
| Pictures | Existing artwork and a hosted logo asset reference | No staff picture upload |

The staff dashboard shares the site's outer header, footer, typeface and colours, but its content uses lists and forms rather than showing the actual pages with editable wording and pictures.

## Evidence in the repository

- `src/lib/public.functions.ts` reads the live content collections from the online database.
- `src/lib/staff.functions.ts` saves those collections and checks the online staff role.
- `src/routes/auth.tsx` uses online sign-in and password reset.
- `src/routes/_authenticated/staff.tsx` manages collections, not whole website pages.
- `src/components/staff/StaffEditors.tsx` offers artwork style choices and document URLs, not picture uploads.
- `src/routes/index.tsx` combines database-fed stories/social posts with fixed homepage wording.
- `src/lib/content.ts` contains fixed focus areas, regions and sample collections; the samples are not a complete export of the current live records.
- `src/components/site/Layout.tsx` contains fixed header/footer wording and uses a logo asset pointer.
- `src/assets/ifc_logo.jpg.asset.json` is a pointer to an asset served by the hosting platform, not the image bytes in the repository.
- `src/routes/__root.tsx` loads Satoshi from an external font service.
- `src/components/site/InstagramPreview.tsx` embeds Instagram; live social previews necessarily need an internet connection.

## Required outcome

1. Preserve the public site's design and privacy protections.
2. Give staff a view of the actual website with controls for editing wording and adding or replacing pictures.
3. Include page content, collections, artwork, logo, fonts and uploaded media in the downloadable project.
4. Store local changes durably, so restarting the website does not lose edits.
5. Provide independent local staff sign-in; never put a plain-text staff password in public files or the source repository.
6. Document installation, first staff-account setup, startup, backups and restoring content.
7. Verify the downloaded site without an online content or sign-in service, then edit text/upload a picture and verify both survive a restart.

## Decision needed before replacement

Choose between preserving the current live website alongside an independent local edition, or replacing the online services entirely for operation on your computer or your own server. The current Lovable hosting cannot durably save edits into the deployed source files, so replacing the online storage with local files changes where staff editing can run.

Live Instagram feeds, sending email, and processing card donations remain internet-connected activities; a local edition should not claim those work offline. Social links can remain available without being necessary to view or edit the website.

No application behaviour, database records, or access rules were changed during this review.