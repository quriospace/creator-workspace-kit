# Agent instructions

This repository is an independently operated Creator Workspace consumer workspace. Follow this reading order before changing application, workspace or deployment behavior. Creator Workspace documentation and package APIs remain authoritative for platform behavior; do not copy their implementation or documentation here.

## Reading order

1. **Understand this consumer workspace**
   - [Project overview and quick start](README.md)
   - [Documentation index](docs/README.md)
   - [Architecture and ownership](docs/ARCHITECTURE.md)
   - Read the relevant consumer guide: [setup](docs/GETTING_STARTED.md), [app operations](docs/DEVELOPMENT.md), [configuration](docs/CONFIGURATION.md), or [platform integration and security](docs/PLATFORM_INTEGRATION.md).

2. **Understand the platform boundary**
   - [Creator Workspace documentation index](../creator-workspace/docs/README.md)
   - [Platform architecture and package placement](../creator-workspace/docs/CREATOR_WORKSPACE_ARCHITECTURE.md)
   - [Workspace model](../creator-workspace/docs/WORKSPACES.md) and [application execution model](../creator-workspace/docs/APPLICATION_EXECUTION_MODEL.md).

3. **Read the contracts for the behavior being changed**
   - [Application contract examples](../creator-workspace/packages/apps/idea-garden/README.md) and [Identity Hub](../creator-workspace/packages/apps/identity-hub/README.md); inspect each app's `package.json`, manifest, public entry points and tests.
   - [Platform contracts](../creator-workspace/packages/platform/contracts/README.md) for application, provider, operation, result and event shapes.
   - [Capabilities](../creator-workspace/packages/capabilities/) for provider-neutral application services; start with the relevant capability's `README.md` and public exports.
   - [Providers](../creator-workspace/packages/providers/) for concrete infrastructure integrations; start with the relevant provider's `README.md`, `package.json` exports and public API.
   - [Runtime](../creator-workspace/packages/runtime/README.md) for request-time capability/provider composition.
   - [Platform operations](../creator-workspace/docs/PLATFORM_OPERATIONS.md) and the relevant operation package README (build, testing, deployment or migrations) for execution behavior.
   - [CLI reference](../creator-workspace/docs/CLI.md) for supported commands and options.

Use the platform documentation index to find additional domain guides, orchestration and workflow contracts. Read only the relevant package APIs and tests before implementing an integration; do not assume internal source files are supported interfaces.

## Ownership and placement

- This repository owns its applications, root package manifest, consumer-facing app scripts, infrastructure configuration, domains and deployment credentials.
- An application owns its product behavior, Worker/browser entry points, manifest, dependencies, build/test lifecycle, migrations and deployment declarations.
- Creator Workspace owns the shared CLI, registry, workspace contracts, generic operations, orchestration, capabilities, providers, runtime and reusable GitHub command workflows.
- Put product-specific behavior in the owning app. Put reusable provider-neutral services in capabilities, concrete infrastructure adapters in providers, and request-time composition in runtime. Generic build/test/deploy/migration execution belongs in the matching platform operation package.
- Root `creatorWorkspace.workspaces` declares the workspace graph; `creatorWorkspace.appId` identifies the disposable local demo app. The CLI discovers applications across the graph, but each app retains its own source, manifest, dependencies and lifecycle.
- Application source ownership and deployment ownership are separate. This repository supplies infrastructure, domains, GitHub Environments and credentials for selected apps; it does not take ownership of their source.
- Before adding an integration, inspect existing applications using the same capability/provider and their declared dependencies. Reuse the existing capability and provider public APIs; extend the owning package only when the required contract is genuinely missing.
- Import package roots or documented public subpaths only. Do not reach into another package's `src/` tree, vendor provider packages, copy platform source, merge lockfiles, share `node_modules`, or duplicate generic execution/report logic.
- Keep `.github/workflows/run-command.yml` aligned with Creator Workspace `main`. Reuse its command execution and report-publishing workflows rather than introducing another command path.

## Development and safety

1. Use `npm run apps:list` and `npm run apps:resolve -- --app <id>` to discover and inspect apps.
2. Use the root `app:*` scripts for build, tests and deployment; they accept any app ID in the registered workspace graph.
3. Treat `packages/apps/demo` as a disposable reference, not a required product app.
4. Configure this repository's infrastructure and credentials before deploying an application.
5. Deploy Identity Hub before apps that depend on its shared session; configure origins, cookie domain and Service Binding for your domains/account.
6. Run `npm test` and `npm run build`, plus the relevant `cw` validation for the affected contract.
7. Never claim a Preview or Production deployment is verified unless live verification actually ran.

- Never commit credentials, real environment files, generated artifacts or checked-out workspace contents.
- Keep Development and Production resources and secrets separate.
- Production credentials and the Production Environment are selected only by manually dispatched `cw ...` commands from `main`. The `npm run ...` route remains unprivileged and receives no deployment Environment or secrets, including during manual dispatch.
- Database migrations remain explicit plan/apply operations.
- Keep the local Creator Workspace checkout and reusable workflow references on `main`; do not pin platform source to a SHA or release.
