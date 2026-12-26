# Platform integration and version pinning

## Workspace registration

The root `package.json` is the single source of truth for workspace registration and remote source pins:

```json
{
  "creatorWorkspace": {
    "contractVersion": 1,
    "appId": "starter-app",
    "workspaces": [
      {
        "path": "../creator-workspace",
        "repository": "quriospace/creator-workspace",
        "ref": "072b4b6cae24304ae2899ea9cd4d7c0b03b96c9"
      }
    ]
  }
}
```

The `path` is relative to this workspace. The full commit SHA pins the platform CLI, packages and source checkout. The reusable workflow is independently pinned to the same Creator Workspace commit in `.github/workflows/cw-command.yml`.

## Reusable workflow and composite actions

The kit's `.github/workflows/cw-command.yml` owns only PR-comment and manual-dispatch triggers. It calls:

```yaml
uses: quriospace/creator-workspace/.github/workflows/run-cw-command.yml@072b4b6cae24304ae2899ea9cd4d7c0b03b96c9
```

Creator Workspace owns the reusable workflow and its composite actions. GitHub loads those definitions directly; the workflow does not perform a second checkout of Creator Workspace just to run orchestration scripts.

The runner checks out this caller at the exact resolved PR head SHA, then traverses `creatorWorkspace.workspaces` and checks out every registered workspace beneath `root/workspaces`. The Creator Workspace checkout is required because it supplies the pinned CLI and platform packages. Dependencies are installed independently in each workspace, with lifecycle scripts disabled. CLI preparation, diagnostics verification and command execution run from the caller workspace.

The reusable workflow runs in the caller's workflow run. Therefore the kit repository owns the Development/Production GitHub Environments, their protection rules, deployment credentials and generated `GITHUB_TOKEN`.

## Credential boundaries

The workflow gives the caller's `GITHUB_TOKEN` only `contents: read`, `pull-requests: read` and `issues: write` permissions.

- The resolver action receives `GITHUB_TOKEN` only for PR metadata lookup.
- The publisher action receives `GITHUB_TOKEN` only for PR metadata recheck and comment creation.
- Checkout uses the token internally with `persist-credentials: false`.
- The current platform workspace is public, so the workspace graph action clones it anonymously and receives no token.
- Dependency installation uses `--ignore-scripts`.
- CLI preparation, diagnostics and PR-controlled command execution receive neither `GITHUB_TOKEN` nor a GitHub App installation token.
- Deployment credentials are exposed only to the command execution step, after the selected GitHub Environment's protection rules have been satisfied.

Do not configure `CREATOR_WORKSPACE_READ_TOKEN` while both repositories remain public. When Creator Workspace becomes private, provide a dedicated read-only cross-repository checkout credential to the trusted workspace-checkout action (preferably a short-lived GitHub App installation token). Do not pass that credential to CLI or PR-controlled execution.

## Upgrade procedure

1. Review the desired Creator Workspace commit and its workspace contract.
2. Update the `ref` under `creatorWorkspace.workspaces` in root `package.json`.
3. Update the static SHA in `.github/workflows/cw-command.yml` to the same commit.
4. Check out that revision beside this repository and reinstall each workspace independently.
5. Run app tests/build and the platform validation commands.
6. Verify Preview deployment and live tests before merging the pin update.

Do not use a moving branch name for the reusable workflow or platform workspace source. Keep both full SHA references identical.
