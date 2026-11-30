export type DeployTarget =
  | 'github-pages'
  | 'vercel'
  | 'netlify'
  | 'cloudflare'
  | 'standalone';

export interface ResolvedDeployConfig {
  target: DeployTarget;
  isStaticExport: boolean;
  basePath: string;
  trailingSlash: boolean;
  aiEnabled: boolean;
}

export function normalizeBasePath(raw?: string | null): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed || trimmed === '/') return '';
  const withoutTrailing = trimmed.replace(/\/+$/, '');
  if (!withoutTrailing) return '';
  return withoutTrailing.startsWith('/') ? withoutTrailing : `/${withoutTrailing}`;
}

export function resolveDeployConfig(
  env: Record<string, string | undefined>
): ResolvedDeployConfig {
  const rawTarget = (env.DEPLOY_TARGET ?? 'auto').trim().toLowerCase();

  let target: DeployTarget = 'standalone';
  if (
    rawTarget === 'github-pages' ||
    rawTarget === 'vercel' ||
    rawTarget === 'netlify' ||
    rawTarget === 'cloudflare' ||
    rawTarget === 'standalone'
  ) {
    target = rawTarget;
  } else {
    // Auto-detect hosting provider from standard CI/CD environment variables
    if (env.VERCEL === '1' || env.VERCEL === 'true') {
      target = 'vercel';
    } else if (env.NETLIFY === 'true') {
      target = 'netlify';
    } else if (
      env.WORKERS_CI === '1' ||
      env.WORKERS_CI === 'true' ||
      env.CF_PAGES === '1' ||
      env.CF_PAGES === 'true'
    ) {
      target = 'cloudflare';
    } else if (env.GITHUB_ACTIONS === 'true') {
      target = 'github-pages';
    } else {
      target = 'standalone';
    }
  }

  const isStaticExport = target === 'github-pages';
  const basePath = normalizeBasePath(env.NEXT_PUBLIC_BASE_PATH);
  const rawAi = (env.NEXT_PUBLIC_ENABLE_AI ?? 'auto').trim().toLowerCase();

  let aiEnabled: boolean;
  if (rawAi === 'false' || rawAi === '0') {
    aiEnabled = false;
  } else if (rawAi === 'true' || rawAi === '1') {
    aiEnabled = true;
  } else {
    aiEnabled = !isStaticExport;
  }

  return {
    target,
    isStaticExport,
    basePath,
    trailingSlash: isStaticExport,
    aiEnabled,
  };
}

export function getClientBasePath(): string {
  return normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
}

export function getClientDeployMode(): DeployTarget {
  const mode = (process.env.NEXT_PUBLIC_DEPLOY_MODE ?? 'standalone').trim().toLowerCase();
  if (
    mode === 'github-pages' ||
    mode === 'vercel' ||
    mode === 'netlify' ||
    mode === 'cloudflare' ||
    mode === 'standalone'
  ) {
    return mode;
  }
  return 'standalone';
}

export function isClientAiEnabled(): boolean {
  const raw = (process.env.NEXT_PUBLIC_ENABLE_AI ?? 'auto').trim().toLowerCase();
  if (raw === 'false' || raw === '0') return false;
  if (raw === 'true' || raw === '1') return true;
  return getClientDeployMode() !== 'github-pages';
}

export function withBasePath(path: string, basePath?: string): string {
  const normalizedBase = normalizeBasePath(basePath);
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (!normalizedBase) return cleanPath;
  if (cleanPath === '/') return `${normalizedBase}/`;
  if (cleanPath === normalizedBase || cleanPath.startsWith(`${normalizedBase}/`)) {
    return cleanPath;
  }
  return `${normalizedBase}${cleanPath}`;
}

export function stripBasePath(pathname: string, basePath?: string): string {
  const normalizedBase = normalizeBasePath(basePath);
  let result = (pathname || '/').trim();
  if (!result.startsWith('/')) result = `/${result}`;

  if (normalizedBase && (result === normalizedBase || result.startsWith(`${normalizedBase}/`))) {
    result = result.slice(normalizedBase.length) || '/';
  }

  if (result.length > 1 && result.endsWith('/')) {
    result = result.replace(/\/+$/, '');
  }
  return result || '/';
}

export type PortalRoute =
  | { view: 'landing' }
  | { view: 'ai-docs'; slug: string }
  | { view: 'chat' }
  | { view: 'datasets' }
  | { view: 'training' }
  | { view: 'stack' }
  | { view: 'engine' }
  | { view: 'docs'; slug: string }
  | { view: 'playground' }
  | { view: 'studio' };

export function parsePortalRoute(logicalPath: string): PortalRoute {
  const clean = stripBasePath(logicalPath);
  if (clean === '/' || clean === '') {
    return { view: 'landing' };
  }
  if (clean === '/ai-docs') {
    return { view: 'ai-docs', slug: 'pengantar-ekosistem' };
  }
  if (clean.startsWith('/ai-docs/')) {
    const slug = decodeURIComponent(
      clean.slice('/ai-docs/'.length).split('/')[0] || 'pengantar-ekosistem'
    );
    return { view: 'ai-docs', slug };
  }
  if (clean === '/chat') {
    return { view: 'chat' };
  }
  if (clean === '/datasets') {
    return { view: 'datasets' };
  }
  if (clean === '/training') {
    return { view: 'training' };
  }
  if (clean === '/stack') {
    return { view: 'stack' };
  }
  if (clean === '/engine') {
    return { view: 'engine' };
  }
  if (clean === '/playground') {
    return { view: 'playground' };
  }
  if (clean === '/studio') {
    return { view: 'studio' };
  }
  if (clean === '/docs') {
    return { view: 'docs', slug: 'pendahuluan' };
  }
  if (clean.startsWith('/docs/')) {
    const slug = decodeURIComponent(clean.slice('/docs/'.length).split('/')[0] || 'pendahuluan');
    return { view: 'docs', slug };
  }
  return { view: 'landing' };
}
