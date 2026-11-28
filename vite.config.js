import { defineConfig } from 'vite'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import inquiries from './api/inquiries.js'

function inquiryApiPlugin() {
  return {
    name: 'local-inquiry-api',
    configureServer(server) {
      server.middlewares.use('/api/inquiries', (req, res, next) => {
        Promise.resolve(inquiries(req, res)).catch((error) => {
          console.error('Inquiry endpoint failed:', error)
          if (!res.headersSent) res.status(500).json({ error: 'We could not send your inquiry. Please try again.' })
          else next(error)
        })
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['RESEND_API_KEY', 'ORDER_TO_EMAIL', 'ORDER_FROM_EMAIL']) {
    if (!process.env[key] && env[key]) process.env[key] = env[key]
  }
  return {
    plugins: [react(), inquiryApiPlugin()],
  }
})
