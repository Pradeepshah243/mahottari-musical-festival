# MMF 2026 — upgraded website

## Run locally
Install Node.js 20+; open this folder in VS Code, run `npm install`, then `npm run dev`. Open the URL Vite prints. The original content works without a backend. Navigation uses hash URLs (no extra router dependency, compatible with static hosting). Admin: `/#/admin`.

## Enable secure publishing
1. Create a Supabase project. In SQL Editor run `supabase/setup.sql` once.
2. In Authentication > Users create your administrator with a strong password. Disable public signups if not needed. Copy the user's UUID. Run `insert into public.admins(user_id) values ('YOUR-USER-UUID');` replacing the placeholder.
3. Copy `.env.example` to `.env.local`. Fill in project URL and public anon key (never service-role key). Restart Vite. For production configure the same variables at build time.
4. Open `/#/admin`, sign in, edit and publish. Public pages fetch the saved content on load. Drafts are in memory until published; reload loses drafts. Login is in memory and expires with the access token; sign in again when needed. All authorized admins have equal publishing rights. SQL policies restrict writes to authorized administrators. Do not store private information in the public content record.
5. Photos can use HTTPS URLs, existing asset filenames or uploaded JPEG/PNG/WebP up to 500 KB each (embedded in the content record, not a separate storage bucket). Team asset filenames are relative to assets/team; other filenames relative to assets. Compress photos before upload. Use only authorized images.
6. Run `npm run build`, deploy `dist/` to static hosting. Test login, denied writes for non-admin, publishing, refresh, mobile navigation and countdown before launch.

## Scope / limitations
This is an implementation draft based on the uploaded project. No live Supabase project was provisioned; npm registry access was unavailable in the authoring environment, so a Vite build and browser testing were not performed. Source syntax was checked using TypeScript transpilation. The admin supports event fields, artist/team/partner/experience records and story/mission/vision text. Dedicated media storage, audit history, granular roles, persistent drafts and full homepage/sponsor content editing are not implemented. Confirm artist statuses before publishing; Dr. Ablash Labh and Lalit Kamat were marked confirmed based on the latest planning discussion rather than the older ZIP. Missing photos use placeholders. The Himesh image is an existing poster, not a clean portrait.
