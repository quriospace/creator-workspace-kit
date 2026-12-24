# Architecture and ownership

```text
Independent app repository
  ├── product code, Worker/browser entry points
  ├── app manifest, dependencies, build and tests
  ├── live assertions, migrations and Wrangler profiles
  └── thin GitHub command adapter
              │ pinned checkout at command time
              ▼
Creator Workspace
  ├── cw CLI, registry and contracts
  ├── generic build/test/deploy/migration operations
  ├── orchestration, providers and runtime
  └── diagnostics and observability
```

| Concern | Owner |
| --- | --- |
| Product behavior, routes, UI and business rules | Application |
| Worker/browser code and app dependencies | Application |
| Manifest and lifecycle declarations | Application |
| Build scripts, tests, live assertions and migrations | Application |
| Generic operation execution and orchestration | Creator Workspace |
| Registry, contracts, providers, capabilities and runtime | Creator Workspace |
| Checkout, GitHub permissions, secrets and environment selection | App repository workflow |

## Boundary rules

1. Applications declare; the platform executes. Keep product-specific behavior and lifecycle inputs in the app.
2. Capabilities define provider-neutral behavior; providers implement infrastructure.
3. Runtime is request-time only; do not add build/deploy orchestration to Worker code.
4. GitHub checkout, permissions, secret exposure and environment selection stay in `.github`; generic operations stay in the platform.
5. Do not vendor or copy platform source. The workflow checks out a pinned platform revision into an ignored temporary directory.
6. Declare capability/provider dependencies by package name and semver. Never import another package's `src/` by relative path.
7. Migrations are explicit plan/apply operations, never part of build, deploy or Worker startup.

The platform repository's [architecture guide](https://github.com/quriospace/creator-workspace/blob/main/docs/CREATOR_WORKSPACE_ARCHITECTURE.md) is authoritative for platform package placement.
