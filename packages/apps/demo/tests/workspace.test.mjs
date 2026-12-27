import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../../../../", import.meta.url);
const workspace = JSON.parse(await readFile(new URL("package.json", root), "utf8"));
const app = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
const workflow = await readFile(new URL(".github/workflows/run-command.yml", root), "utf8");
const validation = await readFile(new URL("scripts/validate.mjs", root), "utf8");
const environment = await readFile(new URL(".env.sample", root), "utf8");
const readme = await readFile(new URL("README.md", root), "utf8");
const development = await readFile(new URL("docs/DEVELOPMENT.md", root), "utf8");
const appIgnore = await readFile(new URL("packages/apps/demo/.gitignore", root), "utf8");
const lock = JSON.parse(await readFile(new URL("package-lock.json", root), "utf8"));

test("workspace registers Creator Workspace and exposes consumer app commands", () => {
  assert.equal(workspace.creatorWorkspace.contractVersion, 1);
  assert.equal(workspace.creatorWorkspace.appId, "demo");
  assert.equal(app.creatorWorkspaceApp.id, "demo");
  assert.deepEqual(workspace.workspaces, ["packages/apps/*"]);
  const [source] = workspace.creatorWorkspace.workspaces;
  assert.equal(source.path, "../creator-workspace");
  assert.equal(source.repository, "quriospace/creator-workspace");
  assert.equal(source.ref, "main");
  assert.equal(workspace.overrides["@creator-workspace/platform-foundation"], "file:../../../../creator-workspace/packages/platform/foundation");
  assert.equal(workspace.overrides["@creator-workspace/platform-contracts"], "file:../../../../creator-workspace/packages/platform/contracts");
  assert.equal(workspace.overrides["@creator-workspace/provider-cloudflare-deployment"], "file:../../../../creator-workspace/packages/providers/cloudflare-deployment");
  assert.equal(lock.packages["node_modules/@creator-workspace/provider-cloudflare-deployment"].resolved, "../creator-workspace/packages/providers/cloudflare-deployment");

  for (const name of ["apps:list", "apps:resolve", "app:build", "app:test", "app:test:live", "app:deploy", "app:deploy:dry-run", "identity:deploy", "identity:deploy:dry-run", "validate:workspace"]) {
    assert.equal(typeof workspace.scripts[name], "string", name);
  }
  for (const name of ["demo:resolve", "demo:validate", "demo:build", "demo:test", "demo:test:live", "demo:deploy", "demo:deploy:dry-run"]) {
    assert.equal(typeof workspace.scripts[name], "string", name);
    if (name !== "demo:resolve" && name !== "demo:validate") assert.match(workspace.scripts[name], /\.env\.preview/, name);
  }
  for (const name of ["cw:validate", "cw:migrate", "cw:workflow", "cw:diagnostics", "cw:workspaces", "app:validate"]) {
    assert.equal(workspace.scripts[name], undefined, name);
  }

  assert.match(workflow, /run-cw-command\.yml@main/);
  assert.match(workflow, /run-npm-command\.yml@main/);
  assert.match(workflow, /publish-report@main/);
  assert.match(workflow, /startsWith\(github\.event\.comment\.body, 'cw '\)/);
  assert.match(workflow, /startsWith\(github\.event\.comment\.body, 'npm run '\)/);
  assert.match(workflow, /pull-requests: read/);
  assert.match(workflow, /pull-requests: write/);
  assert.match(workflow, /workflow_dispatch/);
  assert.doesNotMatch(workflow, /permissions:\s*write-all/);
  assert.equal(workspace.devDependencies?.prettier, undefined);
  assert.equal(workspace.scripts["format:check"], undefined);
  assert.match(workspace.scripts["identity:deploy"], /--app identity-hub/);
  assert.match(workspace.scripts["identity:deploy:dry-run"], /--app identity-hub/);
  assert.match(workspace.scripts["demo:validate"], /validate packages --package @creator-workspace\/app-demo/);
  assert.doesNotMatch(workflow, /validate-full|prepare-workspaces@main/);
  assert.equal(workspace.scripts["validate:full"], undefined);
  assert.match(validation, /Consumer workspace tests/);
  assert.match(validation, /Demo package validation/);
  assert.match(validation, /Registered Identity Hub resolution/);
  assert.match(validation, /Registered Idea Garden resolution/);
  assert.match(validation, /\[ \$\{index \+ 1\}\/\$\{commands\.length\}\] \[\$\{type\.toUpperCase\(\)\}\]/);
  assert.equal((validation.match(/\["run", "cw", "--"/g) ?? []).length, 7);
  assert.doesNotMatch(validation, /\["run", "(?:apps:list|apps:resolve|demo:resolve|app:|demo:)/);
  assert.match(appIgnore, /^\.creator-workspace\/$/m);
  assert.match(appIgnore, /^dist\/$/m);
});

test("workspace configuration supports cross-workspace identity and deployment", () => {
  for (const name of ["CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_API_TOKEN", "SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "SUPABASE_SERVICE_ROLE_KEY", "DATA_DATABASE_URL", "IDENTITY_PROVIDER_URL", "IDENTITY_PROVIDER_PUBLISHABLE_KEY", "IDENTITY_COOKIE_DOMAIN", "IDENTITY_ALLOWED_APP_ORIGINS", "IDENTITY_COOKIE_SECRET", "IDENTITY_HUB_URL", "IDENTITY_HUB_HOST", "TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY", "TURNSTILE_SESSION_SECRET", "AI_ENABLED", "APP_CONFIG_IDENTITY_HUB_URL"]) {
    assert.match(environment, new RegExp("^" + name + "=", "m"), name);
  }
  assert.match(readme, /applications across a registered workspace graph/i);
  assert.match(readme, /--app identity-hub/);
  assert.match(readme, /--app idea-garden/);
  assert.match(development, /deploy Identity Hub before deploying Idea Garden/);
  assert.match(development, /npm run validate:workspace/);
});

test("demo app uses the v2 contract and matches the workspace demo ID", () => {
  assert.equal(app.creatorWorkspaceApp.contractVersion, 2);
  assert.equal(app.creatorWorkspaceApp.id, workspace.creatorWorkspace.appId);
  assert.deepEqual(app.creatorWorkspaceValidation.groups.must, ["test", "build"]);
});

test("demo app declares lifecycle, provider and deployment profiles", () => {
  assert.deepEqual(app.creatorWorkspaceApp.build.args, ["run", "build"]);
  assert.deepEqual(app.creatorWorkspaceApp.tests.local[0].args, ["test"]);
  assert.equal(app.creatorWorkspaceApp.tests.live.preview, "./tests/live.mjs");
  assert.equal(app.creatorWorkspaceApp.tests.live.production, "./tests/live.mjs");
  assert.deepEqual(app.creatorWorkspaceApp.deployment.profiles.preview.runtimeBindings.variables, ["SOURCE_COMMIT", "APP_ID"]);
  assert.equal(app.dependencies["@creator-workspace/provider-cloudflare-deployment"], "^0.2.0");
  assert.equal(Object.hasOwn(app.dependencies, "@creator-workspace/platform-cli"), false);
});
