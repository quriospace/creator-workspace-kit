import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
const platform = JSON.parse(await readFile(new URL("../.creator-platform.json", import.meta.url), "utf8"));

test("application identity matches its pinned platform selector", () => {
  assert.equal(manifest.creatorWorkspace.contractVersion, 2);
  assert.equal(manifest.creatorWorkspace.id, platform.appId);
  assert.match(platform.ref, /^[0-9a-f]{40}$/i);
  assert.equal(platform.repository, "quriospace/creator-workspace");
});

test("application declares local/live tests and separate deployment profiles", () => {
  assert.deepEqual(manifest.creatorWorkspace.build.args, ["run", "build"]);
  assert.deepEqual(manifest.creatorWorkspace.tests.local[0].args, ["test"]);
  assert.equal(manifest.creatorWorkspace.tests.live.preview, "./tests/live.mjs");
  assert.equal(manifest.creatorWorkspace.tests.live.production, "./tests/live.mjs");
  assert.ok(manifest.creatorWorkspace.deployment.profiles.preview.configFile);
  assert.ok(manifest.creatorWorkspace.deployment.profiles.production.configFile);
  assert.deepEqual(manifest.creatorWorkspaceValidation.groups.must, ["test", "build"]);
});

test("application depends on deployment provider but not platform internals", () => {
  const dependencies = { ...manifest.dependencies, ...manifest.devDependencies };
  assert.equal(Object.hasOwn(dependencies, "@creator-workspace/platform-cli"), false);
  assert.ok(dependencies["@creator-workspace/provider-cloudflare-deployment"]);
});
