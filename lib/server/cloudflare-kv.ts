import { getRuntimeCloudflareEnv, getServerSecret } from './cloudflare-env';

interface MemoryCacheEntry {
  value: string;
  expiresAt: number;
}

const memoryKvStore = new Map<string, MemoryCacheEntry>();
const DEFAULT_TTL_SECONDS = 300;

interface KvRestConfig {
  accountId: string;
  apiToken: string;
  namespaceId: string;
}

async function getKvRestConfig(): Promise<KvRestConfig | null> {
  const [accountId, apiToken, namespaceId] = await Promise.all([
    getServerSecret('CLOUDFLARE_ACCOUNT_ID'),
    getServerSecret('CLOUDFLARE_API_TOKEN'),
    getServerSecret('CLOUDFLARE_KV_NAMESPACE_ID'),
  ]);
  if (!accountId || !apiToken || !namespaceId) {
    return null;
  }
  return { accountId, apiToken, namespaceId };
}

export async function isCloudflareKvAvailable(): Promise<boolean> {
  const cfEnv = await getRuntimeCloudflareEnv();
  if (cfEnv?.ENKI_KV && typeof cfEnv.ENKI_KV.get === 'function') {
    return true;
  }
  return (await getKvRestConfig()) !== null;
}

function buildKvValueUrl(cfg: KvRestConfig, key: string): string {
  return `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(
    cfg.accountId
  )}/storage/kv/namespaces/${encodeURIComponent(cfg.namespaceId)}/values/${encodeURIComponent(key)}`;
}

export async function kvGetJson<T>(key: string): Promise<T | null> {
  // 1. Native Cloudflare Workers KV Binding
  const cfEnv = await getRuntimeCloudflareEnv();
  if (cfEnv?.ENKI_KV && typeof cfEnv.ENKI_KV.get === 'function') {
    try {
      const value = await cfEnv.ENKI_KV.get<T>(key, 'json');
      return value ?? null;
    } catch {
      return null;
    }
  }

  // 2. Cloudflare KV REST API
  const cfg = await getKvRestConfig();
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

  // 3. In-memory TTL fallback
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
  const safeTtl = Math.max(60, Math.floor(ttlSeconds));

  // 1. Native Cloudflare Workers KV Binding
  const cfEnv = await getRuntimeCloudflareEnv();
  if (cfEnv?.ENKI_KV && typeof cfEnv.ENKI_KV.put === 'function') {
    try {
      await cfEnv.ENKI_KV.put(key, serialized, { expirationTtl: safeTtl });
      return;
    } catch {
      // Non-fatal cache write failure
    }
  }

  // 2. Cloudflare KV REST API
  const cfg = await getKvRestConfig();
  if (cfg) {
    try {
      const url = `${buildKvValueUrl(cfg, key)}?expiration_ttl=${safeTtl}`;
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
      // Non-fatal cache write failure
    }
  }

  // 3. In-memory TTL fallback
  memoryKvStore.set(key, {
    value: serialized,
    expiresAt: Date.now() + Math.max(10, ttlSeconds) * 1000,
  });
}

export async function kvDeleteKey(key: string): Promise<void> {
  const cfEnv = await getRuntimeCloudflareEnv();
  if (cfEnv?.ENKI_KV && typeof cfEnv.ENKI_KV.delete === 'function') {
    try {
      await cfEnv.ENKI_KV.delete(key);
    } catch {
      // Non-fatal purge failure
    }
  }

  const cfg = await getKvRestConfig();
  if (cfg) {
    try {
      await fetch(buildKvValueUrl(cfg, key), {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${cfg.apiToken}`,
        },
      });
    } catch {
      // Non-fatal purge failure
    }
  }
  memoryKvStore.delete(key);
}
