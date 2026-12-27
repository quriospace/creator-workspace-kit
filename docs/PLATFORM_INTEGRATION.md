# Platform integration

This document covers only how this consumer repository connects to the sibling Creator Workspace checkout and its reusable GitHub workflows. Platform behavior is documented in the sibling repository; do not reproduce it here.

## Workspace registration

The root `package.json` registers the platform checkout:

~~~json
{
  "creatorWorkspace": {
    "contractVersion": 1,
    "appId": "demo",
    "workspaces": [
      {
        "path": "../creator-workspace",
        "repository": "quriospace/creator-workspace",
        "ref": "main"
      }
    ]
  }
}
~~~

The expected local layout is two sibling directories, `creator-workspace` and `creator-workspace-kit`, beneath one parent. Keep the Creator Workspace checkout on `main` and fast-forward it before use:

~~~sh
git -C ../creator-workspace switch main
git -C ../creator-workspace pull --ff-only origin main
~~~

Install each repository independently. Keep each lockfile and `node_modules` in its own repository; do not copy platform packages into this workspace.

The registration is consumed by Creator Workspace's registry and workspace-preparation packages. See the authoritative [workspace model](https://github.com/quriospace/creator-workspace/blob/main/docs/WORKSPACES.md) for registration fields, graph traversal, source materialization and dependency preparation.

## GitHub Actions caller integration

`.github/workflows/run-command.yml` is this repository's caller workflow and should remain aligned with Creator Workspace `main`. It invokes the shared `cw` and npm reusable workflows and publishes PR-comment results. Keep repository-specific infrastructure and deployment settings in this repository's GitHub Environments.

Do not copy reusable-workflow internals, job sequencing, revision selection, permission rules or credential-boundary explanations here. The single authoritative reference for those details is [Creator Workspace GitHub command workflows](https://github.com/quriospace/creator-workspace/blob/main/docs/GITHUB_WORKFLOWS.md).

For the variables and secrets this consumer must configure, see [Configuration](CONFIGURATION.md).
