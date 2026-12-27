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

The root `package.json` registers Creator Workspace on `main`. Keep the sibling checkout on that branch and fast-forward it before working. See [Development](DEVELOPMENT.md) for the update commands.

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

Creator Workspace is currently public and is checked out anonymously from `main`.

## 5. Run local checks

From the kit repository root:

```sh
npm test
npm run build
npm run cw -- apps list
npm run cw -- test --app my-product
```

The root also provides Creator Workspace's `cw:*` convenience scripts, for example `npm run cw:apps` and `npm run cw:workflow -- deploy --app my-product`.

## 6. Preview and Production

Open a pull request and add a comment:

```text
cw workflow deploy --app my-product
```

PR comments use Development. After review and merge, open **Actions → Run command → Run workflow** on `main` and dispatch the same command for Production. Manual dispatch is restricted to `main`; dispatching from another branch does not run the command.

The workflow checks out the exact caller revision and each registered workspace, installs dependencies independently, and runs the platform CLI from this repository's root. See [Platform integration](PLATFORM_INTEGRATION.md) for checkout and security details.
