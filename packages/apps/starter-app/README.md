# Starter application

This directory is the application template copied/renamed by `npm run init`.

- `site/` contains static assets copied to `dist/` during build.
- `worker/index.mjs` serves the static asset binding and exposes a no-store `GET /health` endpoint.
- `wrangler.preview.jsonc` and `wrangler.jsonc` define separate Preview and Production Worker names.
- `creatorWorkspaceApp` in `package.json` declares build, local/live tests, deployment profiles and provider requirements.

The initializer updates the package name, app ID, Wrangler names and page title. Add product behavior here; keep generic deployment and runtime behavior in Creator Workspace.
