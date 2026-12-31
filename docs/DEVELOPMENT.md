# App operations

Run these commands from this repository root. The root scripts are the consumer-facing shortcuts for apps in this workspace and its registered workspaces. For the complete command syntax and option behavior, use the authoritative [Creator Workspace CLI reference](https://github.com/quriospace/creator-workspace/blob/main/docs/CLI.md).

## Consumer workspace validation

Run the consumer workspace integrity checks:

~~~sh
npm run validate
~~~

This validates the demo application owned by this repository: its application contract, required unit tests and native build. The platform CLI executes those checks against this workspace's app; this command does not run Creator Workspace's own package, platform or integration tests, nor validate apps registered from other workspaces.

## Demo shortcuts

The disposable demo shortcuts supply the app ID, Preview profile and `.env.preview`. Configure that file first:

~~~sh
npm run demo:resolve
npm run demo:validate
npm run demo:build
npm run demo:test
npm run demo:test:live
npm run demo:deploy:dry-run
npm run demo:deploy
~~~

- `demo:resolve` resolves the demo app.
- `demo:validate` validates the demo app contract, runs its required script checks and performs its native build using `.env.preview`. The root `npm run validate` performs the same app validation without requiring the Preview environment file.
- `demo:test` and `demo:build` remain available as standalone test/build commands.
- `demo:test:live` verifies an already deployed Preview app.
- `demo:deploy:dry-run` performs deployment preflight without uploading.
- `demo:deploy` deploys to Preview and verifies the returned URL.

The Identity Hub shortcuts deploy the shared identity application into this workspace's Preview account:

~~~sh
npm run identity:deploy:dry-run
npm run identity:deploy
~~~

For Idea Garden, deploy Identity Hub before deploying Idea Garden.

## Discover and operate registered apps

~~~sh
npm run cw:apps:list
npm run cw:apps:resolve -- --app identity-hub
npm run cw:apps:resolve -- --app idea-garden
npm run cw:build -- --app identity-hub
npm run cw:test -- --app identity-hub
npm run cw:test:live -- --app identity-hub --profile preview --env-file .env.preview
npm run cw:workflow:deploy:dry-run -- --app identity-hub --profile preview --env-file .env.preview
npm run cw:workflow:deploy -- --app identity-hub --profile preview --env-file .env.preview
npm run cw:workflow:deploy -- --app idea-garden --profile preview --env-file .env.preview
~~~

Each app keeps its own manifest, dependencies, build/test declarations, provider requirements and deployment profiles. This workspace supplies the account credentials and environment values used for deployment. See [Configuration](CONFIGURATION.md).

## Identity-dependent apps

For Idea Garden:

1. Configure your Cloudflare account, Supabase project, Identity Hub domain and secrets (see [Configuration](CONFIGURATION.md)).
2. Deploy `identity-hub` to Preview.
3. Add the application origin to `IDENTITY_ALLOWED_APP_ORIGINS` and configure the shared cookie parent domain.
4. Configure the Identity Hub URL/host and Wrangler Service Binding to target the Identity Hub Worker deployed in this account.
5. Deploy and verify `idea-garden`. Run its explicit migration plan/apply operations against your database when required.

## Creating your own apps

Use `packages/apps/demo` as a disposable reference, not as a dependency. Keep each application's manifest, Worker/browser code, build/test declarations, deployment profiles and migrations with its source workspace. Register or add the application according to the [Creator Workspace consumer setup guide](https://github.com/quriospace/creator-workspace/blob/main/governance/CONSUMER_SETUP.md).

## Troubleshooting

- **App not found:** run `npm run cw:apps:list` and check the root workspace registration and source app manifest.
- **App contract fails:** inspect the app's `creatorWorkspaceApp` declaration and run `npm run demo:validate` for the demo app.
- **Provider package cannot resolve:** verify that the app declares the dependency and that workspace preparation/install completed.
- **Deployment targets the wrong account:** check which local env file or GitHub Environment supplied `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`.
- **Live verification fails:** confirm the deployed URL and that the health endpoint reports the expected app ID and source commit.
