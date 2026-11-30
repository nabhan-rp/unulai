interface MemoryCacheEntry {
  value: string;
  expiresAt: number;
}

const memoryKvStore = new Map<string, MemoryCacheEntry>();
const DEFAULT_TTL_SECONDS = 300;

interface KvConfig {
  accountId: string;
  apiToken: string;
  namespaceId: string;
}

function getKvConfig(): KvConfig | null {
  const accountId = (process.env.CLOUDFLARE_ACCOUNT_ID ?? '').trim();
  const apiToken = (process.env.CLOUDFLARE_API_TOKEN ?? '').trim();
  const namespaceId = (process.env.CLOUDFLARE_KV_NAMESPACE_ID ?? '').trim();
  if (!accountId || !apiToken || !namespaceId) {
    return null;
  }
  return { accountId, apiToken, namespaceId };
}

export function isCloudflareKvConfigured(): boolean {
  return getKvConfig() !== null;
}

function buildKvValueUrl(cfg: KvConfig, key: string): string {
  return `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(
    cfg.accountId
  )}/storage/kv/namespaces/${encodeURIComponent(cfg.namespaceId)}/values/${encodeURIComponent(key)}`;
}

export async function kvGetJson<T>(key: string): Promise<T | null> {
  const cfg = getKvConfig();
  if (cfg) {
    try {
      const res = await fetch(buildKvValueUrl(cfg, key), {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${cfg.apiToken}`,
        },
        cache: 'no-store',
      });
      if (res.status === 404) return null;
      if (!res.ok) return null;
      const text = await res.text();
      return JSON.parse(text) as T;
    } catch {
      return null;
    }
  }

  const entry = memoryKvStore.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    memoryKvStore.delete(key);
    return null;
  }
  try {
    return JSON.parse(entry.value) as T;
  } catch {
    return null;
  }
}

export async function kvPutJson(
  key: string,
  value: unknown,
  ttlSeconds: number = DEFAULT_TTL_SECONDS
): Promise<void> {
  const serialized = JSON.stringify(value);
  const cfg = getKvConfig();
  if (cfg) {
    try {
      const url = `${buildKvValueUrl(cfg, key)}?expiration_ttl=${Math.max(60, Math.floor(ttlSeconds))}`;
      await fetch(url, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${cfg.apiToken}`,
          'Content-Type': 'application/json',
        },
        body: serialized,
      });
      return;
    } catch {
      // Non-fatal cache write failure; continue serving from primary store
    }
  }

  memoryKvStore.set(key, {
    value: serialized,
    expiresAt: Date.now() + Math.max(10, ttlSeconds) * 1000,
  });
}

export async function kvDeleteKey(key: string): Promise<void> {
  const cfg = getKvConfig();
  if (cfg) {
    try {
      await fetch(buildKvValueUrl(cfg, key), {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${cfg.apiToken}`,
        },
      });
    } catch {
      // Non-fatal cache purge failure
    }
  }
  memoryKvStore.delete(key);
}
