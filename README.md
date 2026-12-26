# Creator Workspace Kit

A self-contained template for building and deploying an independent application with Creator Workspace.

## Repository layout

Clone this repository beside Creator Workspace so both workspaces share one parent directory:

```text
root/
└── workspaces/
    ├── creator-workspace/
    └── creator-workspace-kit/
```

The kit owns application source and its root `package.json`. Creator Workspace owns the CLI, registry, contracts, operation implementations, providers, reusable GitHub Actions workflow and composite orchestration actions. Both are ordinary workspaces. The kit registers Creator Workspace by relative path and a full commit SHA in `creatorWorkspace.workspaces`; no separate platform pin file is used.

## Create your application

1. Create a repository from this template.
2. Clone Creator Workspace at the revision declared in this repository's root `package.json` into the sibling `../creator-workspace` directory.
3. Install dependencies independently in each workspace (see [getting started](docs/GETTING_STARTED.md)).
4. Initialize the app with `npm run init -- --id my-product --name "My Product"`.
5. Configure GitHub Environments and required secrets (see [configuration](docs/CONFIGURATION.md)).
6. Run `npm test`, `npm run build`, and `npm run format:check`.
7. Open a PR and comment `cw test --app my-product`.
8. Deploy Preview with `cw workflow deploy --app my-product`.
9. After review and merge, dispatch the same command from `main` for Production.

## Useful commands

```sh
npm run cw -- apps list
npm run cw -- build --all
npm run cw -- test --all
npm run cw -- workflow deploy --app my-product
npm run format
npm run format:check
```

## How execution works

The kit workflow is a thin trigger adapter. It calls the reusable workflow in the pinned Creator Workspace revision. GitHub loads the reusable workflow and composite orchestration actions directly, without a separate checkout for workflow scripts. The runner checks out the caller and all registered workspaces beneath `root/workspaces`; the Creator Workspace checkout supplies the CLI and platform packages. Dependencies are installed independently in each workspace, and the command runs from the caller workspace. It does not copy app source, merge lockfiles or share `node_modules`.

All operational guidance is in this repository:

- [Getting started](docs/GETTING_STARTED.md)
- [Architecture and ownership](docs/ARCHITECTURE.md)
- [Platform integration and version pinning](docs/PLATFORM_INTEGRATION.md)
- [Configuration and secrets](docs/CONFIGURATION.md)
- [Development, testing and deployment](docs/DEVELOPMENT.md)
- [Agent instructions](AGENTS.md)
