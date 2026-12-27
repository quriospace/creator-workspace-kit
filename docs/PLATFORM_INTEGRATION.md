# Platform integration and security

## Workspace registration

The root `package.json` is the single source of truth for the workspace graph:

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

The Creator Workspace dependency follows `main` for local workspace setup and GitHub Actions. Do not pin a commit SHA or release version: this workspace uses the current platform CLI, packages and contracts.

For local development, fast-forward the sibling checkout before working:

~~~sh
git -C ../creator-workspace switch main
git -C ../creator-workspace pull --ff-only origin main
~~~

GitHub workspace preparation clones public Creator Workspace from `main`. Each workspace retains its own lockfile and `node_modules`; dependencies are installed independently with lifecycle scripts disabled.

## End-user command workflow

`.github/workflows/run-command.yml` is kept identical to Creator Workspace `main`. GitHub loads the caller workflow from this repository's default branch, while execution and report publishing are shared from Creator Workspace.

It provides the same user-facing behavior:

- PR comments beginning with `cw ` use the CW command workflow.
- PR comments beginning with `npm run ` use the npm command workflow.
- Manual dispatch from `main` accepts either command form.
- Both command types use the shared report publisher.
- The same least-privilege job permissions and source-revision resolution apply.

The reusable workflow runs in the caller's context. This repository therefore owns the Development/Production GitHub Environments, protection rules, deployment credentials and generated `GITHUB_TOKEN`.

## Credential boundaries

The command route determines whether deployment credentials are available. Manual dispatch does not itself grant privileges.

| Command | Trigger | GitHub Environment | Deployment credentials |
| --- | --- | --- | --- |
| `cw ...` | PR comment | Development | Yes, subject to Environment protection |
| `cw ...` | Manual dispatch from `main` | Production | Yes, subject to Environment protection |
| `npm run ...` | PR comment | None | No |
| `npm run ...` | Manual dispatch from `main` | None | No |

The `cw ...` route is the only route that attaches a GitHub Environment. The `npm run ...` route runs the declared root npm script after workspace preparation and remains unprivileged even during manual dispatch from `main`. Both routes may publish a report; report publishing does not change the execution job's credential boundary.

The caller workflow defaults to `permissions: {}`. Each command job grants the reusable workflow only `contents: read` and `pull-requests: read`. The reusable workflow scopes permissions by job:

- The resolver job has `contents: read` and `pull-requests: read` for PR metadata lookup and source checkout.
- The execution job has `permissions: {}`. CLI preparation, diagnostics and PR-controlled command execution run only in this job.
- The caller's publisher job has only `pull-requests: write` to publish the completed report.

The caller checkout uses `persist-credentials: false`; source is transferred without the `.git` directory. Creator Workspace is public, so workspace preparation clones it anonymously. Dependency installation uses `--ignore-scripts`.

A GitHub Environment is attached only to **CW command execution**: PR-comment `cw ...` runs use Development, and manual `cw ...` dispatches from `main` use Production. The `npm run ...` execution job never attaches an Environment and never receives deployment secrets, regardless of whether it was started by a PR comment or manual dispatch. Deployment credentials are exposed to the CW execution job only after the selected Environment's protection rules. PR-controlled code running through that privileged CW route can access those credentials; Environment approval is the credential-release boundary, not a sandbox.

## Naming conventions

Workflow-call inputs and composite-action inputs/outputs use kebab-case. Process environment variables use `UPPER_SNAKE_CASE`; JavaScript variables use camelCase. GitHub output references containing hyphens use bracket notation.
