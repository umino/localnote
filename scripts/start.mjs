// Vite 開発サーバーを起動し、Edge(または Chrome)のアプリモードで単体ウィンドウとして開く。
// ブラウザは環境変数 APP_BROWSER で変更可能 (例: APP_BROWSER=chrome)。
import { createServer } from 'vite'
import { spawn } from 'node:child_process'

const browser = process.env.APP_BROWSER ?? 'msedge'

const server = await createServer({ server: { open: false } })
await server.listen()
server.printUrls()

const url = server.resolvedUrls?.local[0] ?? `http://localhost:${server.config.server.port}/`
const args = [`--app=${url}`, '--window-size=1280,860']

const child =
  process.platform === 'win32'
    ? spawn('cmd', ['/c', 'start', '""', browser, ...args], { stdio: 'ignore', detached: true })
    : spawn(browser, args, { stdio: 'ignore', detached: true })
child.unref()
