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
        "ref": "716bf17459afcc63ab6b70f07af12857ad4f943e"
      }
    ]
  }
}
```

The `path` is relative to this workspace. The same relative path works when repositories are cloned under `root/workspaces` and when the CLI discovers the graph locally. The full commit SHA is used for both source checkout and the reusable workflow reference.

## Reusable workflow

The kit's `.github/workflows/cw-command.yml` owns only PR-comment and manual-dispatch triggers. It calls:

```yaml
uses: quriospace/creator-workspace/.github/workflows/run-cw-command.yml@716bf17459afcc63ab6b70f07af12857ad4f943e
```

The reusable workflow checks out its own pinned Creator Workspace revision for the shared helper scripts, then checks out the exact caller revision and traverses `creatorWorkspace.workspaces`. Every remote workspace is checked out at its declared full SHA under the common `root/workspaces` directory. Dependencies are installed independently in each workspace. CLI execution and diagnostics run from the caller workspace, using the CLI and helper scripts from the registered Creator Workspace checkout. Workflow JavaScript lives in versioned `.github/scripts/` modules; changing those scripts does not require copying logic into or editing the workflow YAML.

If Creator Workspace is private, configure repository secret `CREATOR_WORKSPACE_READ_TOKEN` with read access to it.

## Upgrade procedure

1. Review the desired Creator Workspace commit and its workspace contract.
2. Update the `ref` under `creatorWorkspace.workspaces` in root `package.json`.
3. Update the static SHA in `.github/workflows/cw-command.yml` to the same commit.
4. Check out that revision beside this repository and reinstall each workspace independently.
5. Run app tests/build and the platform validation commands.
6. Verify Preview deployment and live tests before merging the pin update.

Do not use a moving branch name for either reference. The workflow reference and package manifest pin must remain identical.

Creator Workspace packages are private today. The app declares its provider as a normal semver dependency. The root `overrides` map resolves both the provider and its private platform-contracts dependency from the pinned sibling checkout. The app manifest therefore contains no cross-repository `file:` paths. When the platform publishes packages through a supported registry and release policy, the root overrides can be removed.
