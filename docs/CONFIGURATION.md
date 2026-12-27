# Configuration and secrets

A consumer workspace supplies the infrastructure configuration and credentials for every application it operates—including applications discovered in registered workspaces. For example, deploying Creator Workspace's `identity-hub` or `idea-garden` from this repository uses this repository's Cloudflare account, Supabase project, GitHub Environments and secrets. The application source remains owned by its source workspace.

Create GitHub Environments named exactly `Development` and `Production`. PR comments use Development; manual dispatch from `main` uses Production. Configure separate resources and credentials in each Environment. Add Production protection/reviewers according to your deployment policy.

## Cloudflare

| Name | Type | Purpose |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Variable | Your Cloudflare account |
| `CLOUDFLARE_API_TOKEN` | Secret | Scoped token for deploying Workers and assets |

The reusable workflow reads these values from the calling repository's selected Environment. It does not use the Creator Workspace maintainers' Cloudflare credentials.

## Supabase and identity

Identity Hub and Idea Garden use a Supabase project owned/configured by the consumer workspace.

| Name | Type | Purpose |
| --- | --- | --- |
| `SUPABASE_URL` | Variable | Supabase project URL |
| `SUPABASE_PUBLISHABLE_KEY` | Variable | Browser-safe Supabase publishable key |
| `IDENTITY_PROVIDER_URL` | Variable | Supabase URL used by Identity Hub |
| `IDENTITY_PROVIDER_PUBLISHABLE_KEY` | Variable | Public key used by Identity Hub |
| `IDENTITY_COOKIE_DOMAIN` | Variable | Shared parent domain for Identity Hub and consumer apps |
| `IDENTITY_COOKIE_NAME` | Variable | Preview/Production cookie name is selected by the workflow |
| `IDENTITY_ALLOWED_APP_ORIGINS` | Variable | JSON array of exact HTTPS origins allowed to return to apps |
| `IDENTITY_HUB_URL` | Variable | Public Identity Hub URL used by applications |
| `IDENTITY_HUB_HOST` | Variable | Identity Hub hostname used for Service Binding request context |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret | Server-only Supabase service-role credential |
| `DATA_DATABASE_URL` | Secret | Supabase session-pooler PostgreSQL URL for explicit migrations |
| `IDENTITY_COOKIE_SECRET` | Secret | Identity cookie encryption secret; at least 32 random characters |

All participating app hosts must be HTTPS subdomains of the configured cookie domain. Use a domain you control and configure its DNS/custom domains in your Cloudflare account. Do not copy the example `example.com` values literally. Configure Supabase Auth and its email/redirect settings for your own Identity Hub URL.

## Turnstile and AI

| Name | Type | Purpose |
| --- | --- | --- |
| `TURNSTILE_SITE_KEY` | Variable | Public Turnstile site key |
| `TURNSTILE_SECRET_KEY` | Secret | Server-side Turnstile secret |
| `TURNSTILE_SESSION_SECRET` | Secret | Separate session-signing secret |
| `AI_ENABLED` | Variable | Enable/disable application AI; default false |
| `AI_MODEL` | Variable | Cloudflare Workers AI model identifier |

Identity Hub's Supabase Auth CAPTCHA configuration and applications' Turnstile access gates must be configured against resources you own. Keep all server-side secrets out of browser builds.

## Build-time and live-test configuration

`APP_CONFIG_*` values are public build-time configuration and are embedded in browser assets. They must never contain secrets. The Identity Hub starter values are shown in `.env.sample`; add or change public values to match your own URLs and Supabase project.

For local direct live tests, set `IDENTITY_HUB_APP_BASE_URL` or `IDEA_GARDEN_APP_BASE_URL` (the app ID uppercased with hyphens replaced by underscores, followed by `_APP_BASE_URL`). The generic `APP_BASE_URL`, when set, takes precedence. The normal `cw workflow deploy` lifecycle passes the URL returned by deployment to live verification automatically.

The GitHub reusable workflow passes `APP_BASE_URL` from the selected GitHub Environment. Set that value to the target app when running a standalone `cw test:live` command. Deploy-and-verify workflows use the URL returned by deployment.

## Local environment

Copy `.env.sample` to `.env.preview`, replace every placeholder and keep the file untracked. Pass it explicitly:

```sh
npm run cw -- workflow deploy --app identity-hub --profile preview --env-file .env.preview
npm run cw -- workflow deploy --app idea-garden --profile preview --env-file .env.preview
```

Use separate Preview and Production environment files. Never commit real environment files, credentials, database URLs or generated artifacts.
