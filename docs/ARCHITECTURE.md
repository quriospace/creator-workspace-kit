# Architecture and ownership

## Workspace layout

Every repository is an ordinary workspace beneath one common parent:

```text
root/
└── workspaces/
    ├── creator-workspace/
    └── creator-workspace-kit/
```

The kit root `package.json` registers Creator Workspace using a relative path, repository name and `main` branch. The same declaration drives local discovery and GitHub Actions checkout. There is no special platform pin file or platform-only workflow mode.

## Ownership

| Concern | Owner |
| --- | --- |
| Product behavior, routes, UI, Worker code and app dependencies | Application's source workspace |
| Application manifest, build scripts, tests and live assertions | Application's source workspace |
| CLI, registry, contracts, workspace discovery and generic operations | Creator Workspace platform |
| Deployment, migration and runtime provider implementations | Creator Workspace platform |
| Application infrastructure, credentials, domains and deployment targets | Executing consumer workspace |
| PR-comment/manual-dispatch triggers, GitHub Environments and result publishing adapter | Executing consumer workspace |

A workspace owns its source; it does not have to own the infrastructure where that source is deployed. The consumer workspace supplies the deployment account and application configuration for every selected app in its registered workspace graph.

## Cross-workspace applications

The CLI discovers applications in the current workspace and all registered workspaces. The consumer can list, build, test and deploy an application by ID regardless of which registered workspace owns its source:

```sh
npm run cw -- apps list
npm run cw -- test --app identity-hub
npm run cw -- build --app identity-hub
npm run cw -- workflow deploy --app identity-hub --profile preview --env-file .env.preview
npm run cw -- workflow deploy --app idea-garden --profile preview --env-file .env.preview
```

The source workspace retains its application manifest, dependencies, build scripts, tests, Wrangler configuration and migrations. The platform installs dependencies separately in each workspace and runs the selected app's declared lifecycle. No source, lockfile or `node_modules` is copied or merged.

This is how a consumer can deploy Creator Workspace-maintained applications into a different Cloudflare account. The selected app's Wrangler profile defines the deployment resources; the Cloudflare credentials and runtime configuration are supplied by the consumer's local environment or GitHub Environment.

## Identity and application dependencies

Identity Hub is a deployable application in the Creator Workspace workspace graph. Applications that use shared identity depend on the Hub being deployed to the consumer's own account and configured for the consumer's domain.

For the reference Idea Garden application, deploy and configure Identity Hub first. Then configure the app's Identity Hub URL/host, allowed origin, cookie domain and Cloudflare Service Binding to point to the consumer's Identity Hub Worker. The app's source and manifest remain in Creator Workspace; its deployment and backing services belong to the consumer.

## GitHub Actions ownership

This repository owns its PR-comment/manual-dispatch triggers, GitHub Environments, deployment credentials and thin result-publishing adapter. Creator Workspace owns the reusable workflow, composite actions, command execution and report generation. The reusable workflow runs in the caller's workflow context, so the caller's Cloudflare/Supabase configuration and GitHub Environments govern deployments—even when the selected application source is in another repository.
