import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { validateContact, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input, Select, Textarea } from './Field'

const TYPES = ['خرید', 'فروش', 'ارزش‌گذاری', 'موضوع دیگر']
const MAX = 2000
const empty = { name: '', email: '', phone: '', type: 'خرید', message: '' }

export function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [state, setState] = useState<'idle' | 'loading' | 'error' | 'done'>('idle')
  const [message, setMessage] = useState('')
  const [reference, setReference] = useState('')

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length) {
      setState('error')
      setMessage('لطفاً فیلدهای مشخص‌شده را بررسی کنید.')
      const first = e.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]')
      first?.focus()
      return
    }
    setState('loading')
    const res = await postJson<{ reference: string }>('/api/contact', values)
    if (res.ok) {
      setReference(res.data.reference)
      setState('done')
      setValues(empty)
    } else {
      setErrors(res.fieldErrors ?? {})
      setMessage(res.error)
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="flex flex-col items-start gap-5">
        <FormMessage tone="success">نمونه نمایشی کامل شد. شماره پیگیری {reference}.</FormMessage>
        <p className="text-[15px] text-muted">پیام شما اعتبارسنجی شد، اما ذخیره یا ارسال نشد.</p>
        <Button variant="outline" onClick={() => setState('idle')}>
          ارسال پیام دیگر
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="نام و نام خانوادگی" error={errors.name}>
        {(p) => <Input {...p} autoComplete="name" value={values.name} onChange={set('name')} />}
      </Field>
      <Field label="ایمیل" error={errors.email}>
        {(p) => <Input {...p} type="email" autoComplete="email" value={values.email} onChange={set('email')} />}
      </Field>
      <Field label="تلفن" optional error={errors.phone}>
        {(p) => <Input {...p} type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} />}
      </Field>
      <Field label="موضوع پیام">
        {(p) => (
          <Select {...p} value={values.type} onChange={set('type')}>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        )}
      </Field>
      <Field label="پیام" error={errors.message} hint={`${values.message.length} / ${MAX}`} className="sm:col-span-2">
        {(p) => <Textarea {...p} rows={6} maxLength={MAX} value={values.message} onChange={set('message')} placeholder="خانه‌ای که به آن علاقه دارید، یا ملکی که می‌خواهید بفروشید…" />}
      </Field>
      {state === 'error' && message && (
        <div className="sm:col-span-2">
          <FormMessage tone="error">{message}</FormMessage>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" size="lg" loading={state === 'loading'}>
          ارسال پیام
        </Button>
        <p className="text-[13px] text-muted">فرم نمایشی است. پیام‌ها ذخیره یا ارسال نمی‌شوند.</p>
      </div>
    </form>
  )
}
