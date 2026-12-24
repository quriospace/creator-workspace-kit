# Creator Workspace Kit

A GitHub template for independent applications deployed through [Creator Workspace](https://github.com/quriospace/creator-workspace).

This repository contains application code and integration configuration only. The platform CLI, registry, operations, providers, capabilities and orchestration remain owned by Creator Workspace.

## Create an application

1. Create a repository from this template.
2. Run `npm install`.
3. Initialize it: `npm run init -- --id <application-id> --name "My Product"`.
4. Review `.creator-platform.json` and keep its platform commit SHA pinned.
5. Create GitHub Environments named `Development` and `Production`; configure the values in [configuration](docs/CONFIGURATION.md).
6. Run `npm test` and `npm run build`.
7. Open a PR and comment `cw test --app <application-id>`.
8. Deploy Preview with `cw workflow deploy --app <application-id>`.
9. After review and merge, dispatch the same command from `main` for Production.

The command workflow checks out the exact application revision and pinned platform revision, assembles the platform's expected workspace layout, installs the combined dependency graph and delegates operations to the platform `cw` CLI. Platform implementation is never copied into this repository.

## Local development

```sh
npm install
npm test
npm run build
```

Platform operations currently run through GitHub Actions. Creator Workspace packages are still developed in their npm-workspace monorepo and are not independently published. See [platform integration](docs/PLATFORM_INTEGRATION.md).

## Documentation

- [Getting started](docs/GETTING_STARTED.md)
- [Architecture and ownership](docs/ARCHITECTURE.md)
- [Platform integration and version pinning](docs/PLATFORM_INTEGRATION.md)
- [Configuration and secrets](docs/CONFIGURATION.md)
- [Development, testing and deployment](docs/DEVELOPMENT.md)
- [Agent instructions](AGENTS.md)
