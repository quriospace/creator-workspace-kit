# Configuration and credentials

This workspace supplies infrastructure configuration and credentials for every application it operates, including apps discovered in registered workspaces. For example, deploying Creator Workspace's `identity-hub` or `idea-garden` from here uses this repository's Cloudflare account, Supabase project, GitHub Environments and secrets. Application source remains owned by its source workspace.

Create GitHub Environments named exactly `Development` and `Production`. Configure separate resources and credentials in each Environment, and add Production protection/reviewers according to your deployment policy.

The shared workflow's command routing, Environment selection, permissions and credential-release behavior are documented in [Creator Workspace's GitHub command workflow guide](https://github.com/quriospace/creator-workspace/blob/main/docs/GITHUB_WORKFLOWS.md). Do not duplicate that workflow policy here.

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

These values must exist in this consumer repository, not only in the source Creator Workspace repository. The reusable workflow maps the Supabase URL and publishable key to the Identity Hub Worker and public browser build. Keep server-side secrets out of browser build configuration. Do not place credentials in GitHub workflow variables or public build configuration.

### Verify configured names

The following commands list names only; GitHub does not expose stored secret values:

~~~sh
gh secret list -R quriospace/creator-workspace-kit -e Development
gh variable list -R quriospace/creator-workspace-kit -e Development
~~~

If a required secret is reported missing, confirm that the value was supplied to the environment setup/migration process and that the target repository and Environment are correct. Do not treat a successful migration command as proof that the deployment can access a value; verify the target Environment's configured names.

## Supabase and identity setup

Identity Hub and Idea Garden use a Supabase project owned/configured by this workspace. Configure Supabase Auth, email/redirect settings and CAPTCHA for the Identity Hub URL you operate.

All participating app hosts must be HTTPS subdomains of the configured cookie domain. Use a domain you control and configure its DNS/custom domains in your Cloudflare account. Do not copy the example `example.com` values literally. Add every consumer app origin to `IDENTITY_ALLOWED_APP_ORIGINS`.

## Turnstile and AI

Configure Identity Hub's Supabase Auth CAPTCHA and each application's Turnstile access gate against resources you own. Keep all server-side secrets out of browser builds. Leave `AI_ENABLED=false` unless the selected app needs Workers AI and your account is configured for it.

## Build-time and live-test configuration

`APP_CONFIG_*` values are public build-time configuration embedded in browser assets; they must never contain secrets. Example Identity Hub values are shown in `.env.sample`; change them to match your own URLs and Supabase project.

For local direct live tests, set `IDENTITY_HUB_APP_BASE_URL` or `IDEA_GARDEN_APP_BASE_URL` (the app ID uppercased with hyphens replaced by underscores, followed by `_APP_BASE_URL`). The generic `APP_BASE_URL`, when set, takes precedence. Deploy-and-verify commands use the URL returned by deployment.

## Local environment

Copy `.env.sample` to `.env.preview`, replace every placeholder and keep the file untracked. Pass it explicitly:

~~~sh
npm run cw -- workflow deploy --app identity-hub --profile preview --env-file .env.preview
npm run cw -- workflow deploy --app idea-garden --profile preview --env-file .env.preview
~~~

Use separate Preview and Production environment files. Never commit real environment files, credentials, database URLs or generated artifacts.
