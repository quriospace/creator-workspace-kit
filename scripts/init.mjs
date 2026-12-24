import { readFile, writeFile } from "node:fs/promises";

function option(name) {
  const index = process.argv.indexOf("--" + name);
  return index < 0 ? undefined : process.argv[index + 1];
}
const id = option("id");
const name = option("name");
if (!id || !/^[a-z][a-z0-9-]{1,48}$/.test(id)) {
  throw new Error('Usage: npm run init -- --id <application-id> --name "Application name"');
}
if (!name?.trim()) throw new Error("Provide --name with a non-empty application name.");

const manifest = JSON.parse(await readFile("package.json", "utf8"));
manifest.name = "@creator-workspace/app-" + id;
manifest.creatorWorkspace.id = id;
await writeFile("package.json", JSON.stringify(manifest, null, 2) + "\n");

const platform = JSON.parse(await readFile(".creator-platform.json", "utf8"));
platform.appId = id;
await writeFile(".creator-platform.json", JSON.stringify(platform, null, 2) + "\n");

for (const [file, suffix] of [["wrangler.preview.jsonc", "-preview"], ["wrangler.jsonc", ""]]) {
  const config = JSON.parse(await readFile(file, "utf8"));
  config.name = id + suffix;
  await writeFile(file, JSON.stringify(config, null, 2) + "\n");
}
const html = await readFile("site/index.html", "utf8");
await writeFile("site/index.html", html.replaceAll("Starter App", name.trim()));
console.log("Initialized " + name.trim() + " (" + id + "). Review the generated changes.");
