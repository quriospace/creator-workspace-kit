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
npm install
~~~

Do not copy platform packages into this repository or combine lockfiles.

## Configure GitHub

Create GitHub Environments named exactly `Development` and `Production`. Add the values listed in [Configuration](CONFIGURATION.md) to both environments, using separate resources and credentials. Configure Production reviewers according to your deployment policy.

Creator Workspace is public and is checked out anonymously from `main`.

## First app operations

The disposable `demo` app is a working reference. From this repository root:

~~~sh
npm run apps:list
npm run apps:resolve -- --app demo
npm run app:test -- --app demo
npm run app:build -- --app demo
npm run app:deploy:dry-run -- --app demo --profile preview --env-file .env.preview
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
