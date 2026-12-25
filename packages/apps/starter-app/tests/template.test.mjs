import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../../../../", import.meta.url);
const workspace = JSON.parse(await readFile(new URL("package.json", root), "utf8"));
const app = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
const workflow = await readFile(new URL(".github/workflows/cw-command.yml", root), "utf8");

test("root package registers the pinned Creator Workspace source and reusable workflow", () => {
  assert.equal(workspace.creatorWorkspace.contractVersion, 1);
  assert.equal(workspace.creatorWorkspace.appId, app.creatorWorkspaceApp.id);
  assert.deepEqual(workspace.workspaces, ["packages/apps/*"]);
  const [source] = workspace.creatorWorkspace.workspaces;
  assert.equal(source.path, "../creator-workspace");
  assert.equal(source.repository, "quriospace/creator-workspace");
  assert.match(source.ref, /^[0-9a-f]{40}$/i);
  const workflowRef = workflow.match(/cw-command-reusable\.yml@([0-9a-f]{40})/);
  assert.ok(workflowRef, "the command workflow must call a pinned reusable workflow");
  assert.equal(workflowRef[1], source.ref);
});

test("application identity uses the v2 app contract and matches the root app ID", () => {
  assert.equal(app.creatorWorkspaceApp.contractVersion, 2);
  assert.equal(app.creatorWorkspaceApp.id, workspace.creatorWorkspace.appId);
});

test("application declares tests, deployment profiles and its provider dependency", () => {
  assert.deepEqual(app.creatorWorkspaceApp.build.args, ["run", "build"]);
  assert.deepEqual(app.creatorWorkspaceApp.tests.local[0].args, ["test"]);
  assert.equal(app.creatorWorkspaceApp.tests.live.preview, "./tests/live.mjs");
  assert.equal(app.creatorWorkspaceApp.tests.live.production, "./tests/live.mjs");
  assert.deepEqual(app.creatorWorkspaceApp.deployment.profiles.preview.runtimeBindings.variables, [
    "SOURCE_COMMIT",
    "APP_ID",
  ]);
  assert.equal(app.dependencies["@creator-workspace/provider-cloudflare-deployment"], "^0.2.0");
  assert.equal(
    workspace.overrides["@creator-workspace/provider-cloudflare-deployment"],
    "file:../creator-workspace/packages/providers/cloudflare-deployment",
  );
  assert.equal(Object.hasOwn(app.dependencies, "@creator-workspace/platform-cli"), false);
  assert.equal(
    workspace.overrides["@creator-workspace/platform-contracts"],
    "file:../creator-workspace/packages/platform/contracts",
  );
});
