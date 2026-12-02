import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

import { LISTINGS } from '../data'
import {
  validateContact,
  validateSubscribe,
  validateValuation,
  validateViewing,
  type FieldErrors,
} from '../shared/validation'

// Worker جلوی سایت استاتیک. مسیرهای فرم ورودی را بررسی می‌کنند و یک شماره
// پیگیری برمی‌گردانند؛ برای نگه‌داشتن درخواست‌ها آن‌ها را به ایمیل، CRM یا جدول
// D1 وصل کنید. بقیه مسیرها به فایل‌های ساخته‌شده می‌رسند (حالت SPA).
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

app.use('/api/*', bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'درخواست بیش از حد بزرگ است.' }, 413) }))

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) =>
  Response.json({ error: 'لطفاً فیلدهای مشخص‌شده را بررسی کنید.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'یک شیء JSON بفرستید.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/listings', (c) => c.json({ listings: LISTINGS.map(({ description: _d, ...rest }) => rest) }))

app.post('/api/viewings', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateViewing(body)
  if (!errors.listing && !LISTINGS.some((l) => l.slug === body.listing)) errors.listing = 'این خانه دیگر در فهرست نیست.'
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, demo: true, reference: reference('VW') }, 201)
})

app.post('/api/contact', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateContact(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, demo: true, reference: reference('EN') }, 201)
})

app.post('/api/valuations', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateValuation(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, demo: true, reference: reference('VL') }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, demo: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'پیدا نشد' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
