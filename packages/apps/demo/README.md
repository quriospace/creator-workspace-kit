# Demo app

This is a disposable, working reference app for this workspace. Deploy it to confirm that app discovery, contract validation, build, tests, provider configuration and deployment work with your own infrastructure. It is not intended to become your permanent product app; replace it or delete it whenever you are ready.

- `site/` contains static assets copied to `dist/` during build.
- `worker/index.mjs` serves the static asset binding and exposes a no-store `GET /health` endpoint.
- `wrangler.preview.jsonc` and `wrangler.jsonc` define separate Preview and Production Worker names.
- `creatorWorkspaceApp` in `package.json` declares the app contract, build, local/live tests, deployment profiles and provider requirements.

From the workspace root, use `npm run demo:*` shortcuts to resolve, validate, build, test, dry-run and deploy this app. They select the Preview profile and explicitly load `.env.preview`; copy `.env.sample` to that file and configure your own resources first.

Use this manifest and folder structure as a reference when creating an app for your use case. Keep each real app's behavior and lifecycle declarations with its source.
