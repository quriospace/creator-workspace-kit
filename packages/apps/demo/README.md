# Demo app

A disposable demo Worker for verifying this consumer workspace's app setup against your own infrastructure.

- `site/` contains the static page copied into the build output.
- `worker/index.mjs` serves the static assets and exposes `GET /health` for deployment verification.
- `wrangler.preview.jsonc` and `wrangler.jsonc` define separate Preview and Production Worker names.
- The app manifest and scripts are declared in this package's `package.json`.

From the workspace root, the `demo:*` scripts resolve, validate, build, test and deploy this app. They select Preview and load `.env.preview`; copy `.env.sample` to that file and configure your own account first.

Use this app to check the setup, then adapt it for your product or delete it. It is not a required dependency of the consumer workspace.
