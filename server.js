require("dotenv").config();
const path = require("path");
const express = require("express");
const { Pool } = require("pg");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname)));

let pool = null;
const rawDbUrl = (process.env.DATABASE_URL || "").trim();
const hasRealDbUrl = rawDbUrl.startsWith("postgres") && !rawDbUrl.includes("USER:PASSWORD");

if (hasRealDbUrl) {
  pool = new Pool({
    connectionString: rawDbUrl,
    ssl: { rejectUnauthorized: false },
  });

  pool
    .query(`
      CREATE TABLE IF NOT EXISTS quizzes (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        payload JSONB NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `)
    .catch((err) => {
      console.error("Neon DB init error:", err.message);
    });
}

// Healthcheck endpoint for Render & UptimeRobot
app.get("/health", async (_req, res) => {
  let dbStatus = "not_configured";
  if (pool) {
    try {
      await pool.query("SELECT 1");
      dbStatus = "connected";
    } catch {
      dbStatus = "error";
    }
  }
  res.status(200).json({
    status: "ok",
    db: dbStatus,
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/quizzes", async (_req, res) => {
  if (!pool) return res.json({ items: [], db: "not_configured" });
  try {
    const { rows } = await pool.query(
      "SELECT id, title, payload, created_at FROM quizzes ORDER BY created_at DESC LIMIT 50"
    );
    res.json({ items: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/quizzes", async (req, res) => {
  if (!pool) return res.status(503).json({ error: "DATABASE_URL is not configured" });
  const { title, payload } = req.body || {};
  if (!title || !payload) {
    return res.status(400).json({ error: "Missing title or payload" });
  }
  try {
    const { rows } = await pool.query(
      "INSERT INTO quizzes (title, payload) VALUES ($1, $2) RETURNING id, title, created_at",
      [title, payload]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`QuizzyForm server listening on port ${PORT}`);
});
