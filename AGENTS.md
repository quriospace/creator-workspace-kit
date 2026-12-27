# Agent instructions

This repository is an independently operated Creator Workspace consumer workspace. Start with [the documentation index](docs/README.md), then read the topic-specific guide before changing the workspace or deployment model.

## Ownership

- This repository owns its application source, root package manifest, local scripts, infrastructure configuration and deployment credentials.
- Creator Workspace owns the shared CLI, registry, workspace contracts, generic operations, orchestration, providers, runtime and reusable GitHub command workflow.
- Root `creatorWorkspace.workspaces` declares the workspace graph. Creator Workspace follows `main`; the root package manifest is the source of truth for registration and the local starter app ID.
- The CLI discovers apps across the entire registered workspace graph. Do not assume an app must be copied here: apps maintained by Creator Workspace can be built, tested and deployed from this consumer workspace.
- Application source ownership and deployment ownership are separate. The selected app retains its manifest, dependencies and lifecycle; this repository supplies Cloudflare/Supabase resources, domains, GitHub Environments and credentials.
- `.github/workflows/run-command.yml` mirrors Creator Workspace's end-user command workflow. Keep its triggers, CW/npm routing, reusable workflow references, permissions and report publishing in sync with Creator Workspace `main`.
- The reusable workflow checks out the caller and registered workspaces under `root/workspaces`, installs dependencies separately and invokes the CLI from the caller workspace.
- Never copy platform source, merge lockfiles, share `node_modules`, vendor provider packages or duplicate generic execution/report logic.

## Development

1. Keep product-specific behavior and lifecycle declarations in the owning app package.
2. Use `npm run cw -- apps list` to discover applications across the workspace graph.
3. Configure this workspace's own infrastructure and credentials before deploying any selected app.
4. Deploy Identity Hub before applications that depend on its shared session; configure origins, cookie domain and Service Binding for your own domains/account.
5. Update application tests and documentation when consumer behavior changes.
6. Run `npm test` and `npm run build`.
7. Never claim a Preview or Production deployment is verified unless live verification actually ran.

## Safety

- Never commit credentials, real environment files, generated artifacts or checked-out workspace contents.
- Keep Development and Production resources and secrets separate.
- Production is selected only by manual workflow dispatch from `main`.
- Database migrations must remain explicit plan/apply operations.
- Keep the local Creator Workspace checkout and reusable workflow reference on `main`; do not pin platform source to a SHA or release.
