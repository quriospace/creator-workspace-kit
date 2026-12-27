# Configuration and secrets

A consumer workspace supplies the infrastructure configuration and credentials for every application it operates—including applications discovered in registered workspaces. For example, deploying Creator Workspace's `identity-hub` or `idea-garden` from this repository uses this repository's Cloudflare account, Supabase project, GitHub Environments and secrets. The application source remains owned by its source workspace.

Create GitHub Environments named exactly `Development` and `Production`. These Environments are used by the **`cw ...` command route only**:

- PR-comment `cw ...` commands select **Development**.
- Manual `cw ...` commands dispatched from `main` select **Production** and receive the deployment credentials/secrets configured there.
- `npm run ...` commands do **not** attach either Environment and do not receive deployment credentials/secrets. This remains true for manual `npm run ...` dispatches from `main`; manual dispatch alone does not grant Production access.

Configure separate resources and credentials in each Environment. Add Production protection/reviewers according to your deployment policy.

## GitHub Environment variables

| Name | Purpose |
| --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account |
| `APP_BASE_URL` | Fallback URL for a direct `cw test:live` command |
| `SUPABASE_URL` | Supabase project URL; mapped to Identity Hub's `IDENTITY_PROVIDER_URL` |
| `SUPABASE_PUBLISHABLE_KEY` | Browser-safe Supabase key; mapped to Identity Hub's provider key |
| `IDENTITY_COOKIE_DOMAIN` | Shared parent domain for Identity Hub and consumer apps |
| `IDENTITY_ALLOWED_APP_ORIGINS` | JSON array of exact HTTPS origins allowed to return to apps |
| `IDENTITY_HUB_URL` | Public Identity Hub URL used by applications and browser build |
| `IDENTITY_HUB_HOST` | Identity Hub hostname used for Service Binding request context |
| `TURNSTILE_SITE_KEY` | Public Turnstile site key |
| `AI_ENABLED` | Enable/disable application AI; default false |
| `AI_MODEL` | Cloudflare Workers AI model identifier |

## GitHub Environment secrets

| Name | Purpose |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Scoped token for deploying Workers and assets in your Cloudflare account |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase service-role credential |
| `DATA_DATABASE_URL` | Supabase session-pooler PostgreSQL URL for explicit migrations |
| `IDENTITY_COOKIE_SECRET` | Identity cookie encryption secret; at least 32 random characters |
| `TURNSTILE_SECRET_KEY` | Server-side Turnstile secret |
| `TURNSTILE_SESSION_SECRET` | Separate session-signing secret |

The reusable workflow maps `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` to the Identity Hub Worker and its public browser build. It selects `IDENTITY_COOKIE_NAME` automatically for Preview/Production. It reads all deployment credentials from the calling repository's selected Environment; it does not use Creator Workspace maintainers' Cloudflare or Supabase credentials.

### Verify the selected Environment

The credentials must exist in this consumer repository, not only in the source Creator Workspace repository. For a PR-comment deployment, the selected Environment is exactly `Development`. Check the target repository's secret and variable names with:

```sh
gh secret list -R quriospace/creator-workspace-kit -e Development
gh variable list -R quriospace/creator-workspace-kit -e Development
```

These commands show names only; GitHub does not expose stored secret values. A successful migration command is not sufficient evidence by itself. The migration tool in Creator Workspace reads both repository-scoped and environment-scoped secrets from its configured source repository, then writes them into the configured target Environment and re-reads the target to verify copied names. This matters because Creator Workspace may expose repository-level secrets to its own reusable workflow, while a consumer deployment reads credentials from the consumer repository's selected Environment. If a deployment still reports a required secret as missing, confirm that the value was supplied in the migration input file and that the migration source, target repository and target Environment are correct. Do not place credentials in workflow variables or public build configuration.

## Supabase and identity setup

Identity Hub and Idea Garden use a Supabase project owned/configured by the consumer workspace. Configure Supabase Auth, email/redirect settings and CAPTCHA for the Identity Hub URL you operate.

All participating app hosts must be HTTPS subdomains of the configured cookie domain. Use a domain you control and configure its DNS/custom domains in your Cloudflare account. Do not copy the example `example.com` values literally. Add every consumer app origin to `IDENTITY_ALLOWED_APP_ORIGINS`.

## Turnstile and AI

Identity Hub's Supabase Auth CAPTCHA configuration and applications' Turnstile access gates must be configured against resources you own. Keep all server-side secrets out of browser builds. Leave `AI_ENABLED=false` unless the selected app needs Workers AI and your account is configured for it.

## Build-time and live-test configuration

`APP_CONFIG_*` values are public build-time configuration and are embedded in browser assets. They must never contain secrets. Example Identity Hub values are shown in `.env.sample`; change them to match your own URLs and Supabase project.

For local direct live tests, set `IDENTITY_HUB_APP_BASE_URL` or `IDEA_GARDEN_APP_BASE_URL` (the app ID uppercased with hyphens replaced by underscores, followed by `_APP_BASE_URL`). The generic `APP_BASE_URL`, when set, takes precedence. The normal `cw workflow deploy` lifecycle passes the URL returned by deployment to live verification automatically.

The GitHub reusable workflow passes `APP_BASE_URL` from the selected GitHub Environment. Set that value to the target app when running a standalone `cw test:live` command. Deploy-and-verify workflows use the URL returned by deployment.

## Local environment

Copy `.env.sample` to `.env.preview`, replace every placeholder and keep the file untracked. Pass it explicitly:

```sh
npm run cw -- workflow deploy --app identity-hub --profile preview --env-file .env.preview
npm run cw -- workflow deploy --app idea-garden --profile preview --env-file .env.preview
```

Use separate Preview and Production environment files. Never commit real environment files, credentials, database URLs or generated artifacts.
