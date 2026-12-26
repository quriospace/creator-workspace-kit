# Configuration and secrets

Create GitHub Environments named exactly `Development` and `Production`. Add the settings below to both environments. Use separate Workers, URLs, Supabase resources and least-privilege credentials for Preview and Production. Add Production protection/reviewers according to your deployment policy.

PR comments use Development. Manual dispatch is accepted only from `main` and uses Production; dispatches from other branches are ignored.

## GitHub variables

| Name | Purpose |
| --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account identifier |
| `APP_BASE_URL` | Worker URL used by live verification when an app-specific URL is not supplied |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_PUBLISHABLE_KEY` | Public Supabase key |
| `IDENTITY_PROVIDER_URL` | Supabase URL used by the Identity Hub Worker |
| `IDENTITY_PROVIDER_PUBLISHABLE_KEY` | Public key used by the Identity Hub Worker |
| `IDENTITY_COOKIE_DOMAIN` | Shared cookie domain |
| `IDENTITY_COOKIE_NAME` | Preview/Production cookie name is selected by the workflow |
| `IDENTITY_ALLOWED_APP_ORIGINS` | JSON array of allowed app origins |
| `TURNSTILE_SITE_KEY` | Public Turnstile site key |
| `IDENTITY_HUB_URL`, `IDENTITY_HUB_HOST` | Identity Hub URL and host |
| `AI_ENABLED`, `AI_MODEL` | Optional AI runtime settings |

## GitHub secrets

| Name | Purpose |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Scoped Cloudflare deployment token |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service-role credential |
| `DATA_DATABASE_URL` | Supabase session-pooler PostgreSQL URL |
| `IDENTITY_COOKIE_SECRET` | Identity cookie signing secret (at least 32 random characters) |
| `TURNSTILE_SECRET_KEY` | Turnstile server-side secret |
| `TURNSTILE_SESSION_SECRET` | Separate Turnstile session secret (at least 32 random characters) |

Creator Workspace is public, so the workflow checks it out anonymously from `main`; no platform checkout token is required. The reusable workflow exposes deployment/database secrets only to the command execution step. Workspace installation and command preparation do not receive those secrets.

## Local environment file

Copy `.env.sample` to `.env.preview` and replace placeholders. Keep `.env.preview` untracked. The sample contains the platform's full variable contract; remove values unused by your application only after checking the app manifests and providers.

`APP_CONFIG_*` values are public build-time configuration and must never contain secrets. Declare them in `creatorWorkspaceApp.build.environment`. Declare runtime Worker variables/secrets in each deployment profile's `runtimeBindings`. The platform supplies `SOURCE_COMMIT`; Wrangler configs supply `APP_ID`.
