// فایل‌هایی را که بارگذار Sites قبول نمی‌کند (فایل‌های مخفی و source map)
// از خروجی بیلد حذف می‌کند تا `deploy.json` مستقیم به dist/ اشاره کند.
import { readdirSync, rmSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

clean(fileURLToPath(new URL('../dist', import.meta.url)))
