import type { NextConfig } from 'next';
import { BASE_PATH } from './app/site';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: BASE_PATH,
  trailingSlash: true,
  images: { unoptimized: true },
  // scripts/verify.sh and CI run tsc on their own, beside the build
  typescript: { ignoreBuildErrors: true },
  experimental: { globalNotFound: true },
};

export default nextConfig;
