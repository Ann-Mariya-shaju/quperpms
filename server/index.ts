import express from "express";
import session from "express-session";
import { createServer } from "vite";
import { fileURLToPath, pathToFileURL } from "url";
import path from "path";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../shared/schema.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Database connection
let db: ReturnType<typeof drizzle>;
if (process.env.DATABASE_URL) {
  const sql = neon(process.env.DATABASE_URL);
  db = drizzle(sql, { schema });
} else {
  console.log("No DATABASE_URL found, using mock database");
}

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(
  session({
    secret: process.env.SESSION_SECRET || "dental-clinic-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Mock data for appointments (replace with database queries later)
const appointments = [
  {
    id: 1,
    patient_id: "P-001",
    patient_name: "Sofia Paul",
    date: "05-03-2025",
    time: "10:30 am",
    attending_dentist: "Dr. Clara",
    purpose_of_visit: "General Checkup",
    status: "Scheduled",
  },
  {
    id: 2,
    patient_id: "P-002", 
    patient_name: "John Smith",
    date: "05-03-2025",
    time: "11:00 am",
    attending_dentist: "Dr. Mark",
    purpose_of_visit: "Teeth Cleaning",
    status: "Confirmed",
  },
  {
    id: 3,
    patient_id: "P-003",
    patient_name: "Emma Wilson", 
    date: "05-03-2025",
    time: "02:30 pm",
    attending_dentist: "Dr. Clara",
    purpose_of_visit: "Root Canal",
    status: "Scheduled",
  },
];

app.get("/api/appointments", (req, res) => {
  res.json(appointments);
});

// Development server setup with Vite integration
if (process.env.NODE_ENV !== "production") {
  const vite = await createServer({
    configFile: path.resolve(__dirname, "../vite.config.ts"),
    server: { middlewareMode: true },
    appType: "spa",
  });

  app.use(vite.ssrFixStacktrace);
  app.use("/", vite.middlewares);
} else {
  // Production: serve static files
  const distPath = path.resolve(__dirname, "../dist/public");
  app.use(express.static(distPath));
  
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(port, "0.0.0.0", () => {
  const env = process.env.NODE_ENV || "development";
  console.log(`🦷 ToothClub server running on port ${port} in ${env} mode`);
  if (process.env.DATABASE_URL) {
    console.log("📊 Database connected");
  } else {
    console.log("⚠️  No database configured - using mock data");
  }
});