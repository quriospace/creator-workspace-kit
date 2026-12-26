import assert from "node:assert/strict";
import test from "node:test";

import worker, { createWorker } from "../worker/index.mjs";

test("health endpoint reports configured application identity and deployed revision", async () => {
  const response = await worker.fetch(new Request("https://app.example/health"), {
    APP_ID: "starter-app",
    SOURCE_COMMIT: "abc123",
    ASSETS: {
      fetch: async () => new Response("asset"),
    },
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    application: "starter-app",
    status: "ok",
    sourceCommit: "abc123",
  });
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("GET requests are served by the assets binding", async () => {
  const response = await createWorker().fetch(new Request("https://app.example/"), {
    APP_ID: "starter-app",
    ASSETS: {
      fetch: async (request) => new Response("served " + new URL(request.url).pathname),
    },
  });

  assert.equal(await response.text(), "served /");
});

test("non-read requests are rejected", async () => {
  const response = await worker.fetch(new Request("https://app.example/", { method: "POST" }), {
    APP_ID: "starter-app",
    ASSETS: {
      fetch: async () => new Response("unexpected"),
    },
  });

  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET, HEAD");
});
