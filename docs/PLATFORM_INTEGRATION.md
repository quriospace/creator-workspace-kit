# Platform integration and version pinning

## Current consumption model

Creator Workspace packages are developed in the `quriospace/creator-workspace` npm-workspace repository. Its CLI and internal packages are private and are not independently published for arbitrary npm consumers.

This template consumes the platform as a pinned source checkout and reuses its GitHub command workflow. It does not copy the platform workflow or its helper scripts:

1. `.creator-platform.json` records the platform repository, full commit SHA and starter app ID. The root `package.json` separately registers `.creator-workspace` through `creatorWorkspace.workspaces`.
2. `.github/workflows/cw-command.yml` owns only the kit's PR-comment/manual-dispatch triggers. It calls the platform's `cw-command.yml` reusable workflow at the same full commit SHA recorded in `.creator-platform.json`.
3. The reusable workflow checks out the exact standalone app revision at the repository root, validates the root workspace registration, application contract and platform pin, then checks out that pinned Creator Workspace revision into `.creator-workspace/`.
4. It installs Creator Workspace dependencies inside `.creator-workspace` using that repository's lockfile, then installs standalone app dependencies from the standalone root without creating or sharing a lockfile.
5. The reusable workflow invokes the platform CLI and its diagnostics/reporting helpers from the pinned checkout while keeping the working directory at the standalone root.
6. The CLI registry discovers applications in both workspaces. No app source is copied into Creator Workspace and no dependency trees or lockfiles are merged.

The root npm `workspaces` field installs only `packages/apps/*`. The separate `creatorWorkspace.workspaces` field controls registry discovery. Each repository retains its own lockfile and `node_modules`.

## Pin contract

- `repository` must be `quriospace/creator-workspace`.
- `ref` must be a full 40-character commit SHA.
- `appId` must match `creatorWorkspaceApp.id` in `packages/apps/<app-id>/package.json`.
- The root `package.json` must register `.creator-workspace` under `creatorWorkspace.workspaces`.
- The reusable workflow's `uses: .../cw-command.yml@<sha>` reference and its `platformRef` input must both equal `.creator-platform.json`'s `ref`.

GitHub requires a reusable workflow reference in `uses` to be a static ref. Keep the three platform references synchronized when upgrading. The shared workflow rejects a mismatch between its checked-out platform ref and `.creator-platform.json`. Do not use `main` as the platform ref.

## Upgrade procedure

1. Review platform changes and contract compatibility in Creator Workspace.
2. Select a known platform commit and validate its reusable workflow support.
3. Update `ref` in `.creator-platform.json`, the reusable workflow `uses` SHA and the `platformRef` input together.
4. Install each workspace's dependencies separately and run application tests/build plus Development platform validation.
5. Verify Preview deployment and live tests before adopting the pin.

The app currently declares its provider dependency as a local reference into the pinned checkout because Creator Workspace packages are private. The root override similarly points the provider's private platform-contracts dependency at the pinned checkout. Replace these local references with versioned dependencies when the platform publishes packages through a supported registry and release policy.

See the platform [package distribution policy](https://github.com/quriospace/creator-workspace/blob/main/docs/PACKAGE_DISTRIBUTION.md) and [versioning policy](https://github.com/quriospace/creator-workspace/blob/main/governance/VERSIONING.md).
