# Agent instructions

This is a standalone workspace that registers a pinned Creator Workspace checkout. Read [architecture](docs/ARCHITECTURE.md), [platform integration](docs/PLATFORM_INTEGRATION.md), and the root and app `package.json` files before changing code.

## Ownership boundaries

- This repository owns its workspace manifest and apps under `packages/apps`.
- Creator Workspace owns the `cw` CLI, registry, contracts, generic operations, orchestration, providers, runtime and reusable capabilities.
- Root `creatorWorkspace.workspaces` registers `.creator-workspace` for discovery. Root npm `workspaces` installs only this repository's apps.
- The GitHub workflow selects the exact revision/environment, checks out Creator Workspace into `.creator-workspace`, installs each workspace separately and invokes the CLI without changing the standalone root working directory.
- Never copy app source into Creator Workspace, merge dependency trees, vendor platform packages or fork generic operation logic.
- Apps declare the provider/capability packages they consume. Workspace registration alone does not expose packages to an app.

## Change workflow

1. Identify whether the change belongs to the app, platform or GitHub adapter.
2. Keep product-specific behavior and lifecycle declarations in the app package.
3. Update application tests and `creatorWorkspaceApp` when lifecycle declarations change.
4. Run `npm test` and `npm run build` for application changes.
5. Update the authoritative documentation.
6. Never claim a Preview or Production deployment is verified unless live verification actually ran.

## Safety

- Never commit credentials, environment files, generated artifacts or platform checkout contents.
- Keep Development and Production resources and secrets separate.
- Production is selected only by manual workflow dispatch from `main`.
- Database migrations, if added, must be explicit plan/apply operations.
- Change the pinned platform revision only after reviewing compatibility.
