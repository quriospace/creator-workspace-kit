# Configuration and secrets

Create GitHub Environments named exactly `Development` and `Production`. Add production protection/reviewers according to your deployment policy.

PR comments and dispatches from non-main branches use Development. Only manual dispatch from `main` uses Production.

## Required values in both environments

| Name | Type | Purpose |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Variable | Cloudflare account for deployment |
| `APP_BASE_URL` | Variable | Worker URL used by live verification |
| `CLOUDFLARE_API_TOKEN` | Secret | Scoped deployment token |

Use separate Workers, URLs, resources and credentials for Preview and Production. Wrangler configs name Workers `<app-id>-preview` and `<app-id>`.

The platform supplies `SOURCE_COMMIT`; each Wrangler profile declares `APP_ID`. Live verification checks both values at `/health`.

Add public build-time values to `creatorWorkspaceApp.build.environment`. Declare Worker runtime variables/secrets in each profile's `runtimeBindings`. Never commit secrets or real environment files; `.env.sample` is illustrative only.
