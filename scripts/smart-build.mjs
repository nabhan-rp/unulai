import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

function resolveLocalBin(binName) {
  const ext = process.platform === 'win32' ? '.cmd' : '';
  const candidate = path.resolve(process.cwd(), 'node_modules', '.bin', `${binName}${ext}`);
  return fs.existsSync(candidate) ? candidate : null;
}

function runCommand(command, args, extraEnv = {}) {
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    env: { ...process.env, NODE_ENV: 'production', ...extraEnv },
    shell: process.platform === 'win32',
  });
  if (result.error) {
    console.error(`[smart-build] Failed to execute ${command}:`, result.error);
    process.exit(1);
  }
  process.exit(result.status ?? 0);
}

const isInternalNextBuild = process.env.OPENNEXT_INTERNAL_BUILD === '1';
const isCloudflareTarget =
  process.env.WORKERS_CI === '1' ||
  process.env.WORKERS_CI === 'true' ||
  process.env.CF_PAGES === '1' ||
  process.env.CF_PAGES === 'true' ||
  (process.env.DEPLOY_TARGET ?? '').trim().toLowerCase() === 'cloudflare';

if (!isInternalNextBuild && isCloudflareTarget) {
  console.log('[smart-build] Cloudflare Workers CI detected -> running OpenNext Cloudflare build...');
  const openNextBin = resolveLocalBin('opennextjs-cloudflare');
  if (openNextBin) {
    runCommand(openNextBin, ['build'], {
      OPENNEXT_INTERNAL_BUILD: '1',
      DEPLOY_TARGET: 'cloudflare',
    });
  } else {
    runCommand('npx', ['--yes', '@opennextjs/cloudflare', 'build'], {
      OPENNEXT_INTERNAL_BUILD: '1',
      DEPLOY_TARGET: 'cloudflare',
    });
  }
} else {
  const nextBin = resolveLocalBin('next');
  if (nextBin) {
    runCommand(nextBin, ['build']);
  } else {
    runCommand('npx', ['next', 'build']);
  }
}
