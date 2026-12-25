# Getting started

1. Create a repository using GitHub's **Use this template** action.
2. Initialize the app: `npm run init -- --id my-product --name "My Product"`.
3. Read `.creator-platform.json` and check out its exact Creator Workspace `ref` into `.creator-workspace/`.
4. Install dependencies separately: `npm ci --prefix .creator-workspace`, then `npm install` from the standalone root.
5. Create GitHub Environments named `Development` and `Production`; configure values from [configuration](CONFIGURATION.md).
6. Run `npm test` and `npm run build`.
7. Open a PR and comment `cw test --app my-product`, then `cw workflow deploy --app my-product`.
8. After review and merge, dispatch **Run cw command** from `main` with `cw workflow deploy --app my-product`.

The standalone root registers `.creator-workspace` in `creatorWorkspace.workspaces`. The workflow checks out the exact app and platform revisions, keeps the CLI working directory at the standalone root, and discovers apps across both workspaces. PR comments use Development; only manual dispatch from `main` selects Production.
