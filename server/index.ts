// Start both FastAPI backend (port 8000) and Vite frontend (port 5000)
import { spawn } from "child_process";
import path from "path";

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const projectRoot = path.resolve(__dirname, "..");

console.log("🦷 Starting ToothClub with FastAPI backend (port 8000) and Vite frontend (port 5000)...");

// Start FastAPI server on port 8000
const fastapi = spawn("python", ["run_fastapi.py"], {
  cwd: projectRoot,
  stdio: ["inherit", "pipe", "pipe"],
  env: {
    ...process.env,
    NODE_ENV: "development"
  }
});

// Start Vite dev server on port 5000  
const vite = spawn("npx", ["vite", "--host", "0.0.0.0", "--port", "5000"], {
  cwd: projectRoot,  // Run from root to resolve path aliases correctly
  stdio: ["inherit", "pipe", "pipe"],
  env: {
    ...process.env,
    VITE_API_URL: "http://localhost:8000"
  }
});

// Handle FastAPI output
fastapi.stdout?.on("data", (data) => {
  console.log(`[FastAPI] ${data}`);
});

fastapi.stderr?.on("data", (data) => {
  console.log(`[FastAPI] ${data}`);
});

// Handle Vite output
vite.stdout?.on("data", (data) => {
  console.log(`[Vite] ${data}`);
});

vite.stderr?.on("data", (data) => {
  console.log(`[Vite] ${data}`);
});

// Handle process exits
fastapi.on("close", (code) => {
  console.log(`FastAPI server exited with code ${code}`);
  vite.kill();
});

vite.on("close", (code) => {
  console.log(`Vite server exited with code ${code}`);
  fastapi.kill();
});

// Handle graceful shutdown
process.on("SIGINT", () => {
  console.log("Shutting down servers...");
  fastapi.kill("SIGINT");
  vite.kill("SIGINT");
});

process.on("SIGTERM", () => {
  console.log("Terminating servers...");
  fastapi.kill("SIGTERM");
  vite.kill("SIGTERM");
});