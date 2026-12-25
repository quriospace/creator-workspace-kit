# Getting started

## 1. Create the repository

Create a new repository using GitHub's **Use this template** action. Clone it into a shared workspace directory. The Creator Workspace repository must be a sibling:

```sh
mkdir -p ~/projects/workspaces
cd ~/projects/workspaces
git clone https://github.com/quriospace/creator-workspace.git
git clone <your-template-repository-url> creator-workspace-kit
cd creator-workspace-kit
```

The root `package.json` contains the Creator Workspace repository and exact commit SHA under `creatorWorkspace.workspaces`. Check out that exact revision (the command reads the SHA from the manifest):

```sh
PLATFORM_SHA=$(node -p 'JSON.parse(require("node:fs").readFileSync("package.json")).creatorWorkspace.workspaces[0].ref')
git -C ../creator-workspace fetch origin "$PLATFORM_SHA"
git -C ../creator-workspace checkout --detach "$PLATFORM_SHA"
```

Do not replace the pin with `main`.

## 2. Install dependencies

Each workspace owns its own dependency graph:

```sh
cd ../creator-workspace
npm ci
cd ../creator-workspace-kit
npm install
```

The app provider dependency resolves to the sibling Creator Workspace source. Do not copy platform packages into this repository or combine lockfiles.

## 3. Initialize the application

```sh
npm run init -- --id my-product --name "My Product"
```

The initializer updates the root app ID, application package name, application manifest, Wrangler Worker names and public page title. Review the generated changes before committing.

## 4. Configure GitHub

Create GitHub Environments named exactly `Development` and `Production`. Add the values listed in [configuration](CONFIGURATION.md) to both environments, using separate resources and credentials. Configure Production reviewers according to your deployment policy.

If Creator Workspace is private, add repository secret `CREATOR_WORKSPACE_READ_TOKEN` with read access to `quriospace/creator-workspace`. The reusable workflow uses it to check out the pinned workspace.

## 5. Run local checks

From the kit repository root:

```sh
npm test
npm run build
npm run format:check
npm run cw -- apps list
npm run cw -- test --app my-product
```

## 6. Preview and Production

Open a pull request and add a comment:

```text
cw workflow deploy --app my-product
```

PR comments and dispatches from non-main branches use Development. After review and merge, open **Actions → Run cw command → Run workflow** on `main` and dispatch the same command. Only a manual dispatch from `main` uses Production.

The workflow checks out the exact caller revision, checks out each registered workspace at its declared commit, installs each workspace independently, and runs the platform CLI from this repository's root. The CLI discovers applications across the workspace graph.
