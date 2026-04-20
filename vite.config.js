import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'

// ESM-safe __dirname (package.json has "type":"module")
const __filename = fileURLToPath(import.meta.url)
const __dirname  = dirname(__filename)

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@':           resolve(__dirname, './src'),
        '@components': resolve(__dirname, './src/components'),
        '@pages':      resolve(__dirname, './src/pages'),
        '@services':   resolve(__dirname, './src/services'),
        '@hooks':      resolve(__dirname, './src/hooks'),
        '@context':    resolve(__dirname, './src/context'),
        '@utils':      resolve(__dirname, './src/utils'),
        '@styles':     resolve(__dirname, './src/styles'),
      },
    },
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: env.VITE_API_BASE_URL || 'http://localhost:8000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  }
})
