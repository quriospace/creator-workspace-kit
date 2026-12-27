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

## Reusable workflow and report publishing

The kit workflow owns the PR-comment/manual-dispatch triggers and a small result-publishing job. It calls the shared execution workflow:

```yaml
uses: quriospace/creator-workspace/.github/workflows/run-cw-command.yml@main
```

GitHub loads the reusable workflow and its composite actions directly from Creator Workspace `main`. No separate checkout is performed just to run orchestration scripts. The runtime workspace checkout under `workspaces/creator-workspace` is still required because it supplies the CLI and platform packages; it follows the same `main` branch.

The reusable workflow resolves the exact caller PR head in a minimal-permission job, checks it out with `persist-credentials: false`, and transfers the source as a short-lived artifact. A separate execution job consumes the artifact, traverses `creatorWorkspace.workspaces`, and checks out registered public workspaces. Dependencies are installed independently in each workspace. It creates the command report and transfers it as an artifact; the kit's publisher job downloads that report and invokes Creator Workspace's shared `publish-report` action. Report generation and publication logic are not duplicated in the kit.

The reusable workflow runs in the caller's workflow run. Therefore the kit repository owns the Development/Production GitHub Environments, their protection rules, deployment credentials and generated `GITHUB_TOKEN`.

## Credential boundaries

The caller workflow defaults to `permissions: {}`. The command job grants the reusable workflow only `contents: read` and `pull-requests: read`. The reusable workflow scopes permissions by job:

- The resolver job has `contents: read` and `pull-requests: read` for PR metadata lookup and source checkout.
- The execution job has `permissions: {}`. Its `github.token` context has no repository permissions. CLI preparation, diagnostics and PR-controlled command execution run only in this job.
- The caller's publisher job has only `pull-requests: write` to publish the completed report.

The caller checkout uses `persist-credentials: false`; its source is transferred to the execution job without the `.git` directory. The Creator Workspace repository is public, so the workspace graph action clones it anonymously. Dependency installation uses `--ignore-scripts`.

The Development/Production Environment is attached only to the execution job. Deployment credentials are exposed to command execution after the selected Environment's protection rules have been satisfied. PR-controlled code can access those credentials; Environment approval is not a sandbox.

## Naming conventions

Workflow-call inputs and composite-action inputs/outputs use kebab-case consistently. Values mapped into process environments use `UPPER_SNAKE_CASE`; JavaScript implementation variables use camelCase. GitHub output references containing hyphens use bracket notation.
