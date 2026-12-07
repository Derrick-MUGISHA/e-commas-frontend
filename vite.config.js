import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'
import process from 'node:process'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    // devtools: {
    //   // Remove this `apply` property to enable devtools for build as well
    //   apply: 'serve',
    // },
    plugins: [
      react(),
      tailwindcss(),
      babel({ presets: [reactCompilerPreset()] })
    ],
    server: {
      // Same idea as the rewrite in vercel.json: the browser only ever talks to this
      // origin, so the API's httpOnly cookies are first-party and get sent back.
      proxy: {
        '/api': {
          target: env.API_PROXY_TARGET || 'https://e-commas-apis-production.up.railway.app',
          changeOrigin: true,
          cookieDomainRewrite: '',
        },
      },
    },
  }
})
