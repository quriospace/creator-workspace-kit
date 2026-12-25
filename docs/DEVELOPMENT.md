# Development, testing and deployment

## Local checks

The pinned Creator Workspace checkout is required before installing the app provider dependency:

```sh
npm ci --prefix .creator-workspace
npm install
npm test
npm run build
```

The root npm scripts run app workspaces under `packages/apps/*`. Each app builds its own `dist/`; its Worker serves static assets and exposes a no-store `/health` endpoint.

## Platform commands

The single manual command workflow accepts PR comments and workflow dispatch:

```text
cw apps list
cw test --app my-product
cw build --app my-product
cw workflow deploy --app my-product
```

PR comments and non-main dispatches use Development. Dispatch from `main` uses Production. No automatic push/PR validation workflow is installed.

## Deployment lifecycle

```text
prepare: application tests -> build
deploy:  provider deployment
verify:  application live tests
all:     prepare -> deploy -> verify
```

Dry-run does not upload a Worker or write secrets. Migrations, if added, remain explicit plan/apply operations.

Review the exact workflow run and diagnostics artifact. Never infer current success from an older run.
