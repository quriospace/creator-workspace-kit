import { spawnSync } from "node:child_process";

const commands = [
  { type: "npm", label: "Consumer workspace tests", command: "npm", args: ["test"] },
  { type: "npm", label: "Consumer workspace builds", command: "npm", args: ["run", "build"] },
  { type: "cw", label: "Registered application discovery", command: "npm", args: ["run", "cw", "--", "apps", "list"] },
  { type: "cw", label: "Demo application resolution", command: "npm", args: ["run", "cw", "--", "apps", "resolve", "--app", "demo"] },
  { type: "cw", label: "Demo package validation", command: "npm", args: ["run", "cw", "--", "validate", "packages", "--package", "@creator-workspace/app-demo"] },
  { type: "cw", label: "Demo application tests", command: "npm", args: ["run", "cw", "--", "test", "--app", "demo"] },
  { type: "cw", label: "Demo application build", command: "npm", args: ["run", "cw", "--", "build", "--app", "demo"] },
  { type: "cw", label: "Registered Identity Hub resolution", command: "npm", args: ["run", "cw", "--", "apps", "resolve", "--app", "identity-hub"] },
  { type: "cw", label: "Registered Idea Garden resolution", command: "npm", args: ["run", "cw", "--", "apps", "resolve", "--app", "idea-garden"] }
];

for (const [index, step] of commands.entries()) {
  const { type, label, command, args } = step;
  const commandLine = [command, ...args].join(" ");
  process.stdout.write(`\n[ ${index + 1}/${commands.length} ] [${type.toUpperCase()}] ${label}\n`);
  process.stdout.write(`$ ${commandLine}\n\n`);

  const result = spawnSync(command, args, {
    stdio: "inherit",
    env: { ...process.env, CI: "true" }
  });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    process.stderr.write(`\n[FAILED] [${type.toUpperCase()}] ${label} (exit ${result.status ?? 1})\n`);
    process.exit(result.status ?? 1);
  }

  process.stdout.write(`\n[ PASSED ] [${type.toUpperCase()}] ${label}\n`);
}

process.stdout.write(`\nAll ${commands.length} workspace validation steps passed.\n`);
