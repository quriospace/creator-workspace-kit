import { readFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";

const workspaceRoot = process.cwd();
const cliPath = path.resolve(workspaceRoot, "../creator-workspace/packages/platform/cli/bin/cw.mjs");
const args = process.argv.slice(2);
let appSelector;
const forwarded = [];

for (let index = 0; index < args.length; index += 1) {
  const value = args[index];
  if (value === "--app") {
    appSelector = args[index + 1];
    if (!appSelector || appSelector.startsWith("--")) {
      throw new Error("--app requires an application ID or path.");
    }
    index += 1;
  } else if (value === "--package") {
    throw new Error("Select an application with --app; its package is resolved automatically.");
  } else {
    forwarded.push(value);
  }
}

if (!appSelector) {
  throw new Error("Application validation requires --app <id-or-path>.");
}

function runCli(cliArgs, cwd) {
  const result = spawnSync(process.execPath, [cliPath, ...cliArgs], {
    cwd,
    encoding: "utf8",
    stdio: ["inherit", "pipe", "inherit"]
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    if (result.stdout) process.stdout.write(result.stdout);
    process.exit(result.status ?? 1);
  }
  return result.stdout;
}

const resolvedOutput = runCli(["apps", "resolve", "--app", appSelector, "--json"], workspaceRoot);
let resolved;
try {
  resolved = JSON.parse(resolvedOutput);
} catch {
  throw new Error("The application resolver did not return valid JSON.");
}

const appRoot = path.resolve(workspaceRoot, resolved.path);
const appManifest = JSON.parse(await readFile(path.join(appRoot, "package.json"), "utf8"));
if (!appManifest.name) throw new Error("The selected app package must declare a package name.");

let ownerRoot = appRoot;
while (true) {
  try {
    const manifest = JSON.parse(await readFile(path.join(ownerRoot, "package.json"), "utf8"));
    if (manifest.creatorWorkspace?.contractVersion === 1) break;
  } catch {}
  const parent = path.dirname(ownerRoot);
  if (parent === ownerRoot) throw new Error("Could not locate the selected app's owning workspace root.");
  ownerRoot = parent;
}

runCli(["validate", "packages", "--package", appManifest.name, ...forwarded], ownerRoot);
