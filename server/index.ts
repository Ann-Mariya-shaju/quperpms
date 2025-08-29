// Bridge file to start FastAPI server from Node.js workflow
import { spawn } from "child_process";
import path from "path";

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const projectRoot = path.resolve(__dirname, "..");

console.log("🦷 Starting ToothClub FastAPI server...");

// Start FastAPI server
const fastapi = spawn("python", ["run_fastapi.py"], {
  cwd: projectRoot,
  stdio: ["inherit", "pipe", "pipe"],
  env: {
    ...process.env,
    NODE_ENV: "development"
  }
});

fastapi.stdout?.on("data", (data) => {
  console.log(`FastAPI: ${data}`);
});

fastapi.stderr?.on("data", (data) => {
  console.error(`FastAPI Error: ${data}`);
});

fastapi.on("close", (code) => {
  console.log(`FastAPI server exited with code ${code}`);
  process.exit(code || 0);
});

// Handle graceful shutdown
process.on("SIGINT", () => {
  console.log("Shutting down FastAPI server...");
  fastapi.kill("SIGINT");
});

process.on("SIGTERM", () => {
  console.log("Terminating FastAPI server...");
  fastapi.kill("SIGTERM");
});