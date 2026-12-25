# Platform integration and version pinning

## Current consumption model

Creator Workspace packages are developed in the `quriospace/creator-workspace` npm-workspace repository. Its CLI and internal packages are private and are not independently published for arbitrary npm consumers.

This template uses a pinned source checkout, not a staging adapter:

1. `.creator-platform.json` records the repository, full commit SHA and starter app ID. It is pin metadata; the root `package.json` separately registers `.creator-workspace` through `creatorWorkspace.workspaces`.
2. The command workflow checks out the exact standalone revision at the repository root.
3. It checks out the pinned Creator Workspace revision into ignored `.creator-workspace/`.
4. It installs Creator Workspace dependencies inside `.creator-workspace` using that repository's lockfile.
5. It installs standalone app dependencies from the standalone root. The app explicitly references its selected provider from the pinned checkout; the root override resolves the provider's private platform-contracts dependency from that same checkout.
6. It keeps the working directory at the standalone root and invokes `node .creator-workspace/packages/platform/cli/bin/cw.mjs ...`.
7. The CLI registry discovers applications in both workspaces. No app source is copied into Creator Workspace and no dependency trees or lockfiles are merged.

The root npm `workspaces` field installs only `packages/apps/*`. The separate `creatorWorkspace.workspaces` field controls registry discovery. Each repository retains its own lockfile and `node_modules`.

## Pin contract

- `repository` must be `quriospace/creator-workspace`.
- `ref` must be a full 40-character commit SHA.
- `appId` must match `creatorWorkspaceApp.id` in `packages/apps/<app-id>/package.json`.
- The root `package.json` must register `.creator-workspace` under `creatorWorkspace.workspaces`.

The workflow rejects malformed pins and mismatched manifests. Do not use `main` as the platform ref.

## Upgrade procedure

1. Review platform changes and contract compatibility.
2. Select a known platform commit.
3. Update only `ref` in `.creator-platform.json`.
4. Install each workspace's dependencies separately and run application tests/build plus Development platform validation.
5. Verify Preview deployment and live tests before adopting the pin.

The app currently declares its provider dependency as a local reference into the pinned checkout because Creator Workspace packages are private. The root override similarly points the provider's private platform-contracts dependency at the pinned checkout. Replace these local references with versioned dependencies when the platform publishes packages through a supported registry and release policy.

See the platform [package distribution policy](https://github.com/quriospace/creator-workspace/blob/main/docs/PACKAGE_DISTRIBUTION.md) and [versioning policy](https://github.com/quriospace/creator-workspace/blob/main/governance/VERSIONING.md).
