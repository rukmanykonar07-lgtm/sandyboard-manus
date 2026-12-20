# Sandyboard Website requirements

- Reuse the existing Expo Router / React Native Web application and preserve its responsive design; do not create a duplicate frontend.
- Keep the normal invite-only sign-in flow available. Show a clearly labeled “Show a demo” section with parent, teacher, and admin demo actions beneath sign-in in production web builds.
- Label demo fixtures as fictional. Demo state and edits remain local/in-memory and are never written to Supabase.
- `/admin` must remain blocked for signed-out sessions and must render the sample portal only after the explicit demo session is started. Do not present this as production admin access.
- On Admin Overview, the “Open follow-ups” control must scroll to “Needs attention”; use smooth motion unless the user prefers reduced motion.
- The Faculty workspace has four clear tabs, responsive layouts, and usable dialogs; all faculty, attendance, diary, and salary edits remain fictional and local. Never send an invite or message, record a real payment, or launch an external payment app from the demo.
- Export static web files to `apps/mobile/dist`, validate the Expo web build, and publish through the Manus-managed WebDev project. The first publication is private unless the owner later changes its visibility.
- Exclude credentials and `.env*` files from source commits and static bundles. Only Supabase public client configuration may be supplied at build time; never embed a service-role key.
