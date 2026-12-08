import { spawn } from 'node:child_process'

const isWin = process.platform === 'win32'
const api = spawn('node', ['--watch', 'server/local-server.mjs'], { stdio: 'inherit' })
const vite = spawn(isWin ? 'npx.cmd' : 'npx', ['vite', '--host', '127.0.0.1', '--port', '5173'], {
  stdio: 'inherit',
  shell: isWin,
})

function shutdown() {
  api.kill()
  vite.kill()
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
api.on('exit', (code) => {
  if (code) vite.kill()
})
vite.on('exit', (code) => {
  api.kill()
  process.exit(code ?? 0)
})
