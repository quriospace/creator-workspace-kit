# Agent instructions

This repository is an independently operated Creator Workspace consumer workspace. Read [the documentation index](docs/README.md) and the relevant topic guide before changing workspace, application or deployment behavior.

## Ownership

- This repository owns its application source, root package manifest, local scripts, infrastructure configuration and deployment credentials.
- Creator Workspace owns the shared CLI, registry, workspace contracts, generic operations, orchestration, providers, runtime and reusable GitHub command workflows.
- Root `creatorWorkspace.workspaces` declares the workspace graph and is the source of truth for registered workspaces and the local application ID.
- The CLI discovers applications across the registered graph. Applications maintained by Creator Workspace or another registered workspace can be built, tested and deployed here without copying their source.
- Application source ownership and deployment ownership are separate. The selected application retains its manifest, dependencies and lifecycle; this repository supplies infrastructure, domains, GitHub Environments and credentials.
- Keep `.github/workflows/run-command.yml` identical to Creator Workspace `main`. Reuse its command execution and report-publishing workflows rather than introducing another command path.
- Never copy platform source, merge lockfiles, share `node_modules`, vendor provider packages or duplicate generic execution/report logic.

## Development

1. Keep product behavior and lifecycle declarations in the owning application package.
2. Use `npm run cw -- apps list` to discover applications across the workspace graph.
3. Configure this repository's infrastructure and credentials before deploying an application.
4. Deploy Identity Hub before applications that depend on its shared session; configure origins, cookie domain and Service Binding for your domains/account.
5. Update application tests and documentation when behavior changes.
6. Run `npm test` and `npm run build`.
7. Never claim a Preview or Production deployment is verified unless live verification actually ran.

## Safety

- Never commit credentials, real environment files, generated artifacts or checked-out workspace contents.
- Keep Development and Production resources and secrets separate.
- Production is selected only by manual workflow dispatch from `main`.
- Database migrations remain explicit plan/apply operations.
- Keep the local Creator Workspace checkout and reusable workflow references on `main`; do not pin platform source to a SHA or release.
