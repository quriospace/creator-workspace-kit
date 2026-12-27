# Creator Workspace

An independently operated workspace for discovering, building, testing and deploying applications across a registered workspace graph.

This repository owns its application source, infrastructure targets, configuration and deployment credentials. Creator Workspace provides the shared application platform. Apps maintained in other registered workspaces can be deployed to infrastructure owned by this repository.

## Get started

The repository includes a disposable demo app. Use it to inspect the application contract, provider declaration, build, tests and deployment configuration. Deploy it to verify your setup, then replace it with your own apps or remove it.

Copy `.env.sample` to `.env.preview` and replace the placeholders. The demo shortcuts below use that file explicitly:

~~~sh
npm ci
npm run apps:list
npm run identity:deploy:dry-run
npm run identity:deploy
npm run demo:resolve
npm run demo:validate
npm run demo:test
npm run demo:build
npm run demo:deploy:dry-run
npm run demo:deploy
~~~

The demo shortcuts select the Preview profile and `.env.preview`. Use the general `app:*` scripts to operate any app by ID.

## Operate apps from registered workspaces

The same root commands work with apps owned by Creator Workspace or another registered workspace:

~~~sh
npm run apps:resolve -- --app identity-hub
npm run app:build -- --app identity-hub
npm run app:deploy -- --app identity-hub --profile preview --env-file .env.preview
npm run app:deploy -- --app idea-garden --profile preview --env-file .env.preview
~~~

Application source, manifests, dependencies, tests, providers and migrations remain with the owning app. This workspace supplies the infrastructure and credentials used to operate it.

Applications using shared identity require Identity Hub to be deployed and configured first. See [Configuration](docs/CONFIGURATION.md) and [Development](docs/DEVELOPMENT.md).

## Workspace setup

Place this repository beside a checkout of Creator Workspace, keep that checkout on `main`, and install dependencies independently in each repository. See [Setup](docs/GETTING_STARTED.md).

## GitHub command workflow

Use the same end-user workflow as Creator Workspace:

- Comment on a pull request with a `cw ...` command or `npm run ...` command.
- PR-comment `cw ...` commands use this repository's **Development** Environment.
- Use **Actions → Run command** on `main` to dispatch a `cw ...` command against the **Production** Environment.
- `npm run ...` commands use the unprivileged npm workflow. They do not attach either GitHub Environment or receive deployment secrets/credentials, including when manually dispatched from `main`.
- Shared execution and report publishing are provided by Creator Workspace, while credentials remain owned by this repository.

## Documentation

- [Setup](docs/GETTING_STARTED.md)
- [Architecture and ownership](docs/ARCHITECTURE.md)
- [Configuration and secrets](docs/CONFIGURATION.md)
- [App operations](docs/DEVELOPMENT.md)
- [Platform integration and security](docs/PLATFORM_INTEGRATION.md)
