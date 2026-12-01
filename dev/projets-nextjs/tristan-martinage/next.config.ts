import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

// Version statique (hébergement mutualisé, sans serveur Node) : pnpm build:static
const isStatic = process.env.NEXT_PUBLIC_STATIC_SITE === '1'

const nextConfig: NextConfig = {
  images: {
    unoptimized: isStatic,
    localPatterns: [
      { pathname: '/api/media/file/**' },
      { pathname: '/projects/**' },
      { pathname: '/profil/**' },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
