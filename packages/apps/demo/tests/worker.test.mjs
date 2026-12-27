import assert from "node:assert/strict";
import test from "node:test";
import worker, { createWorker } from "../worker/index.mjs";

test("health endpoint reports configured app identity and deployed revision", async () => {
  const response = await worker.fetch(new Request("https://app.example/health"), {
    APP_ID: "demo",
    SOURCE_COMMIT: "abc123",
    ASSETS: { fetch: async () => new Response("asset") },
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { application: "demo", status: "ok", sourceCommit: "abc123" });
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("root requests resolve explicitly to the built index asset", async () => {
  let requestedPath;
  const response = await createWorker().fetch(new Request("https://app.example/"), {
    APP_ID: "demo",
    ASSETS: {
      fetch: async (request) => {
        requestedPath = new URL(request.url).pathname;
        return new Response("index asset");
      },
    },
  });
  assert.equal(requestedPath, "/index.html");
  assert.equal(await response.text(), "index asset");
});

test("other GET requests are passed through to the assets binding", async () => {
  let requestedPath;
  const response = await createWorker().fetch(new Request("https://app.example/styles.css"), {
    APP_ID: "demo",
    ASSETS: {
      fetch: async (request) => {
        requestedPath = new URL(request.url).pathname;
        return new Response("stylesheet");
      },
    },
  });
  assert.equal(requestedPath, "/styles.css");
  assert.equal(await response.text(), "stylesheet");
});

test("non-read requests are rejected", async () => {
  const response = await worker.fetch(new Request("https://app.example/", { method: "POST" }), {
    APP_ID: "demo",
    ASSETS: { fetch: async () => new Response("unexpected") },
  });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET, HEAD");
});
