# Platform integration and versioning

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

The `path` is relative to this workspace. The full commit SHA pins the platform CLI, packages and source checkout. This is deliberately independent from the reusable workflow reference, which tracks `main` so workflow and orchestration fixes are picked up without changing the runtime platform version.

## Reusable workflow and composite actions

The kit's `.github/workflows/cw-command.yml` owns only PR-comment and manual-dispatch triggers. It calls:

```yaml
uses: quriospace/creator-workspace/.github/workflows/run-cw-command.yml@main
```

GitHub loads the reusable workflow and its composite actions directly from Creator Workspace. No separate checkout is performed just to run orchestration scripts.

The reusable workflow resolves the exact caller PR head in a minimal-permission job, checks it out with `persist-credentials: false`, and transfers the source as a short-lived artifact. A separate execution job consumes the artifact, traverses `creatorWorkspace.workspaces`, and checks out registered public workspaces anonymously. The Creator Workspace workspace is required because it supplies the pinned CLI and platform packages. Dependencies are installed independently in each workspace, with lifecycle scripts disabled.

The reusable workflow runs in the caller's workflow run. Therefore the kit repository owns the Development/Production GitHub Environments, their protection rules, deployment credentials and generated `GITHUB_TOKEN`.

Manual dispatch is restricted to `main`; PR-comment workflows use the default-branch workflow definition and the shared reusable workflow on `main`.

## Credential boundaries

The caller workflow defaults to `permissions: {}` and grants the reusable workflow call only `contents: read`, `pull-requests: read` and `issues: write`. The reusable workflow then scopes permissions by job:

- The resolver job has `contents: read` and `pull-requests: read` for PR metadata lookup and source checkout.
- The execution job has `permissions: {}`. Its `github.token` context has no repository permissions. CLI preparation, diagnostics and PR-controlled command execution run only in this job.
- The publisher job has `issues: write` and `pull-requests: read` for PR metadata recheck and issue-comment creation.

The caller checkout uses `persist-credentials: false`; its source is transferred to the execution job without the `.git` directory. The current platform workspace is public, so the workspace graph action clones it anonymously. Dependency installation uses `--ignore-scripts`.

The Development/Production Environment is attached only to the execution job. Deployment credentials are exposed to command execution after the selected Environment's protection rules have been satisfied. PR-controlled code can access those credentials; Environment approval is not a sandbox.

Do not configure `CREATOR_WORKSPACE_READ_TOKEN` while both repositories remain public. When Creator Workspace becomes private, provide a dedicated read-only cross-repository checkout credential to the trusted resolver/source-checkout path. Keep it out of the execution job. If the platform workspace graph also becomes private, use a separate trusted checkout design rather than exposing its credential to PR-controlled execution.

## Upgrade procedure

1. Review the desired Creator Workspace commit and its workspace contract.
2. Update the `ref` under `creatorWorkspace.workspaces` in root `package.json` when adopting a new platform CLI/package revision.
3. The reusable workflow and its composite actions follow Creator Workspace `main`; no second SHA pin needs to be updated.
4. Check out that platform revision beside this repository and reinstall each workspace independently.
5. Run app tests/build and the platform validation commands.
6. Verify Preview and live tests before merging a platform pin update.

The platform runtime source remains pinned to a full commit SHA. The GitHub workflow/action orchestration intentionally follows the protected `main` branch.
