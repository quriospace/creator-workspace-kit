# Documentation index

Use this page to find the authoritative guide for each topic. Keep detailed guidance in its owning document rather than repeating it across the README and other guides.

## Start here

- [Getting started](GETTING_STARTED.md) — create a repository from the template, set up sibling workspaces and make the first command.
- [Architecture and ownership](ARCHITECTURE.md) — application/platform responsibility boundaries and workspace execution model.
- [Development](DEVELOPMENT.md) — local setup, commands, testing, deployment lifecycle and troubleshooting.
- [Configuration and secrets](CONFIGURATION.md) — GitHub Environments, variables, secrets and local environment files.
- [Platform integration](PLATFORM_INTEGRATION.md) — workspace registration, reusable workflow, checkout behavior, permissions, artifact handoff and credential boundaries.

## Documentation ownership

The root [README](../README.md) is the project overview and quick-start entry point. This index routes readers to topic guides; it is not a second source of implementation detail. `PLATFORM_INTEGRATION.md` is the single source of truth for the Creator Workspace dependency and GitHub workflow/security integration. `CONFIGURATION.md` owns the environment-variable and secret inventory. `DEVELOPMENT.md` owns local commands and operational troubleshooting. `ARCHITECTURE.md` owns repository and package responsibility boundaries. Update the relevant guide when behavior changes and keep this index and the root README links aligned.
