// Runs the API and UI dev servers together. Uses only Node built-ins, so the
// root needs no node_modules of its own.
const { spawn } = require("node:child_process");

const procs = ["task-manager-api", "task-manager-ui"].map((dir) =>
  spawn("npm", ["--prefix", dir, "run", "dev"], { stdio: "inherit", shell: true })
);

const stopAll = () => procs.forEach((p) => p.kill());
procs.forEach((p) => p.on("exit", stopAll));
process.on("SIGINT", stopAll);
process.on("SIGTERM", stopAll);
