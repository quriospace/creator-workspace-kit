# Architecture and ownership

## Workspace layout

Every repository is an ordinary workspace beneath one common parent:

```text
root/
└── workspaces/
    ├── creator-workspace/
    └── creator-workspace-kit/
```

The kit root `package.json` registers Creator Workspace using a relative path, repository name and `main` branch. The same declaration drives local registry discovery and GitHub Actions checkout. There is no special `.creator-platform.json` file or platform-only workflow mode.

## Ownership

| Concern | Owner |
| --- | --- |
| Product behavior, routes, UI, Worker code and app dependencies | Application |
| Application manifest, build scripts, tests and live assertions | Application |
| CLI, registry, contracts and workspace discovery | Creator Workspace |
| Generic operation execution and orchestration | Creator Workspace |
| Deployment, migration and runtime providers | Creator Workspace |
| Shared GitHub command workflow, diagnostics and reporting | Creator Workspace |
| PR-comment/manual-dispatch triggers | Calling workspace |

## Execution

The CLI is invoked from the workspace that owns the selected application. It discovers the current workspace and its registered workspace graph. The reusable GitHub workflow checks out the caller and all registered remote workspaces beneath `root/workspaces`, then installs dependencies independently in each workspace.

Each workspace retains its own package manifest, lockfile and `node_modules`. Registration does not copy source, merge dependencies or make another workspace's packages automatically available. Apps declare the providers and capabilities they consume in their own package manifest.

## GitHub Actions ownership

This repository owns only its PR-comment and manual-dispatch trigger. Creator Workspace owns the reusable workflow, composite actions and execution implementation. Both the workflow reference and runtime CLI workspace follow Creator Workspace `main`. For the exact trigger rules, job permissions, artifacts and credential boundaries, see [Platform integration](PLATFORM_INTEGRATION.md).
