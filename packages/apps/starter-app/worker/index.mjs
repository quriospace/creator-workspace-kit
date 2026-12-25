export function createWorker() {
  return {
    async fetch(request, env) {
      const url = new URL(request.url);

      if (url.pathname === "/health" && request.method === "GET") {
        return Response.json(
          {
            application: env.APP_ID,
            status: "ok",
            sourceCommit: env.SOURCE_COMMIT || null,
          },
          {
            headers: {
              "cache-control": "no-store",
            },
          },
        );
      }

      if (request.method !== "GET" && request.method !== "HEAD") {
        return Response.json(
          { error: "Method not allowed." },
          {
            status: 405,
            headers: {
              allow: "GET, HEAD",
              "cache-control": "no-store",
            },
          },
        );
      }

      return env.ASSETS.fetch(request);
    },
  };
}

export default createWorker();
