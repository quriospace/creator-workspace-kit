import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
const applicationId = manifest.creatorWorkspaceApp.id;

async function waitForHealth(baseUrl, sourceCommit) {
  let lastResponse = "no response";

  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(new URL("/health", baseUrl), {
        redirect: "manual",
        signal: AbortSignal.timeout(5000),
      });

      lastResponse = "HTTP " + response.status;

      if (response.ok) {
        const health = await response.json();
        lastResponse += "; revision " + String(health.sourceCommit ?? "missing");

        if (
          health.application === applicationId &&
          health.status === "ok" &&
          (!sourceCommit || health.sourceCommit === sourceCommit)
        ) {
          return { response, health };
        }
      }
    } catch (error) {
      lastResponse = error.message;
    }

    if (attempt < 29) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  throw new Error(
    "Application " +
      applicationId +
      " did not become ready for revision " +
      String(sourceCommit || "(unspecified)") +
      ". Last response: " +
      lastResponse +
      ".",
  );
}

export async function runLiveTests({ baseUrl, sourceCommit }) {
  if (!baseUrl) {
    throw new Error("APP_BASE_URL is required for live verification.");
  }

  const { response: healthResponse, health } = await waitForHealth(baseUrl, sourceCommit);
  const page = await fetch(new URL("/", baseUrl), {
    redirect: "manual",
    signal: AbortSignal.timeout(10000),
  });

  if (page.status !== 200) {
    throw new Error("Application page returned HTTP " + page.status + ".");
  }

  if (!(await page.text()).includes("Your application starts here")) {
    throw new Error("Application page does not contain the starter content.");
  }

  return {
    verified: true,
    url: baseUrl,
    sourceCommit: health.sourceCommit || null,
    healthStatus: healthResponse.status,
    pageStatus: page.status,
  };
}
