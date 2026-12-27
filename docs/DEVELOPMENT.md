# Development, testing and deployment

## Local setup

Keep Creator Workspace checked out on `main` in the sibling `../creator-workspace` directory and fast-forward it before working. Install each workspace independently:

```sh
cd ../creator-workspace && git switch main && git pull --ff-only origin main && npm ci
cd ../<your-repository-directory> && npm install
```

## Discover and operate applications

Run commands from this repository root. The CLI discovers applications here and in all registered workspaces:

```sh
npm run cw -- apps list
npm run cw -- test --all
npm run cw -- build --all
npm run cw -- test --app identity-hub
npm run cw -- build --app identity-hub
npm run cw -- workflow deploy --app identity-hub --profile preview --env-file .env.preview
npm run cw -- workflow deploy --app idea-garden --profile preview --env-file .env.preview
```

The selected application keeps its own source, dependencies, manifest, build/test lifecycle, deployment profiles and migration declarations. This repository supplies credentials and environment configuration. Applications maintained by Creator Workspace can therefore be deployed into this repository's Cloudflare account without transferring source ownership.

## Platform command reference

The shared CLI is available from this repository root:

| Command | Purpose |
| --- | --- |
| `cw apps list` / `cw apps resolve` | Discover applications across registered workspaces or resolve one app. |
| `cw test --app <id>` / `cw test --all` | Run app-declared local tests. |
| `cw build --app <id>` / `cw build --all` | Build one or all discovered applications. |
| `cw test:live --app <id> --profile <profile>` | Verify a deployed app's health and live assertions. |
| `cw deploy --app <id> --profile <profile>` | Deploy an already-built application artifact. |
| `cw workflow deploy --app <id> --profile <profile>` | Run prepare, deploy and live verification stages. |
| `cw workflow deploy --app <id> --stage <prepare\|deploy\|verify>` | Run one deployment lifecycle stage. |
| `cw migrate plan --app <id> --profile <profile>` | Inspect pending database migrations. |
| `cw migrate apply --app <id> --profile <profile>` | Apply explicitly approved migrations. |
| `cw workflow migrate plan --app <id> --profile <profile>` | Run the migration plan workflow. |
| `cw workflow migrate apply --app <id> --profile <profile>` | Run the migration apply workflow. |
| `cw validate packages` | Validate packages in the current workspace. |
| `cw diagnostics verify` | Verify the current workspace diagnostics. |
| `cw workspaces prepare` | Materialize and install the registered workspace graph. |

Prefix commands with `npm run cw --` when running them through this repository's npm script. The root package also provides the `cw:*` convenience aliases. Add `--json` where supported for machine-readable output. The selected app's manifest determines which tests, build steps, providers and migrations are available.

## Identity-dependent applications

For Idea Garden, deploy Identity Hub before deploying Idea Garden:

1. Configure your Cloudflare account, Supabase project, Identity Hub domain and secrets (see [Configuration](CONFIGURATION.md)).
2. Deploy `identity-hub` to your Preview environment.
3. Configure the application origin in `IDENTITY_ALLOWED_APP_ORIGINS` and the shared cookie parent domain. Configure the Identity Hub URL and host used by the application.
4. Configure the Idea Garden Wrangler Service Binding to target your deployed Identity Hub Worker. Confirm the Worker name matches the Identity Hub Preview/Production name in your account.
5. Deploy and verify `idea-garden`. Run its explicit migration plan/apply operations against your database when required.

The selected application's README and manifest describe its capabilities and runtime bindings. This repository owns the external accounts, secrets, domains, database and deployed resources.

## GitHub command workflow

This repository uses the same `.github/workflows/run-command.yml` as Creator Workspace `main`. It routes PR-comment and manual-dispatch commands beginning with `cw` or `npm run` through the shared execution and report-publishing workflows. PR comments use Development; manual dispatch is restricted to `main` and uses Production. The reusable workflow runs in the caller's context, so the selected Environment and deployment credentials belong to this repository.

Keep the caller workflow synchronized with Creator Workspace rather than introducing a separate command path.

## Deployment lifecycle

```text
prepare: application tests -> build
deploy:  provider deployment
verify:  application live tests
all:     prepare -> deploy -> verify
```

Dry-run does not upload a Worker or write secrets. Migrations are explicit plan/apply operations; they are not run by build, deploy, Preview deployment or application startup. Use the selected app's declared migration provider and profile.

## Troubleshooting

- **Platform workspace checkout fails:** verify that the workspace path is correct and the Creator Workspace checkout is on `main`.
- **CLI cannot find an app:** run `npm run cw -- apps list` and check the root workspace registration and source app manifest.
- **Provider package cannot resolve:** verify that the selected app declares its dependencies and the registered workspace dependencies were installed.
- **Deployment targets the wrong account:** check which caller GitHub Environment or local `.env` file supplied `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`.
- **Identity session fails:** verify the Identity Hub URL, shared cookie domain, exact allowed app origins, Hub Worker name/Service Binding, Supabase Auth configuration and matching Preview/Production secrets.
- **Live verification fails:** confirm the selected app's deployed URL and that its health endpoint reports the expected app ID and source commit.
