import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../../../../", import.meta.url);
const workspace = JSON.parse(await readFile(new URL("package.json", root), "utf8"));
const pin = JSON.parse(await readFile(new URL(".creator-platform.json", root), "utf8"));
const app = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));

test("standalone root registers the pinned Creator Workspace checkout", () => {
  assert.equal(workspace.creatorWorkspace.contractVersion, 1);
  assert.deepEqual(workspace.creatorWorkspace.workspaces, [".creator-workspace"]);
  assert.deepEqual(workspace.workspaces, ["packages/apps/*"]);
  assert.equal(pin.repository, "quriospace/creator-workspace");
  assert.match(pin.ref, /^[0-9a-f]{40}$/i);
});

test("application identity uses the v2 app contract and matches the pin", () => {
  assert.equal(app.creatorWorkspaceApp.contractVersion, 2);
  assert.equal(app.creatorWorkspaceApp.id, pin.appId);
});

test("application declares tests, deployment profiles and its provider dependency", () => {
  assert.deepEqual(app.creatorWorkspaceApp.build.args, ["run", "build"]);
  assert.deepEqual(app.creatorWorkspaceApp.tests.local[0].args, ["test"]);
  assert.equal(app.creatorWorkspaceApp.tests.live.preview, "./tests/live.mjs");
  assert.equal(app.creatorWorkspaceApp.tests.live.production, "./tests/live.mjs");
  assert.deepEqual(app.creatorWorkspaceApp.deployment.profiles.preview.runtimeBindings.variables, ["SOURCE_COMMIT", "APP_ID"]);
  assert.ok(app.dependencies["@creator-workspace/provider-cloudflare-deployment"]);
  assert.equal(Object.hasOwn(app.dependencies, "@creator-workspace/platform-cli"), false);
});
