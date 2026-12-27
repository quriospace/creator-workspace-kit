# Application

This is the local application in the workspace. It provides a minimal static site and Cloudflare Worker health endpoint that can be replaced with product functionality.

- `site/` contains static assets copied to `dist/` during build.
- `worker/index.mjs` serves the static asset binding and exposes a no-store `GET /health` endpoint.
- `wrangler.preview.jsonc` and `wrangler.jsonc` define separate Preview and Production Worker names.
- `creatorWorkspaceApp` in `package.json` declares build, local/live tests, deployment profiles and provider requirements.

Keep application behavior and lifecycle declarations here. Generic deployment and runtime operations belong to Creator Workspace.
