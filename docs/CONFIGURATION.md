# Configuration and secrets

Create GitHub Environments named exactly `Development` and `Production`. PR comments use Development; manual dispatch is accepted only from `main` and uses Production. Use separate Cloudflare resources and least-privilege credentials for each environment. Add Production protection/reviewers according to your deployment policy.

## Required GitHub settings

| Type | Name | Purpose |
| --- | --- | --- |
| Variable | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account identifier |
| Secret | `CLOUDFLARE_API_TOKEN` | Scoped token for Worker deployment |

These are the only Cloudflare settings required by the starter application. Add other variables or secrets only when your application declares a capability or provider that needs them.

## Optional live-test URL

Set the `APP_BASE_URL` variable when running `cw test:live` against an already deployed application. It must be an HTTPS URL. The normal `cw workflow deploy` path passes the URL returned by the deployment provider to live verification automatically, so it does not need a preconfigured URL.

## Local environment file

Copy `.env.sample` to `.env.preview` and replace the placeholders. Keep `.env.preview` untracked. Pass it explicitly to local commands:

```sh
npm run cw -- workflow deploy --app my-product --profile preview --env-file .env.preview
```

Never put credentials in `APP_CONFIG_*` build-time values or commit real environment files.
