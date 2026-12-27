# Architecture and ownership

## Workspace layout

Each repository is an ordinary workspace beneath one common parent:

~~~text
workspaces/
├── creator-workspace/
└── <this-repository>/
~~~

The root `package.json` registers Creator Workspace using a relative path, repository name and `main` branch. The same declaration drives local discovery and GitHub Actions checkout.

## Ownership

| Concern | Owner |
| --- | --- |
| Product behavior, routes, UI, Worker code and application dependencies | Application's source workspace |
| Application manifest, build scripts, tests and live assertions | Application's source workspace |
| CLI, registry, contracts, workspace discovery and generic operations | Creator Workspace platform |
| Deployment, migration and runtime provider implementations | Creator Workspace platform |
| Infrastructure, credentials, domains and deployment targets | Executing workspace |
| GitHub Environments and deployment credentials | Executing workspace |
| End-user command workflow and reusable execution/reporting implementation | Shared Creator Workspace workflow |

A workspace owns its source; it does not have to own the infrastructure where that source is deployed. This repository supplies the deployment account and configuration for any selected application in its registered workspace graph.

## Disposable demo app

`packages/apps/demo` is a complete, disposable reference app. It demonstrates the app manifest, contract version, build lifecycle, local/live tests, Cloudflare deployment provider, deployment profiles and runtime bindings. It is not a required foundation for consumer apps and can be removed at any time.

Use its structure as a reference when creating an app for your product. The root scripts operate on an app ID, so the same commands work for `demo`, `identity-hub`, `idea-garden` or another app discovered in the registered graph.

## Cross-workspace applications

The CLI discovers applications in this repository and all registered workspaces. The root commands provide a consumer-facing interface:

~~~sh
npm run apps:list
npm run apps:resolve -- --app identity-hub
npm run app:test -- --app identity-hub
npm run app:build -- --app identity-hub
npm run app:deploy -- --app identity-hub --profile preview --env-file .env.preview
npm run app:deploy -- --app idea-garden --profile preview --env-file .env.preview
~~~

Resolving an app validates its manifest and contract. The source workspace retains its application manifest, dependencies, build scripts, tests, Wrangler configuration and migrations. The platform installs dependencies separately in each workspace and runs the selected application's declared lifecycle. No source, lockfile or `node_modules` is copied or merged.

The selected app's deployment profile defines its deployment resources; Cloudflare credentials and runtime configuration come from this repository's local environment or GitHub Environment. This allows applications maintained by Creator Workspace to run in a separately owned Cloudflare account.

## Identity dependencies

Identity Hub is an application in the Creator Workspace workspace graph. Applications using shared identity depend on the Hub being deployed to this repository's account and configured for its domains.

For Idea Garden, deploy and configure Identity Hub first. Then configure the app's Identity Hub URL/host, allowed origin, cookie domain and Cloudflare Service Binding to point to this repository's Identity Hub Worker. Application source and manifest remain in Creator Workspace; deployment and backing services belong to this repository.

## GitHub Actions ownership

The repository uses the same end-user `run-command.yml` as Creator Workspace. It routes `cw` and `npm run` commands to shared command workflows and the report publisher. GitHub executes reusable workflows in the caller's context, so this repository's Development/Production Environments, deployment credentials and generated `GITHUB_TOKEN` govern the run—even when application source is in another repository.
