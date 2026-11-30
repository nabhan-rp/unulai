-- Cloudflare D1 (SQLite) migration for Enki Engine Bug Management
-- Tables: enki_bugs, enki_bug_comments, enki_bug_status_events, enki_bug_attachments

CREATE TABLE IF NOT EXISTS enki_bugs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  error_code TEXT NOT NULL,
  category TEXT NOT NULL,
  subsystem TEXT NOT NULL,
  severity TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Verified',
  file_path TEXT NOT NULL,
  line_range TEXT NOT NULL DEFAULT '',
  target_branch TEXT NOT NULL DEFAULT 'open/needs-pr',
  summary TEXT NOT NULL,
  unul_repro TEXT NOT NULL DEFAULT '',
  observed_output TEXT NOT NULL DEFAULT '',
  expected_behavior TEXT NOT NULL DEFAULT '',
  reporter_handle TEXT NOT NULL DEFAULT 'enki-audit',
  is_community_submission INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_enki_bugs_status ON enki_bugs(status);
CREATE INDEX IF NOT EXISTS idx_enki_bugs_category ON enki_bugs(category);
CREATE INDEX IF NOT EXISTS idx_enki_bugs_updated_at ON enki_bugs(updated_at DESC);

CREATE TABLE IF NOT EXISTS enki_bug_comments (
  id TEXT PRIMARY KEY,
  bug_id TEXT NOT NULL,
  author_handle TEXT NOT NULL,
  body TEXT NOT NULL,
  attachment_id TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (bug_id) REFERENCES enki_bugs(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_enki_bug_comments_bug_id ON enki_bug_comments(bug_id, created_at ASC);

CREATE TABLE IF NOT EXISTS enki_bug_status_events (
  id TEXT PRIMARY KEY,
  bug_id TEXT NOT NULL,
  status TEXT NOT NULL,
  actor_handle TEXT NOT NULL DEFAULT 'enki-audit',
  recorded_at TEXT NOT NULL,
  FOREIGN KEY (bug_id) REFERENCES enki_bugs(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_enki_status_events_recorded_at ON enki_bug_status_events(recorded_at ASC);
CREATE INDEX IF NOT EXISTS idx_enki_status_events_bug_id ON enki_bug_status_events(bug_id, recorded_at ASC);

CREATE TABLE IF NOT EXISTS enki_bug_attachments (
  id TEXT PRIMARY KEY,
  bug_id TEXT NOT NULL,
  comment_id TEXT,
  object_key TEXT NOT NULL UNIQUE,
  filename TEXT NOT NULL,
  content_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  uploaded_by TEXT NOT NULL DEFAULT 'developer',
  created_at TEXT NOT NULL,
  FOREIGN KEY (bug_id) REFERENCES enki_bugs(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_enki_attachments_bug_id ON enki_bug_attachments(bug_id, created_at DESC);
