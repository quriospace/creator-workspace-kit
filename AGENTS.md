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

Use the [Creator Workspace documentation index](https://github.com/quriospace/creator-workspace/blob/main/docs/README.md) to locate platform guidance. These links target the authoritative repository on GitHub; the local sibling checkout remains at `../creator-workspace`. In particular:

- [Package architecture and responsibility boundaries](https://github.com/quriospace/creator-workspace/blob/main/docs/CREATOR_WORKSPACE_ARCHITECTURE.md)
- [Workspace model and preparation](https://github.com/quriospace/creator-workspace/blob/main/docs/WORKSPACES.md)
- [Application execution model](https://github.com/quriospace/creator-workspace/blob/main/docs/APPLICATION_EXECUTION_MODEL.md)
- [Platform operation contracts and lifecycle](https://github.com/quriospace/creator-workspace/blob/main/docs/PLATFORM_OPERATIONS.md)
- [CLI commands and options](https://github.com/quriospace/creator-workspace/blob/main/docs/CLI.md)
- [GitHub command workflows and security boundaries](https://github.com/quriospace/creator-workspace/blob/main/docs/GITHUB_WORKFLOWS.md)

For application-specific setup, use the [consumer application setup guide](https://github.com/quriospace/creator-workspace/blob/main/governance/CONSUMER_SETUP.md). For implementation work, inspect the relevant Creator Workspace package `README.md`, `package.json`, public exports and tests. Start with the [application examples](https://github.com/quriospace/creator-workspace/blob/main/packages/apps/idea-garden/README.md) and [Identity Hub](https://github.com/quriospace/creator-workspace/blob/main/packages/apps/identity-hub/README.md) when useful; use the [contracts package](https://github.com/quriospace/creator-workspace/blob/main/packages/platform/contracts/README.md), [runtime package](https://github.com/quriospace/creator-workspace/blob/main/packages/runtime/README.md), and relevant [capability packages](https://github.com/quriospace/creator-workspace/tree/main/packages/capabilities) or [provider packages](https://github.com/quriospace/creator-workspace/tree/main/packages/providers) package documentation for their APIs. The [CLI package](https://github.com/quriospace/creator-workspace/blob/main/packages/platform/cli/README.md) documents the executable boundary.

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
