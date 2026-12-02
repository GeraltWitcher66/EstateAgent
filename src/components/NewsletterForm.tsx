import { ArrowLeft } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { cx } from '../lib/cx'

/** ثبت ایمیل برای خانه‌های تازه، در فوتر. */
export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (res.ok) {
      setState('done')
      setEmail('')
    } else {
      setState('error')
      setError(res.fieldErrors?.email ?? res.error)
    }
  }

  return (
    <form onSubmit={submit} noValidate className={className}>
      <label htmlFor="newsletter-email" className="eyebrow text-[11px] text-paper/60">
        خانه‌های تازه، پیش از همه
      </label>
      <div className={cx('mt-3 flex items-center border-b transition-colors', state === 'error' ? 'border-[#f0a594]' : 'border-white/40 focus-within:border-white')}>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="نشانی ایمیل شما"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state !== 'loading') setState('idle')
          }}
          aria-invalid={state === 'error' || undefined}
          aria-describedby="newsletter-status"
          className="h-12 min-w-0 flex-1 bg-transparent text-[15px] text-paper placeholder:text-paper/50 focus:outline-none"
        />
        <button type="submit" disabled={state === 'loading'} aria-label="عضویت" className="inline-flex size-11 items-center justify-center text-paper transition-transform hover:-translate-x-1 disabled:opacity-50">
          <ArrowLeft className="size-5" strokeWidth={1.5} />
        </button>
      </div>
      <p id="newsletter-status" role="status" className={cx('mt-2 min-h-5 text-[13px]', state === 'error' ? 'text-[#f4b3a4]' : 'text-paper/70')}>
        {state === 'done' ? 'نمونه نمایشی کامل شد. عضویتی ذخیره نشد.' : state === 'error' ? error : 'فرم نمایشی است. نشانی‌ها ذخیره نمی‌شوند و ایمیلی ارسال نمی‌شود.'}
      </p>
    </form>
  )
}
