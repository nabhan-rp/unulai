import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { getRuntimeCloudflareEnv, getServerSecret } from './cloudflare-env';

interface R2S3Config {
  bucketName: string;
  endpoint: string;
  accessKeyId: string;
  secretAccessKey: string;
}

async function getR2S3Config(): Promise<R2S3Config | null> {
  const [bucketName, endpointRaw, accessKeyId, secretAccessKey] = await Promise.all([
    getServerSecret('CLOUDFLARE_R2_BUCKET_NAME'),
    getServerSecret('CLOUDFLARE_R2_ENDPOINT'),
    getServerSecret('CLOUDFLARE_R2_ACCESS_KEY_ID'),
    getServerSecret('CLOUDFLARE_R2_SECRET_ACCESS_KEY'),
  ]);
  const endpoint = endpointRaw.replace(/\/+$/, '');
  if (!bucketName || !endpoint || !accessKeyId || !secretAccessKey) {
    return null;
  }
  return { bucketName, endpoint, accessKeyId, secretAccessKey };
}

export async function isCloudflareR2Available(): Promise<boolean> {
  const cfEnv = await getRuntimeCloudflareEnv();
  if (cfEnv?.ENKI_R2 && typeof cfEnv.ENKI_R2.put === 'function') {
    return true;
  }
  return (await getR2S3Config()) !== null;
}

function getLocalR2BaseDir(): string {
  return path.resolve(os.tmpdir(), 'unul-enki-bug-store', 'r2');
}

function resolveConfinedLocalPath(objectKey: string): string {
  const baseDir = getLocalR2BaseDir();
  const safeRelative = objectKey.replace(/^\/+/, '').replace(/\.\./g, '');
  const resolved = path.resolve(baseDir, safeRelative);
  if (!resolved.startsWith(baseDir + path.sep)) {
    throw new Error('Object key berada di luar direktori penyimpanan yang diizinkan.');
  }
  return resolved;
}

function sha256Hex(data: Buffer | string): string {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac('sha256', key).update(data, 'utf8').digest();
}

function encodeS3Path(key: string): string {
  return key
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

/**
 * Signs an S3-compatible request for Cloudflare R2 using AWS Signature Version 4.
 */
function signR2Request(params: {
  cfg: R2S3Config;
  method: 'GET' | 'PUT' | 'DELETE';
  objectKey: string;
  payload: Buffer;
  contentType?: string;
}): { url: string; headers: Record<string, string> } {
  const { cfg, method, objectKey, payload, contentType } = params;
  const endpointUrl = new URL(cfg.endpoint);
  const canonicalUri = `/${encodeURIComponent(cfg.bucketName)}/${encodeS3Path(objectKey)}`;
  const url = `${endpointUrl.origin}${canonicalUri}`;

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const region = 'auto';
  const service = 's3';
  const payloadHash = sha256Hex(payload);

  const canonicalHeadersMap: Record<string, string> = {
    host: endpointUrl.host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  };
  if (contentType) {
    canonicalHeadersMap['content-type'] = contentType;
  }

  const sortedHeaderKeys = Object.keys(canonicalHeadersMap).sort();
  const canonicalHeaders = sortedHeaderKeys
    .map((k) => `${k}:${canonicalHeadersMap[k]}\n`)
    .join('');
  const signedHeaders = sortedHeaderKeys.join(';');

  const canonicalRequest = [
    method,
    canonicalUri,
    '',
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = hmacSha256(`AWS4${cfg.secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, 'aws4_request');
  const signature = crypto
    .createHmac('sha256', kSigning)
    .update(stringToSign, 'utf8')
    .digest('hex');

  const authorization = `AWS4-HMAC-SHA256 Credential=${cfg.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const headers: Record<string, string> = {
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
    Authorization: authorization,
  };
  if (contentType) {
    headers['Content-Type'] = contentType;
  }

  return { url, headers };
}

export async function r2PutObject(
  objectKey: string,
  body: Buffer,
  contentType: string
): Promise<'live' | 'fallback'> {
  // 1. Native Cloudflare Workers R2 Binding
  const cfEnv = await getRuntimeCloudflareEnv();
  if (cfEnv?.ENKI_R2 && typeof cfEnv.ENKI_R2.put === 'function') {
    await cfEnv.ENKI_R2.put(objectKey, new Uint8Array(body), {
      httpMetadata: { contentType },
    });
    return 'live';
  }

  // 2. Cloudflare R2 S3-compatible API
  const cfg = await getR2S3Config();
  if (cfg) {
    const signed = signR2Request({
      cfg,
      method: 'PUT',
      objectKey,
      payload: body,
      contentType,
    });
    const res = await fetch(signed.url, {
      method: 'PUT',
      headers: signed.headers,
      body: new Uint8Array(body),
    });
    if (!res.ok) {
      throw new Error(`Cloudflare R2 upload gagal (HTTP ${res.status}).`);
    }
    return 'live';
  }

  // 3. Confined local temp directory fallback
  const targetPath = resolveConfinedLocalPath(objectKey);
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.writeFile(targetPath, body);
  return 'fallback';
}

export async function r2GetObject(objectKey: string): Promise<Buffer | null> {
  // 1. Native Cloudflare Workers R2 Binding
  const cfEnv = await getRuntimeCloudflareEnv();
  if (cfEnv?.ENKI_R2 && typeof cfEnv.ENKI_R2.get === 'function') {
    const obj = await cfEnv.ENKI_R2.get(objectKey);
    if (!obj) return null;
    const buf = await obj.arrayBuffer();
    return Buffer.from(buf);
  }

  // 2. Cloudflare R2 S3-compatible API
  const cfg = await getR2S3Config();
  if (cfg) {
    const signed = signR2Request({
      cfg,
      method: 'GET',
      objectKey,
      payload: Buffer.alloc(0),
    });
    const res = await fetch(signed.url, {
      method: 'GET',
      headers: signed.headers,
      cache: 'no-store',
    });
    if (res.status === 404) return null;
    if (!res.ok) {
      throw new Error(`Cloudflare R2 download gagal (HTTP ${res.status}).`);
    }
    const arrayBuf = await res.arrayBuffer();
    return Buffer.from(arrayBuf);
  }

  // 3. Confined local temp directory fallback
  try {
    const targetPath = resolveConfinedLocalPath(objectKey);
    return await fs.readFile(targetPath);
  } catch {
    return null;
  }
}

export function buildSafeR2ObjectKey(bugId: string, originalFilename: string): string {
  const safeBugId = bugId.replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase() || 'BUG-ENKI';
  const extMatch = /\.[a-zA-Z0-9]{1,8}$/.exec(originalFilename.trim());
  const ext = extMatch ? extMatch[0].toLowerCase() : '.bin';
  const randomId = crypto.randomUUID();
  return `enki-bugs/${safeBugId}/${randomId}${ext}`;
}
