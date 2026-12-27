# Architecture and ownership

## Workspace layout

Keep the repositories as siblings beneath a common parent:

~~~text
workspaces/
├── creator-workspace/
└── creator-workspace-kit/
~~~

The root `package.json` registers `../creator-workspace` on `main`. Keep the sibling checkout on that branch and install dependencies independently in each repository. See [Setup](GETTING_STARTED.md).

## Ownership

| Concern | Owner |
| --- | --- |
| Product behavior, routes, UI and Worker code | Application's source workspace |
| App manifest, dependencies, build/test declarations and migrations | Application's source workspace |
| Shared CLI, contracts, capabilities, providers, runtime and operations | Creator Workspace |
| Infrastructure, domains, deployment targets and credentials | This consumer workspace |
| GitHub Environments and consumer deployment settings | This consumer workspace |

A workspace can own application source without owning the infrastructure where it is deployed. This repository supplies its own account configuration and credentials for any selected app in the registered workspace graph.

For platform package boundaries and cross-workspace discovery rules, use the authoritative [Creator Workspace architecture](https://github.com/quriospace/creator-workspace/blob/main/docs/CREATOR_WORKSPACE_ARCHITECTURE.md) and [workspace model](https://github.com/quriospace/creator-workspace/blob/main/docs/WORKSPACES.md).

## Disposable demo

`packages/apps/demo` is a disposable reference app for checking this consumer workspace's setup. It demonstrates a small Worker, static assets, health endpoint and separate Preview/Production Wrangler configurations. It is not a required dependency or template that must remain in the repository; replace or remove it when no longer useful.

## Applications with shared identity

Identity Hub is maintained in Creator Workspace but can be deployed using this repository's infrastructure and credentials. Deploy and configure Identity Hub before deploying consumer apps that depend on its shared session.

For Idea Garden, configure the Hub URL/host, allowed application origin, shared cookie domain and Cloudflare Service Binding to point to the Identity Hub Worker deployed in this account. Keep application source and manifest changes in the owning source workspace; keep account-specific deployment configuration here. See [Configuration](CONFIGURATION.md) and [App operations](DEVELOPMENT.md).
