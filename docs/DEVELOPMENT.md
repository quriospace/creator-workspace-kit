# Development, testing and deployment

## Local setup

Keep Creator Workspace checked out on `main` in the sibling `../creator-workspace` directory and fast-forward it before working. Install each workspace independently:

```sh
cd ../creator-workspace && git switch main && git pull --ff-only origin main && npm ci
cd ../creator-workspace-kit && npm install
```

## Local commands

Run these from the kit root:

```sh
npm test
npm run build
npm run format
npm run format:check
npm run cw -- apps list
npm run cw -- test --app my-product
npm run cw -- build --app my-product
npm run cw -- workflow deploy --app my-product --profile preview
```

The root npm workspace installs the app under `packages/apps/*`. The CLI discovers apps from the kit and all registered workspaces. An explicit `--app` selects any discovered application. `--all` applies to build/test across the registered graph.

## GitHub command workflow

The kit's workflow is a thin caller of Creator Workspace's reusable command workflow. PR comments and manual dispatches accept:

```text
cw apps list
cw test --app my-product
cw build --app my-product
cw workflow deploy --app my-product
```

PR comments run against the exact PR head revision and use Development. Dispatch from a non-main branch uses Development. Only manual dispatch from `main` selects Production.

The reusable workflow checks out the caller and all remote workspaces beneath `root/workspaces`, installs dependencies separately in each, and runs the platform CLI from the caller workspace. It uploads command diagnostics once and posts the structured result to the PR conversation.

## Deployment lifecycle

```text
prepare: application tests -> build
deploy:  provider deployment
verify:  application live tests
all:     prepare -> deploy -> verify
```

Dry-run does not upload a Worker or write secrets. Migrations, if added, remain explicit plan/apply operations. Review the exact workflow run and diagnostics artifact; never infer current success from an older run.

## Troubleshooting

- **Platform workspace checkout fails:** verify that the workspace path is correct and the Creator Workspace checkout is on `main`.
- **CLI cannot find an app:** run `npm run cw -- apps list` and check each workspace's `creatorWorkspace.workspaces` registration and app manifest.
- **Provider package cannot resolve:** verify that the app declares its provider dependency and that the sibling platform checkout matches the root manifest pin.
- **Live verification fails:** check the app's Development/Production URL variables and confirm the deployed Worker reports the expected app ID and source commit.
