# Creator Workspace Kit

An independently operated consumer workspace for building, testing and deploying applications with Creator Workspace.

The kit is not limited to its starter app. It can operate on every application discovered in its registered workspace graph—including applications maintained by Creator Workspace—while using the kit owner's own Cloudflare account, Supabase project, domains, GitHub Environments and deployment credentials.

## Workspace layout

Clone this repository beside Creator Workspace:

```text
root/
└── workspaces/
    ├── creator-workspace/
    └── creator-workspace-kit/
```

The kit owns its root package manifest, application source and deployment configuration. Creator Workspace supplies the shared CLI, registry, contracts, operation implementations and providers. The root `creatorWorkspace.workspaces` declaration registers the platform checkout on `main`; both repositories keep independent lockfiles and `node_modules`.

## Use applications across the workspace graph

```sh
npm run cw -- apps list
npm run cw -- test --all
npm run cw -- build --all
npm run cw -- workflow deploy --app identity-hub --profile preview --env-file .env.preview
npm run cw -- workflow deploy --app idea-garden --profile preview --env-file .env.preview
```

An app's source workspace owns its code, dependencies, manifest, tests, build, provider declarations and migrations. The consumer workspace supplies the infrastructure credentials and configuration used when operating that app. This lets you deploy Creator Workspace-owned applications into your own Cloudflare account without copying or taking ownership of their source.

For the reference Idea Garden application, deploy Identity Hub first and configure the app's allowed origin, shared cookie domain and Service Binding to your Identity Hub Worker. See [Development](docs/DEVELOPMENT.md) and [Configuration](docs/CONFIGURATION.md).

## Create an application in this workspace

1. Create a repository from this template.
2. Clone Creator Workspace's `main` branch into the sibling `../creator-workspace` directory.
3. Install dependencies independently in each workspace (see [Getting started](docs/GETTING_STARTED.md)).
4. Initialize the starter with `npm run init -- --id my-product --name "My Product"`.
5. Configure your own Cloudflare, Supabase, Identity Hub and other required resources (see [Configuration](docs/CONFIGURATION.md)).
6. Run `npm test`, `npm run build` and `npm run format:check`.
7. Open a PR and comment `cw test --app my-product`.
8. Deploy Preview with `cw workflow deploy --app my-product`.
9. After review and merge, dispatch the command from `main` for Production.

## GitHub execution

The kit workflow owns PR-comment/manual-dispatch triggers, GitHub Environments and a thin result-publishing adapter. It calls Creator Workspace's reusable execution workflow. That workflow checks out the exact caller revision and registered workspaces, installs dependencies independently, and runs the CLI from the caller workspace. The selected app's source can live in any registered workspace; deployment credentials always come from the calling repository's Environment.

Start with the [documentation index](docs/README.md):

- [Getting started](docs/GETTING_STARTED.md)
- [Architecture and ownership](docs/ARCHITECTURE.md)
- [Platform integration](docs/PLATFORM_INTEGRATION.md)
- [Configuration and secrets](docs/CONFIGURATION.md)
- [Development, testing and deployment](docs/DEVELOPMENT.md)
- [Agent instructions](AGENTS.md)
