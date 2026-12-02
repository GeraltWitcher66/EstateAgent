const gbp = new Intl.NumberFormat('fa-IR', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 })

export const formatPrice = (n: number) => gbp.format(n)

/** ۶۴۰ هزار / ۱٫۱۵ میلیون پوند، برای سنجاق‌های نقشه و برچسب فیلترها. */
export function formatPriceShort(n: number) {
  if (n >= 1_000_000) {
    const m = n / 1_000_000
    const value = Number.isInteger(m) ? m.toLocaleString('fa-IR') : m.toLocaleString('fa-IR', { maximumFractionDigits: 2 })
    return `${value} میلیون پوند`
  }
  return `${new Intl.NumberFormat('fa-IR').format(Math.round(n / 1000))} هزار پوند`
}

export const formatNumber = (n: number) => new Intl.NumberFormat('fa-IR').format(n)

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  return new Intl.DateTimeFormat('fa-IR', opts).format(new Date(iso + 'T12:00:00'))
}
