import type { NextConfig } from 'next';
import { resolveDeployConfig } from './lib/deploy-config';

const deployConfig = resolveDeployConfig(process.env);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: deployConfig.isStaticExport ? 'export' : 'standalone',
  basePath: deployConfig.basePath || undefined,
  trailingSlash: deployConfig.trailingSlash,
  env: {
    NEXT_PUBLIC_DEPLOY_MODE: deployConfig.target,
  },
  transpilePackages: ['motion'],
  webpack: (config, { dev }) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
