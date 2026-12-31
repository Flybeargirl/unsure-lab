-- UNSURE LAB 4.0 · Cloudflare D1 Anonymous Stats & Short-Link Schema
CREATE TABLE IF NOT EXISTS quiz_completions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  quiz_id TEXT NOT NULL,
  result_key TEXT NOT NULL,
  scores_json TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_quiz_completions_qid ON quiz_completions(quiz_id);

CREATE TABLE IF NOT EXISTS short_shares (
  code TEXT PRIMARY KEY,
  payload_json TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
