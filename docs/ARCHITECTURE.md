# Architecture and ownership

```text
Standalone workspace (this repository)
  ├── package.json: npm workspaces + creatorWorkspace registration
  ├── packages/apps/<app-id>: application code, manifest and dependencies
  ├── .github/workflows/cw-command.yml: thin caller; no duplicated runner logic
  └── .creator-workspace/: pinned Creator Workspace checkout (ignored)
              │ reusable command workflow + registry discovery; no source staging
              ▼
Creator Workspace: CLI, registry, contracts, operations, orchestration, providers, runtime and diagnostics
```

| Concern | Owner |
| --- | --- |
| Product behavior, routes, UI, Worker code and app dependencies | Application |
| Manifest, build scripts, tests, live assertions and migrations | Application |
| Generic operation execution and orchestration | Creator Workspace |
| Registry, contracts, providers, capabilities and runtime | Creator Workspace |
| Command workflow, revision resolution, diagnostics and reporting | Creator Workspace reusable workflow |
| Trigger selection and pinned workflow reference | Standalone workflow |
| GitHub permissions, secrets and environment selection | Calling workflow context / GitHub Environments |

## Workspace model

The standalone root is the CLI working directory. Its root `package.json` registers `.creator-workspace` under `creatorWorkspace.workspaces` and separately declares npm workspaces for `packages/apps/*`. Registry registration controls discovery; npm workspaces install this repository's own app packages.

The registry discovers apps from both workspaces. Each app retains its actual owning workspace and root. The CLI does not change directory to `.creator-workspace`, copy application source, combine lockfiles or merge `node_modules`.

## Workflow reuse

The kit workflow contains only the two entry triggers and a call to the pinned Creator Workspace reusable workflow. The platform workflow owns authorization, exact revision checkout, pin/manifest validation, separate dependency installation, CLI preparation/execution, diagnostics, result reporting and PR comments. Keep its static `uses` SHA and `.creator-platform.json` ref synchronized.

## Boundary rules

1. Applications declare; the platform executes. Keep product-specific behavior and lifecycle inputs in the app.
2. Capabilities define provider-neutral behavior; providers implement infrastructure.
3. Runtime is request-time only; do not add build/deploy orchestration to Worker code.
4. GitHub checkout, permissions, secret exposure and environment selection stay in the calling workflow context.
5. Do not vendor platform source or duplicate the platform command workflow. The reusable workflow checks out a pinned revision into ignored `.creator-workspace/`.
6. Apps declare providers/capabilities they consume. Workspace registration alone does not expose packages or install app dependencies.
7. Migrations are explicit plan/apply operations, never part of build, deploy or Worker startup.

See the platform [architecture guide](https://github.com/quriospace/creator-workspace/blob/main/docs/CREATOR_WORKSPACE_ARCHITECTURE.md) and [workspace model](https://github.com/quriospace/creator-workspace/blob/main/docs/WORKSPACES.md).
