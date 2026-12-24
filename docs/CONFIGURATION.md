# Configuration and secrets

## GitHub Environments

Create environments named exactly `Development` and `Production`. Add production protection/reviewers according to your deployment policy.

PR comments and dispatches from non-main branches use Development. Only manual dispatch from `main` uses Production.

## Required values in both environments

| Name | Type | Purpose |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Variable | Cloudflare account for the deployment provider |
| `APP_BASE_URL` | Variable | Worker URL used by live verification |
| `CLOUDFLARE_API_TOKEN` | Secret | Scoped token permitted to deploy the app Worker/assets |

Use separate Workers, URLs, resources and credentials for Preview and Production. The starter configs name Workers `<app-id>-preview` and `<app-id>`.

The platform supplies `SOURCE_COMMIT` as a Worker variable. Live verification checks that `/health` reports the revision being verified.

## Declaring application configuration

Add public build-time values to `creatorWorkspace.build.environment`. Declare Worker runtime variables/secrets in each profile's `runtimeBindings`. The platform forwards only declared bindings.

Never commit real environment files or put secrets in manifests, browser build variables, static assets, source code or diagnostics. `.env.sample` is illustrative only. Keep Preview and Production credentials/backing resources separate.
