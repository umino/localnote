// アプリをビルドして配信し、Edge(または Chrome)のアプリモードで単体ウィンドウとして開く。
// - 開発サーバー(HMR)ではないので、ソース変更や git 操作で勝手にリロードされない。
// - `--dev` を付けると従来どおり Vite 開発サーバーで起動する (npm run start:dev)。
// - ブラウザは環境変数 APP_BROWSER で変更可能 (例: APP_BROWSER=chrome)。
// - IndexedDB はオリジン単位なので、開発サーバーと同じ 5173 番ポートに固定してデータを共有する。
import { build, createServer, preview } from 'vite'
import { spawn } from 'node:child_process'

const PORT = 5173
const isDev = process.argv.includes('--dev')
const browser = process.env.APP_BROWSER ?? 'msedge'

let server
if (isDev) {
  server = await createServer({ server: { port: PORT, strictPort: true, open: false } })
  await server.listen()
} else {
  await build({ logLevel: 'warn' })
  server = await preview({ preview: { port: PORT, strictPort: true, open: false } })
}
server.printUrls()

const url = server.resolvedUrls?.local[0] ?? `http://localhost:${PORT}/`
const args = [`--app=${url}`, '--window-size=1280,860']

const child =
  process.platform === 'win32'
    ? spawn('cmd', ['/c', 'start', '""', browser, ...args], { stdio: 'ignore', detached: true })
    : spawn(browser, args, { stdio: 'ignore', detached: true })
child.unref()
