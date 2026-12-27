# Agent instructions

This repository is a consumer workspace. Start here, then read only the consumer guide and Creator Workspace references relevant to the task. The sibling checkout is expected at `../creator-workspace`.

## Consumer guidance

- [Project overview and quick start](README.md)
- [Documentation index](docs/README.md)
- [Workspace ownership and deployment model](docs/ARCHITECTURE.md)
- [Workspace setup](docs/GETTING_STARTED.md)
- [Configuration and credentials](docs/CONFIGURATION.md)
- [Application operations](docs/DEVELOPMENT.md)
- [Workspace registration and GitHub integration](docs/PLATFORM_INTEGRATION.md)

## Authoritative Creator Workspace references

Use the [Creator Workspace documentation index](../creator-workspace/docs/README.md) to locate platform guidance. In particular:

- [Package architecture and responsibility boundaries](../creator-workspace/docs/CREATOR_WORKSPACE_ARCHITECTURE.md)
- [Workspace model and preparation](../creator-workspace/docs/WORKSPACES.md)
- [Application execution model](../creator-workspace/docs/APPLICATION_EXECUTION_MODEL.md)
- [Platform operation contracts and lifecycle](../creator-workspace/docs/PLATFORM_OPERATIONS.md)
- [CLI commands and options](../creator-workspace/docs/CLI.md)
- [GitHub command workflows and security boundaries](../creator-workspace/docs/GITHUB_WORKFLOWS.md)

For implementation work, inspect the relevant Creator Workspace package `README.md`, `package.json`, public exports and tests. Start with the [application examples](../creator-workspace/packages/apps/idea-garden/README.md) and [Identity Hub](../creator-workspace/packages/apps/identity-hub/README.md) when useful; use the [contracts package](../creator-workspace/packages/platform/contracts/README.md), [runtime package](../creator-workspace/packages/runtime/README.md), and relevant [capability](../creator-workspace/packages/capabilities/) or [provider](../creator-workspace/packages/providers/) package documentation for their APIs. The [CLI package](../creator-workspace/packages/platform/cli/README.md) documents the executable boundary.

## Consumer ownership and working rules

- This repository owns its root workspace configuration, consumer app packages, infrastructure targets, domains, local environment files, GitHub Environments and deployment credentials.
- Application source, dependencies, manifests, tests and migrations remain with each application's source workspace.
- Creator Workspace owns shared platform architecture, contracts, capabilities, providers, runtime, CLI, operations and reusable workflows. Follow its architecture and package APIs rather than reproducing platform behavior here.
- Keep the sibling checkout at `../creator-workspace` on `main`; install dependencies independently in both repositories.
- Configure this repository's Preview/Production resources and credentials before deploying apps. See [Configuration](docs/CONFIGURATION.md).
- Deploy Identity Hub before consumer apps that depend on its shared session. See [App operations](docs/DEVELOPMENT.md).
- Treat `packages/apps/demo` as a disposable reference app.
- Never commit credentials, real environment files or generated artifacts. Keep Development and Production resources separate.
- Database migrations are explicit plan/apply operations; never assume deployment runs them.
- Verify deployments against the intended URL and app identity before describing them as successful.
