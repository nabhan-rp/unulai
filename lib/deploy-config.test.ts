import test from 'node:test';
import assert from 'node:assert/strict';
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
