const fs = require("fs");
const path = require("path");
const csvSync = require("csv-parse/sync");
const natural = require("natural");

// Configuration
const CSV_RELATIVE_PATH = "./data/AyurGenixAI_Dataset.csv"; // required to be part of repo
const TOP_K = 4;
const RATE_LIMIT_PER_MIN = 10; // per IP (best-effort, per instance)
const MAX_QUESTION_LENGTH = 1000;

let cache = { docs: null, tfidf: null, loadedAt: 0 };
const rateMap = new Map(); // ip -> { count, ts }

function getCsvPath() {
  // Resolve relative to project root in Vercel runtime
  return path.resolve(process.cwd(), CSV_RELATIVE_PATH);
}

function loadCSV() {
  const csvPath = getCsvPath();
  if (!fs.existsSync(csvPath)) {
    throw new Error(`CSV not found at ${CSV_RELATIVE_PATH}. Please add it to the repo.`);
  }
  const raw = fs.readFileSync(csvPath, "utf8");
  const records = csvSync.parse(raw, { columns: true, skip_empty_lines: true });
  return records.map((r, i) => {
    const text = Object.values(r).filter(Boolean).join(" — ");
    return { id: i, text };
  });
}

function buildIndex(documents) {
  const tfidf = new natural.TfIdf();
  documents.forEach((d) => tfidf.addDocument((d.text || "").toLowerCase()));
  return { tfidf, documents };
}

function getIndex() {
  const FRESH_MS = 10 * 60 * 1000; // 10 minutes
  const now = Date.now();
  if (!cache.docs || now - cache.loadedAt > FRESH_MS) {
    const docs = loadCSV();
    const { tfidf } = buildIndex(docs);
    cache = { docs, tfidf, loadedAt: now };
  }
  return cache;
}

function tokenize(text) {
  const tokenizer = new natural.WordTokenizer();
  return tokenizer.tokenize((text || "").toLowerCase());
}

function retrieve(question, topK = TOP_K) {
  const { docs, tfidf } = getIndex();
  const qtokens = tokenize(question);
  const scores = docs.map((doc, idx) => {
    let score = 0;
    for (const t of qtokens) {
      try { score += tfidf.tfidf(t, idx) || 0; } catch (_) {}
    }
    return { idx, score, doc };
  });
  scores.sort((a, b) => b.score - a.score);
  return scores.slice(0, topK).filter((s) => s.score > 0).map((s) => s.doc);
}

function buildPrompt(question, contexts) {
  const system = "You are an assistant that answers user questions using only the provided context. If the answer is not in the context, say you don't know and optionally offer to search. Be concise, include references to 'source row id' if used.";
  const ctx = contexts.map((t) => `ROW ${t.id}:\n${t.text}`).join("\n\n---\n\n");
  const user = `Context:\n${ctx}\n\nUser question:\n${question}\n\nAnswer in natural language and cite source row ids where helpful.`;
  return `${system}\n\n${user}`;
}

async function callGemini(prompt) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is not set");
  const model = process.env.GEMINI_MODEL || "gemini-1.5-flash-latest";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;

  const resp = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [ { role: "user", parts: [{ text: prompt }] } ],
      generationConfig: { temperature: 0.1, maxOutputTokens: 800 },
    }),
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(`Gemini error: ${resp.status} ${txt}`);
  }
  const data = await resp.json();
  const text = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts.map((p) => p.text || "").join("")) || "";
  return text.trim();
}

function getClientIp(req) {
  const xf = req.headers["x-forwarded-for"] || req.headers["X-Forwarded-For"]; 
  if (xf) return String(xf).split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function checkRateLimit(req) {
  const ip = getClientIp(req);
  const now = Date.now();
  const bucket = rateMap.get(ip) || { count: 0, ts: now };
  if (now - bucket.ts > 60 * 1000) { bucket.count = 0; bucket.ts = now; }
  bucket.count += 1;
  rateMap.set(ip, bucket);
  if (bucket.count > RATE_LIMIT_PER_MIN) {
    const retry = 60 - Math.floor((now - bucket.ts) / 1000);
    const err = new Error("rate limit");
    err.status = 429; err.retryAfter = retry; throw err;
  }
}

module.exports = async function handler(req, res) {
  try {
    if (req.method === "OPTIONS") {
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
      return res.status(204).end();
    }

    if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

    checkRateLimit(req);

    const contentType = req.headers["content-type"] || "";
    if (!String(contentType).includes("application/json")) {
      return res.status(415).json({ error: "Content-Type must be application/json" });
    }

    const body = req.body || {};
    let question = String(body.question || "").replace(/[\u0000-\u001F\u007F]/g, "").trim();
    if (!question) return res.status(400).json({ error: "question required" });
    if (question.length > MAX_QUESTION_LENGTH) question = question.slice(0, MAX_QUESTION_LENGTH);

    const top = retrieve(question, TOP_K);
    const prompt = buildPrompt(question, top);
    const answer = await callGemini(prompt);

    res.setHeader("Access-Control-Allow-Origin", "*");
    return res.status(200).json({
      answer,
      sources: top.map((t) => ({ id: t.id, text: t.text.slice(0, 500) })),
    });
  } catch (err) {
    const status = err.status || 500;
    const payload = { error: "server_error", message: err.message || String(err) };
    if (status === 429 && err.retryAfter) {
      res.setHeader("Retry-After", String(err.retryAfter));
    }
    res.setHeader("Access-Control-Allow-Origin", "*");
    return res.status(status).json(payload);
  }
};
