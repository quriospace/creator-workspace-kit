# Consumer workspace

An independently operated workspace for discovering, building, testing and deploying applications across its registered workspace graph.

This repository owns its application source, infrastructure targets, configuration and deployment credentials. Creator Workspace supplies the shared platform. Apps maintained in other registered workspaces can be deployed to infrastructure owned here.

## Get started

Keep this repository beside a checkout of Creator Workspace at `../creator-workspace`. See [Workspace setup](docs/GETTING_STARTED.md).

The disposable demo app is a reference for trying the setup with your own infrastructure. Copy `.env.sample` to `.env.preview`, replace the placeholders, then run:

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

The demo shortcuts use the Preview profile and `.env.preview`. Use the general `app:*` scripts to operate any app by ID; see [App operations](docs/DEVELOPMENT.md).

## Ownership and configuration

Application source, manifests, dependencies, tests and migrations stay with the owning app. This repository supplies the infrastructure and credentials used to operate selected apps. See [Architecture](docs/ARCHITECTURE.md) and [Configuration](docs/CONFIGURATION.md).

Applications using shared identity require Identity Hub to be deployed and configured first.

## Documentation

Start with [Agent instructions](AGENTS.md) or the [documentation index](docs/README.md).
