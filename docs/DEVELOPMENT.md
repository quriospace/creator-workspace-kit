# Development, testing and deployment

## Local application checks

```sh
npm install
npm test
npm run build
```

The build copies `site/` into `dist/`. The Worker serves static assets and exposes a no-store `/health` endpoint.

## Platform commands

Platform commands run through GitHub Actions to assemble the pinned platform revision consistently. Comment on a PR:

```text
cw apps list
cw validate packages --group must
cw test --app starter-app
cw build --app starter-app
cw workflow deploy --app starter-app
```

Manual dispatch from a non-main branch uses Development. Manual dispatch from `main` uses Production.

## Deployment lifecycle

The platform deploy workflow runs:

```text
prepare: application tests -> build
deploy:  provider deployment
verify:  application live tests
all:     prepare -> deploy -> verify
```

Dry-run prepares and validates without uploading a Worker or writing secrets. If migrations are added, plan/apply remains explicit.

## Validation semantics

- `npm test` verifies application behavior without external services.
- `npm run build` verifies the artifact can be produced.
- `cw validate packages` validates selected platform packages; it does not replace app tests.
- `cw workflow deploy` runs tests, build, deployment and live assertions.
- An upload is not a verified deployment if live verification fails.

Review the exact workflow run and diagnostics artifact. Never infer current success from an older run.
