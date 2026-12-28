# Preview deploy smoke test

Temporary marker for verifying the kit pull-request preview deployment workflow. This file has no runtime effect.

## Credential handoff follow-up

The preview deployment on this PR succeeded with the previous inherited-secret path. This PR now changes both CW reusable-workflow callers to pass the six deployment secrets by name, matching the explicit `workflow_call.secrets` contract introduced in `quriospace/creator-workspace`.

Repository variables remain resolved automatically by the reusable workflow's Development/Production Environment. No `vars.*` mappings are added to the caller.

## Validation

- [x] Baseline preview deploy through the PR-comment path succeeded: [run 52226605244](https://github.com/quriospace/creator-workspace-kit/actions/runs/52226605244).
- [ ] Re-run `cw workflow deploy --app demo --profile preview` after the explicit secret mappings are in place.
- [ ] Confirm the reusable workflow resolves Development credentials and the preview deploy/live test succeeds.
