interface D1Config {
  accountId: string;
  apiToken: string;
  databaseId: string;
}

interface D1QueryResultRow {
  [column: string]: unknown;
}

interface D1ApiResponse {
  success: boolean;
  errors?: Array<{ code: number; message: string }>;
  result?: Array<{
    success: boolean;
    results?: D1QueryResultRow[];
  }>;
}

function getD1Config(): D1Config | null {
  const accountId = (process.env.CLOUDFLARE_ACCOUNT_ID ?? '').trim();
  const apiToken = (process.env.CLOUDFLARE_API_TOKEN ?? '').trim();
  const databaseId = (process.env.CLOUDFLARE_D1_DATABASE_ID ?? '').trim();
  if (!accountId || !apiToken || !databaseId) {
    return null;
  }
  return { accountId, apiToken, databaseId };
}

export function isCloudflareD1Configured(): boolean {
  return getD1Config() !== null;
}

/**
 * Executes a strictly parameterized SQL statement against Cloudflare D1 REST API.
 * Never concatenate untrusted user input into `sql`; always pass values via `params`.
 */
export async function d1Query<T extends Record<string, unknown> = D1QueryResultRow>(
  sql: string,
  params: Array<string | number | null> = []
): Promise<T[]> {
  const cfg = getD1Config();
  if (!cfg) {
    throw new Error('Cloudflare D1 belum dikonfigurasi pada environment server.');
  }

  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(
    cfg.accountId
  )}/d1/database/${encodeURIComponent(cfg.databaseId)}/query`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.apiToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sql, params }),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Cloudflare D1 HTTP ${res.status}`);
  }

  const data = (await res.json()) as D1ApiResponse;
  if (!data.success || !Array.isArray(data.result) || !data.result[0]?.success) {
    const errText = data.errors?.map((e) => e.message).join('; ') || 'D1 query gagal.';
    throw new Error(`Cloudflare D1 error: ${errText}`);
  }

  return (data.result[0].results ?? []) as T[];
}

const SCHEMA_STATEMENTS: readonly string[] = [
  `CREATE TABLE IF NOT EXISTS enki_bugs (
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
    reporter_handle TEXT NOT NULL DEFAULT '@enki-audit',
    is_community_submission INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS enki_bug_comments (
    id TEXT PRIMARY KEY,
    bug_id TEXT NOT NULL,
    author_handle TEXT NOT NULL,
    body TEXT NOT NULL,
    attachment_id TEXT,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS enki_bug_status_events (
    id TEXT PRIMARY KEY,
    bug_id TEXT NOT NULL,
    status TEXT NOT NULL,
    actor_handle TEXT NOT NULL DEFAULT '@enki-audit',
    recorded_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS enki_bug_attachments (
    id TEXT PRIMARY KEY,
    bug_id TEXT NOT NULL,
    comment_id TEXT,
    object_key TEXT NOT NULL UNIQUE,
    filename TEXT NOT NULL,
    content_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    uploaded_by TEXT NOT NULL DEFAULT '@enki-dev',
    created_at TEXT NOT NULL
  )`,
];

let d1Initialized = false;

export async function ensureD1Schema(): Promise<void> {
  if (d1Initialized || !isCloudflareD1Configured()) return;
  for (const stmt of SCHEMA_STATEMENTS) {
    await d1Query(stmt, []);
  }
  d1Initialized = true;
}
