import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  plugins: [react(), {
    name: 'moncv-api',
    async configureServer(server) {
      const { createApi } = await import('./server/api.js')
      const api = createApi({ ...loadEnv(mode, process.cwd(), 'SASPAY_'), ...process.env })
      server.middlewares.use((req, res, next) => {
        if (req.url.startsWith('/api/')) void api.handle(req, res)
        else next()
      })
      server.httpServer?.once('close', () => void api.close())
    },
  }],
  server: { port: 5173 },
}))
