# Platform integration

## Workspace registration

The root `package.json` is the single source of truth for the workspace graph:

```json
{
  "creatorWorkspace": {
    "contractVersion": 1,
    "appId": "starter-app",
    "workspaces": [
      {
        "path": "../creator-workspace",
        "repository": "quriospace/creator-workspace",
        "ref": "main"
      }
    ]
  }
}
```

The Creator Workspace dependency always follows the `main` branch. This applies to local workspace setup and GitHub Actions. Do not pin a commit SHA or release version: standalone workspaces should run the current platform CLI, packages and contracts rather than silently staying on an older platform revision.

For local development, keep `../creator-workspace` checked out on `main` and fast-forward it before working:

```sh
git -C ../creator-workspace switch main
git -C ../creator-workspace pull --ff-only origin main
```

The workspace preparation action clones public Creator Workspace from `main` for GitHub runs. Each workspace retains its own lockfile and `node_modules`; dependencies are installed independently with lifecycle scripts disabled.

## End-user command workflow

The kit carries the same `.github/workflows/run-command.yml` file as Creator Workspace `main`. This is intentional: GitHub loads the caller workflow from the consumer repository's default branch, while the reusable execution and reporting implementation is shared from Creator Workspace.

Keep the caller workflow in sync with Creator Workspace. It exposes the same user-facing behavior:

- PR comments beginning with `cw ` use the CW command workflow.
- PR comments beginning with `npm run ` use the npm command workflow.
- Manual dispatch from `main` accepts either command form.
- Both command types use the same shared report publisher.
- The same least-privilege job permissions and source-revision resolution apply.

The reusable workflow runs in the caller's context. Therefore the kit repository owns the Development/Production GitHub Environments, their protection rules, deployment credentials and generated `GITHUB_TOKEN`.

## Credential boundaries

The caller workflow defaults to `permissions: {}`. Each command job grants the reusable workflow only `contents: read` and `pull-requests: read`. The reusable workflow scopes permissions by job:

- The resolver job has `contents: read` and `pull-requests: read` for PR metadata lookup and source checkout.
- The execution job has `permissions: {}`. Its `github.token` context has no repository permissions. CLI preparation, diagnostics and PR-controlled command execution run only in this job.
- The caller's publisher job has only `pull-requests: write` to publish the completed report.

The caller checkout uses `persist-credentials: false`; its source is transferred to the execution job without the `.git` directory. The Creator Workspace repository is public, so the workspace graph action clones it anonymously. Dependency installation uses `--ignore-scripts`.

The Development/Production Environment is attached only to the execution job. Deployment credentials are exposed to command execution after the selected Environment's protection rules have been satisfied. PR-controlled code can access those credentials; Environment approval is not a sandbox.

## Naming conventions

Workflow-call inputs and composite-action inputs/outputs use kebab-case consistently. Values mapped into process environments use `UPPER_SNAKE_CASE`; JavaScript implementation variables use camelCase. GitHub output references containing hyphens use bracket notation.
