require("dotenv").config();
const fs = require("fs");
const path = require("path");
const express = require("express");
const { Pool } = require("pg");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "4mb" }));
app.use(express.static(path.join(__dirname)));

function loadDefault230QuizPayload() {
  try {
    const raw = fs.readFileSync(path.join(__dirname, "pic-data.js"), "utf8");
    const jsonStr = raw
      .replace(/^window\.PIC_CHAPTERS\s*=\s*/, "")
      .replace(/;\s*$/, "");
    const chapters = JSON.parse(jsonStr);
    const questions = chapters.flatMap((ch) =>
      (ch.questions || []).map((q, idx) => ({
        id: `${ch.id}_${idx + 1}`,
        type: q.type || "single",
        prompt: `[${ch.id.toUpperCase()}] ${q.prompt}`,
        options: Array.isArray(q.options) ? q.options : [],
        correctIndices: Array.isArray(q.correctIndices) ? q.correctIndices : [],
        shortAnswer: q.shortAnswer || "",
        explanation: q.explanation || "",
      }))
    );
    return {
      title: `Tổng hợp bộ đề pic/ (${questions.length} câu)`,
      description: `Toàn bộ ${questions.length} câu trắc nghiệm trích xuất từ 47 ảnh trong thư mục pic/.`,
      timeLimitMin: 90,
      passScore: 60,
      shuffleQuestions: false,
      shuffleOptions: false,
      instantFeedback: true,
      questions,
    };
  } catch (err) {
    console.error("Failed to read pic-data.js:", err.message);
    return null;
  }
}

let pool = null;
const rawDbUrl = (process.env.DATABASE_URL || "").trim().replace(/^['"]|['"]$/g, "");
const hasRealDbUrl =
  rawDbUrl.startsWith("postgres") &&
  !rawDbUrl.includes("USER:PASSWORD") &&
  !rawDbUrl.includes("YOUR_PASSWORD");

async function initDatabase() {
  if (!pool) return;
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS quizzes (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        payload JSONB NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    const { rows } = await pool.query("SELECT COUNT(*)::int AS cnt FROM quizzes");
    if (rows[0].cnt === 0) {
      const defaultPayload = loadDefault230QuizPayload();
      if (defaultPayload && defaultPayload.questions.length > 0) {
        await pool.query("INSERT INTO quizzes (title, payload) VALUES ($1, $2)", [
          defaultPayload.title,
          JSON.stringify(defaultPayload),
        ]);
        console.log(`Seeded ${defaultPayload.questions.length} questions into Neon PostgreSQL.`);
      }
    }
  } catch (err) {
    console.error("Neon DB init error:", err.message);
  }
}

if (hasRealDbUrl) {
  pool = new Pool({
    connectionString: rawDbUrl,
    ssl: { rejectUnauthorized: false },
  });
  initDatabase();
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
      "SELECT id, title, payload, created_at FROM quizzes ORDER BY id DESC LIMIT 50"
    );
    res.json({ items: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/quizzes/latest", async (_req, res) => {
  if (!pool) {
    const fallback = loadDefault230QuizPayload();
    return res.json({ item: fallback ? { id: 0, title: fallback.title, payload: fallback } : null, source: "static" });
  }
  try {
    const { rows } = await pool.query(
      "SELECT id, title, payload, created_at FROM quizzes ORDER BY id DESC LIMIT 1"
    );
    if (rows.length > 0) {
      return res.json({ item: rows[0], source: "neon" });
    }
    const fallback = loadDefault230QuizPayload();
    return res.json({ item: fallback ? { id: 0, title: fallback.title, payload: fallback } : null, source: "static" });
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
      [title, JSON.stringify(payload)]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/quizzes/seed-230", async (_req, res) => {
  if (!pool) return res.status(503).json({ error: "DATABASE_URL is not configured" });
  const defaultPayload = loadDefault230QuizPayload();
  if (!defaultPayload) {
    return res.status(500).json({ error: "Could not load pic-data.js" });
  }
  try {
    const { rows } = await pool.query(
      "INSERT INTO quizzes (title, payload) VALUES ($1, $2) RETURNING id, title, created_at",
      [defaultPayload.title, JSON.stringify(defaultPayload)]
    );
    res.status(201).json({ ...rows[0], count: defaultPayload.questions.length });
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
