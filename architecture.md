# Sandyboard architecture

Sandyboard is an Expo Router application built with React Native Web and TypeScript. `apps/mobile` is the single cross-platform frontend for web, iOS, and Android; this website reuses that application rather than introducing a second frontend. Expo Router route files live under `apps/mobile/app`, shared screens and providers under `apps/mobile/src`, and shared business logic under `packages`.

The web release is a static Expo export written to `apps/mobile/dist`. The Manus-managed WebDev project serves that output on its managed Preview runtime and publishes the same output as the website. No Vercel or GitHub deployment is part of this hosting path. The app can connect to Supabase only when the public project URL and publishable key are supplied as build-time environment values; no service-role secret belongs in a client build.

Parent and teacher authentication/data features use the existing Supabase integration when configured. Parent, teacher, and admin demos use fictional sample fixtures and local/in-memory interactions only. The admin sample route requires an explicit demo session and is not production admin authentication or authorization. Do not describe demo interactions as persistent or production-ready.
