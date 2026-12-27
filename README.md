# Creator Workspace

An independently operated workspace for building, testing and deploying applications across a registered workspace graph.

This repository owns its applications, configuration, infrastructure targets and deployment credentials. Creator Workspace provides the shared platform CLI, workspace discovery, application lifecycle operations, providers and reusable GitHub execution workflows. Applications maintained in other registered workspaces can be deployed to infrastructure owned by this repository.

## Applications across workspaces

```sh
npm run cw -- apps list
npm run cw -- test --all
npm run cw -- build --all
npm run cw -- workflow deploy --app identity-hub --profile preview --env-file .env.preview
npm run cw -- workflow deploy --app idea-garden --profile preview --env-file .env.preview
```

Application source, manifests, dependencies, tests, build steps and migrations remain with the owning application workspace. This workspace supplies the Cloudflare account, Supabase project, domains, environment configuration and credentials used to operate them.

Applications that use shared identity require Identity Hub to be deployed and configured first. See [Configuration](docs/CONFIGURATION.md) and [Development](docs/DEVELOPMENT.md).

## Workspace setup

Place this repository beside a checkout of Creator Workspace:

```text
workspaces/
├── creator-workspace/
└── <this-repository>/
```

Keep the Creator Workspace checkout on `main`, install dependencies independently in each repository, then configure your own infrastructure and GitHub Environments. See [Setup](docs/GETTING_STARTED.md).

## GitHub command workflow

Use the same end-user workflow as Creator Workspace:

- Comment on a pull request with a `cw ...` command or `npm run ...` command.
- Use **Actions → Run command** on `main` for manual Production operations.
- PR commands use this repository's Development Environment; manual dispatch uses its Production Environment.
- Shared execution and report publishing are provided by Creator Workspace, while credentials remain owned by this repository.

## Documentation

- [Setup](docs/GETTING_STARTED.md)
- [Architecture and ownership](docs/ARCHITECTURE.md)
- [Configuration and secrets](docs/CONFIGURATION.md)
- [Development, testing and deployment](docs/DEVELOPMENT.md)
- [Platform integration and security](docs/PLATFORM_INTEGRATION.md)
