import { spawnSync } from "node:child_process";

const commands = [
  ["npm", ["test"], "Consumer workspace tests"],
  ["npm", ["run", "build"], "Consumer workspace builds"],
  ["npm", ["run", "apps:list"], "Registered application discovery"],
  ["npm", ["run", "demo:resolve"], "Demo application resolution"],
  ["npm", ["run", "cw", "--", "validate", "packages", "--package", "@creator-workspace/app-demo"], "Demo package validation"],
  ["npm", ["run", "cw", "--", "test", "--app", "demo"], "Demo application tests"],
  ["npm", ["run", "cw", "--", "build", "--app", "demo"], "Demo application build"],
  ["npm", ["run", "apps:resolve", "--", "--app", "identity-hub"], "Registered Identity Hub resolution"],
  ["npm", ["run", "apps:resolve", "--", "--app", "idea-garden"], "Registered Idea Garden resolution"]
];

for (const [command, args, label] of commands) {
  process.stdout.write("\n==> " + label + "\n");
  const result = spawnSync(command, args, { stdio: "inherit", env: { ...process.env, CI: "true" } });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    process.stderr.write("\nValidation stopped: " + label + " failed.\n");
    process.exit(result.status ?? 1);
  }
}
process.stdout.write("\nAll full validation steps passed.\n");
