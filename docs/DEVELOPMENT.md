# App operations

Run commands from this repository root. These scripts are the consumer-facing interface for operating any app discovered in this workspace or a registered workspace. Pass options after `--`.

## Workspace validation

Run the complete non-deployment workspace integrity sequence locally:

~~~sh
npm run validate:workspace
~~~

The same command can be posted as one PR comment. The generic npm command workflow checks out the exact PR head, prepares the registered workspace graph, installs from the root lockfile with `npm ci`, runs this declared script and publishes one consolidated result. The script runs workspace tests/build through npm, then invokes each Creator Workspace operation directly through `npm run cw`: app discovery, demo resolution/package validation/tests/build, and resolution of the registered Identity Hub and Idea Garden apps. Output labels distinguish standard npm lifecycle steps from direct Creator Workspace CLI steps and show each command before it runs. It does not deploy apps or run live tests against deployed infrastructure. No workflow changes are needed when the script's checks change.

## Demo app shortcuts

The disposable demo has shortcuts with its app ID, Preview profile and `.env.preview` already supplied. Copy `.env.sample` to `.env.preview` and configure it first.

~~~sh
npm run identity:deploy:dry-run
npm run identity:deploy
npm run demo:resolve
npm run demo:validate
npm run demo:build
npm run demo:test
npm run demo:test:live
npm run demo:deploy:dry-run
npm run demo:deploy
~~~

- `demo:resolve` resolves the demo app and checks its contract.
- `demo:validate` runs package validation for the demo app package (its declared `must` checks: tests and build).
- `identity:deploy:dry-run` and `identity:deploy` deploy the registered Identity Hub app to this workspace's Preview account; Identity Hub should be deployed before apps that depend on it.
- `demo:build` and `demo:test` run its declared local lifecycle with `.env.preview`.
- `demo:test:live` verifies an already deployed Preview app.
- `demo:deploy:dry-run` performs deployment preflight without uploading.
- `demo:deploy` runs the Preview prepare, deploy and live-verification workflow.

## Discover and inspect apps

~~~sh
npm run apps:list
npm run apps:resolve -- --app identity-hub
npm run apps:resolve -- --app idea-garden
~~~

- `apps:list` discovers apps across the registered workspace graph and reports their source workspace.
- `apps:resolve` resolves an app by ID or path.
- Package validation is available through `npm run demo:validate`; it is scoped to the consumer-owned demo package. Registered workspaces make apps discoverable but do not join their package-validation graphs.

## Build and test

~~~
npm run app:build -- --app identity-hub
npm run app:test -- --app identity-hub
npm run app:test:live -- --app identity-hub --profile preview --env-file .env.preview
~~~

The selected app's manifest determines its build command, local tests, live tests, provider dependencies, capabilities and deployment profiles. Each app keeps its own dependencies and lifecycle declarations in its source workspace.

## Dry-run and deploy

~~~
npm run app:deploy:dry-run -- --app identity-hub --profile preview --env-file .env.preview
npm run app:deploy -- --app identity-hub --profile preview --env-file .env.preview
~~~

The dry-run executes preparation, tests, build and provider preflight checks. It does not upload a Worker, write secrets or activate routes. A normal deploy runs prepare → deploy → live verification.

The same commands can target apps maintained elsewhere:

~~~
npm run app:deploy -- --app idea-garden --profile preview --env-file .env.preview
~~~

The source app's deployment profile and provider declaration determine how it is deployed. This repository supplies the account credentials and environment values. No Creator Workspace maintainer credentials are used.

## Identity-dependent apps

For Idea Garden, deploy Identity Hub before deploying Idea Garden:

1. Configure your Cloudflare account, Supabase project, Identity Hub domain and secrets (see [Configuration](CONFIGURATION.md)).
2. Deploy `identity-hub` to your Preview environment.
3. Configure the application origin in `IDENTITY_ALLOWED_APP_ORIGINS` and the shared cookie parent domain. Configure the Identity Hub URL and host used by the application.
4. Configure the Idea Garden Wrangler Service Binding to target your deployed Identity Hub Worker. Confirm the Worker name matches the Identity Hub Preview/Production name in your account.
5. Deploy and verify `idea-garden`. Run its explicit migration plan/apply operations against your database when required.

## Creating your own apps

Use `packages/apps/demo` as a reference, not as a dependency. A consumer app owns its:

- `creatorWorkspaceApp` manifest and contract version;
- build command and generated artifact declaration;
- local and live test declarations;
- provider dependencies, capabilities and deployment profiles;
- app-specific runtime bindings, Worker code and migrations.

Add the app under `packages/apps/<app-id>`, give it a unique ID, and declare the providers and capabilities it uses in its own package manifest. The workspace-level scripts above operate on the ID; they do not assume the app is the demo.

## GitHub command workflow

This repository uses the same `.github/workflows/run-command.yml` as Creator Workspace `main`. It routes PR-comment and manual-dispatch commands beginning with `cw` or `npm run` through the shared execution and report-publishing workflows.

- PR-comment `cw ...` commands use the caller repository's **Development** Environment.
- Manual `cw ...` dispatches are restricted to `main` and use the **Production** Environment, including its configured deployment credentials/secrets.
- The `npm run ...` route executes only the declared root npm script after registered workspace preparation. It does not attach Development or Production and receives no deployment credentials/secrets for either PR-comment or manual dispatch. For example, manually dispatching `npm run validate:workspace` remains unprivileged; it does not become a Production operation.
- Both routes publish their command result through the shared report workflow; report publishing does not change the execution job's credential boundary.

## Troubleshooting

- **App not found:** run `npm run apps:list` and check the root workspace registration and source app manifest.
- **App contract fails:** run `npm run demo:validate`; inspect the package validation result and the app's `creatorWorkspaceApp` declaration.
- **Provider package cannot resolve:** verify that the selected app declares its dependencies and the registered workspace dependencies were installed.
- **Deployment targets the wrong account:** check which caller GitHub Environment or local env file supplied `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`.
- **Live verification fails:** confirm the selected app's deployed URL and that its health endpoint reports the expected app ID and source commit.
