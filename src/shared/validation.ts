// اعتبارسنجی مشترک فرم‌ها (بازخورد فوری) و Worker (مرجع نهایی).
// هر تابع نگاشتی از فیلد به پیام برمی‌گرداند؛ خالی یعنی معتبر.

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s-]{7,20}$/
const POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

function person(input: Record<string, unknown>, errors: FieldErrors) {
  const name = str(input.name)
  const email = str(input.email)
  const phone = str(input.phone)
  if (name.length < 2) errors.name = 'نام و نام خانوادگی را وارد کنید.'
  else if (name.length > 120) errors.name = 'نام را کمتر از ۱۲۰ نویسه بنویسید.'
  if (!EMAIL.test(email)) errors.email = 'یک نشانی ایمیل معتبر وارد کنید.'
  if (phone && !PHONE.test(phone)) errors.phone = 'یک شماره تلفن معتبر وارد کنید.'
}

export type ViewingInput = { listing: string; name: string; email: string; phone: string; date: string; time: string; message?: string }
export const VIEWING_TIMES = ['صبح', 'ظهر', 'بعدازظهر', 'عصر'] as const

export function validateViewing(input: Record<string, unknown>, today = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  person(input, errors)
  if (!str(input.listing)) errors.listing = 'خانه‌ای را برای بازدید انتخاب کنید.'
  if (!str(input.phone)) errors.phone = 'شماره تلفنی بدهید تا ساعت بازدید را هماهنگ کنم.'
  const date = str(input.date)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = 'تاریخی انتخاب کنید.'
  else {
    const d = new Date(date + 'T12:00:00')
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    if (Number.isNaN(d.getTime()) || d < start) errors.date = 'تاریخی از امروز به بعد انتخاب کنید.'
    else if (d.getDay() === 0) errors.date = 'بازدیدهای یکشنبه با هماهنگی قبلی است؛ با دفتر تماس بگیرید.'
  }
  if (!VIEWING_TIMES.includes(str(input.time) as (typeof VIEWING_TIMES)[number])) errors.time = 'ساعتی از روز را انتخاب کنید.'
  if (str(input.message).length > 1000) errors.message = 'پیام را کمتر از ۱۰۰۰ نویسه بنویسید.'
  return errors
}

export function validateContact(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  person(input, errors)
  const message = str(input.message)
  if (message.length < 10) errors.message = 'کمی بیشتر توضیح بدهید (حداقل ۱۰ نویسه).'
  else if (message.length > 2000) errors.message = 'پیام را کمتر از ۲۰۰۰ نویسه بنویسید.'
  return errors
}

export function validateValuationStep(step: number, input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (step === 0) {
    if (str(input.address).length < 4) errors.address = 'خط اول نشانی را وارد کنید.'
    if (!POSTCODE.test(str(input.postcode))) errors.postcode = 'یک کد پستی معتبر وارد کنید، مثلاً KP1 2HD.'
  }
  if (step === 1) {
    if (!str(input.propertyType)) errors.propertyType = 'نوع ملک را انتخاب کنید.'
    const beds = Number(input.beds)
    if (!Number.isInteger(beds) || beds < 0 || beds > 12) errors.beds = 'تعداد اتاق خواب را انتخاب کنید.'
    if (!str(input.reason)) errors.reason = 'هدف از ارزش‌گذاری را انتخاب کنید.'
    if (!str(input.timeline)) errors.timeline = 'زمان‌بندی را انتخاب کنید.'
  }
  if (step === 2) person(input, errors)
  return errors
}

export function validateValuation(input: Record<string, unknown>): FieldErrors {
  return { ...validateValuationStep(0, input), ...validateValuationStep(1, input), ...validateValuationStep(2, input) }
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'یک نشانی ایمیل معتبر وارد کنید.' }
}
