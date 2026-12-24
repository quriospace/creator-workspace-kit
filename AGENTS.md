# Agent instructions

This is an independent application repository consuming Creator Workspace. Read [architecture](docs/ARCHITECTURE.md), [platform integration](docs/PLATFORM_INTEGRATION.md), and this app's `package.json` before changing code.

## Ownership boundaries

- This repository owns product behavior, application routes/UI, Worker/browser entry points, application dependencies, build scripts, tests, live-test assertions, Wrangler configuration and application migrations.
- Creator Workspace owns the `cw` CLI, application discovery, contracts, generic build/test/deploy/migration execution, orchestration, providers, runtime and reusable capabilities.
- GitHub workflow files here are adapters: select a revision/environment, assemble the temporary platform workspace, install dependencies and invoke `cw`.
- Never copy platform packages into this repository, fork generic operation logic, or implement provider mechanics in application code.
- Declare real capability/provider dependencies by package name and semver. Never import another package's `src/` files by relative path.

## Change workflow

1. Identify whether the change belongs to the application, platform or GitHub adapter.
2. Keep product-specific behavior and lifecycle declarations in this repository.
3. Update application tests and the manifest when lifecycle declarations change.
4. Run `npm test` and `npm run build` for application changes.
5. Update the authoritative documentation.
6. Never claim a Preview or Production deployment is verified unless live verification actually ran against that environment.

## Safety

- Never commit credentials, environment files, generated artifacts or platform checkout contents.
- Keep Development and Production resources and secrets separate.
- Production is selected only by manual workflow dispatch from `main`.
- Database migrations, if added, must be explicit plan/apply operations; never run them on build, deploy or Worker startup.
- Change the pinned platform revision only after reviewing compatibility and the platform change being adopted.
