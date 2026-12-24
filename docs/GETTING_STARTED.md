# Getting started

1. Create a repository using GitHub's **Use this template** action.
2. Run `npm install`.
3. Initialize the app: `npm run init -- --id my-product --name "My Product"`. IDs use lowercase letters, numbers and hyphens.
4. Review `.creator-platform.json`. Keep the platform pinned to a full commit SHA.
5. Create GitHub Environments named `Development` and `Production`; configure values from [configuration](CONFIGURATION.md).
6. Run `npm test` and `npm run build`.
7. Open a PR and comment `cw test --app my-product`, then `cw workflow deploy --app my-product`.
8. After review and merge, dispatch **Run cw command** from `main` with `cw workflow deploy --app my-product`.

The workflow checks out the exact app revision and pinned platform revision. PR comments use Development. Only manual dispatch from `main` selects Production.
