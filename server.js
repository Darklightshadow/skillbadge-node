const { spawn } = require("child_process");

const hardhat = spawn("npx", ["hardhat", "node", "--hostname", "0.0.0.0"], {
  stdio: "inherit",
  shell: true,
});

hardhat.on("close", (code) => {
  console.log("Hardhat node stopped with code", code);
  process.exit(code);
});

process.on("SIGTERM", () => {
  hardhat.kill("SIGTERM");
});