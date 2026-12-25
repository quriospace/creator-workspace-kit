# Creator Workspace Kit

A template for standalone workspaces that host applications and register [Creator Workspace](https://github.com/quriospace/creator-workspace) as an additional workspace.

Apps live under `packages/apps/<app-id>`, matching Creator Workspace's layout. The standalone root registers the pinned checkout at `.creator-workspace`. The CLI runs from this repository root and discovers applications from both workspaces without copying or staging source. GitHub command execution reuses the pinned platform workflow rather than maintaining a second implementation.

## Create an application

1. Create a repository from this template.
2. Initialize the app: `npm run init -- --id <application-id> --name "My Product"`.
3. Read `.creator-platform.json` and check out its exact Creator Workspace `ref` into `.creator-workspace/`.
4. Install dependencies separately: `npm ci --prefix .creator-workspace`, then `npm install` from this repository root.
5. Create GitHub Environments named `Development` and `Production`; configure the values in [configuration](docs/CONFIGURATION.md).
6. Run `npm test` and `npm run build`.
7. Open a PR and comment `cw test --app <application-id>`.
8. Deploy Preview with `cw workflow deploy --app <application-id>`.
9. After review and merge, dispatch the same command from `main` for Production.

The kit's command workflow is only a trigger/caller. It invokes the reusable command workflow from the exact same pinned Creator Workspace commit checked out at `.creator-workspace`. The shared workflow keeps the standalone root as the working directory, installs both workspaces separately, and owns CLI execution and diagnostics.

## Local development

The pinned checkout is required before installing the app's provider dependency:

```sh
npm ci --prefix .creator-workspace
npm install
npm test
npm run build
```

Creator Workspace packages are private today. The app explicitly references its provider in the pinned checkout; publication can replace this local source reference when a supported package distribution channel exists. See [platform integration](docs/PLATFORM_INTEGRATION.md).

## Documentation

- [Getting started](docs/GETTING_STARTED.md)
- [Architecture and ownership](docs/ARCHITECTURE.md)
- [Platform integration and version pinning](docs/PLATFORM_INTEGRATION.md)
- [Configuration and secrets](docs/CONFIGURATION.md)
- [Development, testing and deployment](docs/DEVELOPMENT.md)
- [Agent instructions](AGENTS.md)
