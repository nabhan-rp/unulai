import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  normalizeBasePath,
  parsePortalRoute,
  resolveDeployConfig,
  stripBasePath,
  withBasePath,
} from './deploy-config';

test('auto-detects GitHub Pages when GITHUB_ACTIONS=true', () => {
  const cfg = resolveDeployConfig({
    DEPLOY_TARGET: 'auto',
    GITHUB_ACTIONS: 'true',
    NEXT_PUBLIC_BASE_PATH: 'unul/',
  });
  assert.equal(cfg.target, 'github-pages');
  assert.equal(cfg.isStaticExport, true);
  assert.equal(cfg.trailingSlash, true);
  assert.equal(cfg.basePath, '/unul');
  assert.equal(cfg.aiEnabled, false);
});

test('auto-detects Vercel, Netlify, Cloudflare, and standalone modes', () => {
  assert.equal(resolveDeployConfig({ VERCEL: '1' }).target, 'vercel');
  assert.equal(resolveDeployConfig({ VERCEL: '1' }).aiEnabled, true);
  assert.equal(resolveDeployConfig({ NETLIFY: 'true' }).target, 'netlify');
  assert.equal(resolveDeployConfig({ CF_PAGES: '1' }).target, 'cloudflare');
  assert.equal(resolveDeployConfig({ WORKERS_CI: '1' }).target, 'cloudflare');
  assert.equal(resolveDeployConfig({ WORKERS_CI: '1' }).isStaticExport, false);
  assert.equal(resolveDeployConfig({ WORKERS_CI: '1' }).aiEnabled, true);
  assert.equal(resolveDeployConfig({}).target, 'standalone');
  assert.equal(resolveDeployConfig({}).isStaticExport, false);
});

test('normalizes basePath and parses portal routes accurately', () => {
  assert.equal(normalizeBasePath('/'), '');
  assert.equal(normalizeBasePath('unul/'), '/unul');
  assert.equal(withBasePath('/docs/pendahuluan', '/unul'), '/unul/docs/pendahuluan');
  assert.equal(stripBasePath('/unul/docs/contoh-game-tui-gui/', '/unul'), '/docs/contoh-game-tui-gui');

  assert.deepEqual(parsePortalRoute('/'), { view: 'landing' });
  assert.deepEqual(parsePortalRoute('/docs'), { view: 'docs', slug: 'pendahuluan' });
  assert.deepEqual(parsePortalRoute('/docs/contoh-game-tui-gui'), {
    view: 'docs',
    slug: 'contoh-game-tui-gui',
  });
  assert.deepEqual(parsePortalRoute('/playground'), { view: 'playground' });
  assert.deepEqual(parsePortalRoute('/studio'), { view: 'studio' });
});

test('Cloudflare Workers wrangler.toml and open-next.config.ts keep aligned R2 Regional Cache and bindings without DO', () => {
  const root = process.cwd();
  const wranglerToml = fs.readFileSync(path.join(root, 'wrangler.toml'), 'utf8');
  const openNextConfig = fs.readFileSync(path.join(root, 'open-next.config.ts'), 'utf8');

  const nameMatch = wranglerToml.match(/^name\s*=\s*"([^"]+)"/m);
  assert.equal(nameMatch?.[1], 'unulai', 'Worker name must remain unulai');

  assert.match(
    wranglerToml,
    /\[\[services\]\][\s\S]*?binding\s*=\s*"WORKER_SELF_REFERENCE"[\s\S]*?service\s*=\s*"unulai"/,
    'WORKER_SELF_REFERENCE must match Worker name "unulai" to prevent API error 10143'
  );
  assert.match(wranglerToml, /binding\s*=\s*"ASSETS"/);
  assert.match(wranglerToml, /binding\s*=\s*"ENKI_DB"[\s\S]*?database_name\s*=\s*"enki-bugs-db"/);
  assert.match(wranglerToml, /binding\s*=\s*"ENKI_KV"/);
  assert.match(wranglerToml, /binding\s*=\s*"ENKI_R2"[\s\S]*?bucket_name\s*=\s*"enki-bug-artifacts"/);
  assert.match(
    wranglerToml,
    /binding\s*=\s*"NEXT_INC_CACHE_R2_BUCKET"[\s\S]*?bucket_name\s*=\s*"unulai-opennext-cache"/,
    'NEXT_INC_CACHE_R2_BUCKET must bind to unulai-opennext-cache'
  );
  assert.doesNotMatch(
    wranglerToml,
    /\[durable_objects\]|DOQueueHandler|DOShardedTagCache/,
    'wrangler.toml must not introduce Durable Objects for unulai'
  );

  assert.match(openNextConfig, /overrides\/incremental-cache\/r2-incremental-cache/);
  assert.match(openNextConfig, /overrides\/incremental-cache\/regional-cache/);
  assert.match(openNextConfig, /withRegionalCache\s*\(\s*r2IncrementalCache/);
  assert.match(openNextConfig, /mode:\s*['"]long-lived['"]/);
  assert.match(openNextConfig, /shouldLazilyUpdateOnCacheHit:\s*true/);
  assert.doesNotMatch(openNextConfig, /doQueue|doShardedTagCache/);
});
