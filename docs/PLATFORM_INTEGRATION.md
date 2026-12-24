# Platform integration and version pinning

## Current consumption model

Creator Workspace currently develops platform packages inside the `quriospace/creator-workspace` npm-workspace monorepo. The CLI and its internal packages are not independently published for arbitrary npm consumers.

This template uses a pinned source-checkout adapter:

1. `.creator-platform.json` identifies the platform repository, full commit SHA and application ID.
2. The command workflow checks out this app at the exact requested revision.
3. It checks out the pinned platform commit into ignored `.platform/`.
4. It checks out this app again under `.platform/packages/apps/<app-id>/`, where the platform registry discovers applications.
5. It installs the combined npm workspace dependency graph and invokes the platform's public `cw` CLI.
6. Platform source and generated output stay in `.platform/`; they are never committed to this repository.

This is a workflow-time integration adapter, not a claim that platform packages have been published. It avoids copying platform code into each app while respecting the current monorepo workspace/discovery conventions.

## Pin contract

- `repository` must be `quriospace/creator-workspace`.
- `ref` must be a full 40-character commit SHA, not a moving branch or tag.
- `appId` must match `creatorWorkspace.id` in `package.json`.

The workflow rejects malformed pins. Do not use `main` as the platform ref.

## Upgrade procedure

1. Review platform changes and contract compatibility.
2. Select a known platform commit.
3. Update only `ref` in `.creator-platform.json`.
4. Run application tests/build and Development platform validation.
5. Verify Preview deployment and live tests before adopting the pin.

When platform packages are intentionally published with a supported registry and release policy, this adapter can be replaced by normal package dependencies. That requires a coordinated platform-side publication change; do not simulate it with unresolved npm dependencies.

See the platform [package distribution policy](https://github.com/quriospace/creator-workspace/blob/main/docs/PACKAGE_DISTRIBUTION.md) and [versioning policy](https://github.com/quriospace/creator-workspace/blob/main/governance/VERSIONING.md).
