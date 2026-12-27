# Agent instructions

This repository is a standalone Creator Workspace application workspace. Start with [the documentation index](docs/README.md), then read the topic-specific guide before changing the workspace or deployment model.

## Ownership

- This repository owns application source under `packages/apps`, its root package manifest, local scripts and environment documentation.
- Creator Workspace owns the CLI, registry, workspace contracts, generic operations, orchestration, providers, runtime and reusable GitHub command workflow.
- Root `creatorWorkspace.workspaces` declares each additional workspace path, repository and branch ref. Creator Workspace specifically follows `main`; other registered workspaces may use a branch or full commit SHA. The root package manifest is the source of truth for workspace registration and the starter app ID.
- The kit workflow owns PR-comment/manual-dispatch triggers and a thin result-publishing adapter. It calls Creator Workspace's reusable execution workflow and shared report-publishing action on `main`.
- The reusable workflow checks out the caller and all registered workspaces under `root/workspaces`, installs dependencies separately and invokes the CLI from the caller workspace.
- Never copy platform source, merge lockfiles, share `node_modules`, vendor provider packages or duplicate generic execution/report logic.
- Apps declare the provider/capability packages they consume in their own package manifests.

## Development

1. Keep product-specific behavior and lifecycle declarations in the app package.
2. Update application tests and `creatorWorkspaceApp` when lifecycle declarations change.
3. Run `npm test`, `npm run build` and `npm run format:check`.
4. Update this repository's documentation so a developer does not need to read Creator Workspace to use the template.
5. Never claim a Preview or Production deployment is verified unless live verification actually ran.

## Safety

- Never commit credentials, real environment files, generated artifacts or checked-out workspace contents.
- Keep Development and Production resources and secrets separate.
- Production is selected only by manual workflow dispatch from `main`.
- Database migrations, if added, must be explicit plan/apply operations.
- Keep the local Creator Workspace checkout and reusable workflow reference on `main`; do not pin platform source to a SHA or release.
