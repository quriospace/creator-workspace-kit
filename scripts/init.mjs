import { access, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function option(name) {
  const index = process.argv.indexOf("--" + name);
  return index < 0 ? undefined : process.argv[index + 1];
}

const id = option("id");
const name = option("name");

if (!id || !/^[a-z][a-z0-9-]{1,48}$/.test(id)) {
  throw new Error('Usage: npm run init -- --id <application-id> --name "Application name"');
}

if (!name?.trim()) {
  throw new Error("Provide --name with a non-empty application name.");
}

const starterRoot = path.join(root, "packages/apps/starter-app");
const appRoot = path.join(root, "packages/apps", id);

if (id !== "starter-app") {
  try {
    await access(appRoot);
    throw new Error("Application directory already exists: " + appRoot);
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
}

const manifestPath = path.join(starterRoot, "package.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
manifest.name = "@creator-workspace/app-" + id;
manifest.creatorWorkspaceApp.id = id;
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

const workspacePath = path.join(root, "package.json");
const workspace = JSON.parse(await readFile(workspacePath, "utf8"));
workspace.creatorWorkspace.appId = id;
await writeFile(workspacePath, JSON.stringify(workspace, null, 2) + "\n");

for (const [file, suffix] of [["wrangler.preview.jsonc", "-preview"], ["wrangler.jsonc", ""]]) {
  const configPath = path.join(starterRoot, file);
  const config = JSON.parse(await readFile(configPath, "utf8"));
  config.name = id + suffix;
  config.vars = { ...config.vars, APP_ID: id };
  await writeFile(configPath, JSON.stringify(config, null, 2) + "\n");
}

const htmlPath = path.join(starterRoot, "site/index.html");
const html = await readFile(htmlPath, "utf8");
await writeFile(htmlPath, html.replaceAll("Starter App", name.trim()));

if (id !== "starter-app") {
  await mkdir(path.dirname(appRoot), { recursive: true });
  await rename(starterRoot, appRoot);
}

console.log("Initialized " + name.trim() + " (" + id + "). Review the generated changes.");
