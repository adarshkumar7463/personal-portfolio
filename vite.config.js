import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { spawnSync } from 'node:child_process'
import { watch } from 'node:fs'
import path from 'node:path'

function portfolioAssetsPlugin() {
  let watcher
  let syncTimer

  const syncPreviews = (server) => {
    const python = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3')
    const script = path.resolve(process.cwd(), 'scripts/sync-document-previews.py')
    const result = spawnSync(python, [script], { cwd: process.cwd(), stdio: 'inherit' })
    if (result.error || result.status !== 0) {
      server.config.logger.warn(`Document preview sync did not complete: ${result.error?.message || `exit ${result.status}`}`)
      return
    }
    server.ws.send({ type: 'full-reload' })
  }

  return {
    name: 'portfolio-document-preview-sync',
    configureServer(server) {
      const publicDirectory = path.resolve(process.cwd(), 'public')
      const watchedFiles = new Set(['resume-adarsh.pdf', 'coverletter-adarsh.docx'])
      syncPreviews(server)
      watcher = watch(publicDirectory, (_event, filename) => {
        if (!filename || !watchedFiles.has(filename.toString())) return
        clearTimeout(syncTimer)
        syncTimer = setTimeout(() => syncPreviews(server), 350)
      })
      server.httpServer?.once('close', () => {
        clearTimeout(syncTimer)
        watcher?.close()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), portfolioAssetsPlugin()],
  server: {
    port: 3000,
    open: true
  }
})
