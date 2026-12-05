# GlobalTravelPlatform project handoff

This file keeps the project status and next steps with the source code so work can continue from another computer after pulling the repository.

## Project rules

- Preserve the existing GlobalTravelPlatform design, homepage structure, navigation, destination groups, and enquiry-first flow.
- Work locally; do not deploy or publish a preview unless explicitly requested.
- Keep API secrets in a local `.env.local` file. Never commit secret values.
- Do not replace the current destination planner with a different workflow.

## Current implementation

- Next.js App Router with TypeScript, React, and Tailwind CSS.
- The homepage and six destination groups are in `src/app/page.tsx` and `src/data/`.
- Destination detail routes use `src/app/destinations/[slug]/page.tsx`.
- Shared destination and regional guide data live in `src/data/` and `src/lib/destination-content.ts`.
- Supabase migrations and seed content live in `supabase/`.
- The homepage trip planner builds a suggested outline from the regional guide data.
- The existing enquiry form posts the outline, destination, dates, party preferences, contact details, and consent to `/api/enquiries`.
- `src/app/api/enquiries/route.ts` validates the request, stores it through the server-side Supabase client, and sends the existing Resend notifications when configured. This is an enquiry, not a confirmed booking.
- Destination pages include accommodation-area guidance, local experiences, and travel safety guidance.

## Phase status

- Phases 1–4: implemented in the existing project.
- Phase 5: the suggested trip outline is already connected to the existing enquiry workflow, including persistence and optional email notifications. Keep that workflow intact.
- Phase 6: still to do — review routes, images, links, responsive behavior, TypeScript, lint, and production build after the remaining planned work.

## Continue on another computer

1. Pull the latest `main` branch from GitHub.
2. Run `npm install`, then `npm run dev`.
3. If backend services are needed, copy the variable names from `.env.example` into a local `.env.local` and enter credentials privately. `.env.local` is ignored by Git.
4. Continue with Phase 6 when ready. Source code may be synced to GitHub when requested; deploy the website only when explicitly requested.

This is a concise project handoff, not a copy of the full Codex conversation history.
