# Setup

## Workspace checkout

Keep this repository beside Creator Workspace:

~~~sh
mkdir -p ~/projects/workspaces
cd ~/projects/workspaces
git clone https://github.com/quriospace/creator-workspace.git
git clone <your-repository-url> <your-repository-directory>
cd <your-repository-directory>
~~~

The root `package.json` registers Creator Workspace on `main`. Keep the sibling checkout on that branch and fast-forward it before working.

## Install dependencies

Each workspace owns its dependency graph and lockfile:

~~~sh
cd ../creator-workspace
git switch main
git pull --ff-only origin main
npm ci
cd ../<your-repository-directory>
npm ci
~~~

Use `npm install` only when intentionally updating this repository's lockfile, then commit both `package.json` and `package-lock.json`. Normal local and GitHub workflow installs use `npm ci`. The consumer lockfile records its local provider link relative to the sibling workspace; the registered workspace is prepared before CI installation so the same path exists there. Do not copy platform packages into this repository or combine lockfiles.

## Configure GitHub

Create GitHub Environments named exactly `Development` and `Production`. Add the values listed in [Configuration](CONFIGURATION.md) to both environments, using separate resources and credentials. Configure Production reviewers according to your deployment policy.

Creator Workspace is public and is checked out anonymously from `main`.

## First app operations

Copy `.env.sample` to `.env.preview` and replace every placeholder. The disposable `demo` app is a working reference; its shortcuts use `.env.preview` and the Preview profile:

~~~sh
npm run apps:list
npm run identity:deploy:dry-run
npm run identity:deploy
npm run demo:resolve
npm run demo:validate
npm run demo:test
npm run demo:build
npm run demo:deploy:dry-run
~~~

When the dry-run is ready and the account is configured, deploy it:

~~~sh
npm run demo:deploy
~~~

Copy the demo app's structure and adapt its manifest, capabilities, provider dependencies, build and test declarations to your product. The demo can be removed when it is no longer useful.

See [App operations](DEVELOPMENT.md) for the full command reference.

## Preview and Production

Open a pull request and comment with a command:

~~~text
cw workflow deploy --app demo --profile preview
~~~

PR comments use Development. After review and merge, open **Actions → Run command → Run workflow** on `main` and dispatch the command for Production. Manual dispatch is restricted to `main`.

The workflow checks out the exact caller revision and each registered workspace, installs dependencies independently, and runs the platform CLI from this repository's root. See [Platform integration](PLATFORM_INTEGRATION.md) for checkout and security details.
