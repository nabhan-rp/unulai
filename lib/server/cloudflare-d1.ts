import { getRuntimeCloudflareEnv, getServerSecret } from './cloudflare-env';

interface D1RestConfig {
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

async function getD1RestConfig(): Promise<D1RestConfig | null> {
  const [accountId, apiToken, databaseId] = await Promise.all([
    getServerSecret('CLOUDFLARE_ACCOUNT_ID'),
    getServerSecret('CLOUDFLARE_API_TOKEN'),
    getServerSecret('CLOUDFLARE_D1_DATABASE_ID'),
  ]);
  if (!accountId || !apiToken || !databaseId) {
    return null;
  }
  return { accountId, apiToken, databaseId };
}

export async function isCloudflareD1Available(): Promise<boolean> {
  const cfEnv = await getRuntimeCloudflareEnv();
  if (cfEnv?.ENKI_DB && typeof cfEnv.ENKI_DB.prepare === 'function') {
    return true;
  }
  return (await getD1RestConfig()) !== null;
}

/**
 * Executes a strictly parameterized SQL statement against Cloudflare D1.
 * Priority 1: Native Workers binding `env.ENKI_DB` via @opennextjs/cloudflare.
 * Priority 2: Cloudflare D1 REST API (for external Node.js / Cloud Run / Vercel hosts).
 */
export async function d1Query<T extends Record<string, unknown> = D1QueryResultRow>(
  sql: string,
  params: Array<string | number | null> = []
): Promise<T[]> {
  // 1. Native Cloudflare Workers D1 Binding (zero-latency, no API token required)
  const cfEnv = await getRuntimeCloudflareEnv();
  if (cfEnv?.ENKI_DB && typeof cfEnv.ENKI_DB.prepare === 'function') {
    const stmt = cfEnv.ENKI_DB.prepare(sql);
    const bound = params.length > 0 ? stmt.bind(...params) : stmt;
    const outcome = await bound.all<T>();
    if (!outcome.success) {
      throw new Error(`Cloudflare D1 binding error: ${outcome.error ?? 'query gagal'}`);
    }
    return outcome.results ?? [];
  }

  // 2. Cloudflare D1 REST API Fallback
  const cfg = await getD1RestConfig();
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
  if (d1Initialized || !(await isCloudflareD1Available())) return;
  for (const stmt of SCHEMA_STATEMENTS) {
    await d1Query(stmt, []);
  }
  d1Initialized = true;
}
