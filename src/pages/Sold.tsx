import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { House } from 'lucide-react'

import { ArrowLink } from '../components/ArrowLink'
import { Chip } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'
import { pctOfAsking, SoldCard } from '../components/SoldCard'
import { AREAS, SOLD, type Area } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

function median(xs: number[]) {
  const s = [...xs].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

export function Sold() {
  useDocumentTitle('تازه فروخته‌شده‌ها')
  const [area, setArea] = useState<Area | 'همه'>('همه')
  const sales = useMemo(
    () => [...SOLD].sort((a, b) => b.date.localeCompare(a.date)).filter((s) => area === 'همه' || s.area === area),
    [area],
  )
  const avg = SOLD.reduce((n, s) => n + pctOfAsking(s), 0) / SOLD.length
  const summary = [
    { value: `${avg.toFixed(1)}%`, label: 'میانگین نسبت به قیمت درخواستی' },
    { value: `${Math.round(median(SOLD.map((s) => s.days)))} روز`, label: 'میانه زمان تا توافق' },
    { value: `${SOLD.length}`, label: 'فروش تکمیل‌شده از تیر' },
  ]

  return (
    <>
      <PageHeader eyebrow="فروش‌های گذشته" title="تازه فروخته‌شده‌ها" lead="سابقه خانه‌هایی که امسال فروخته‌ام: با چه قیمتی عرضه شدند، چه قیمتی گرفتند و چقدر طول کشید.">
        <dl className="mt-10 grid max-w-3xl grid-cols-3 gap-6 border-t border-line pt-6">
          {summary.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1">
              <dt className="text-[13px] text-muted">{s.label}</dt>
              <dd className="font-display text-3xl tabular-nums md:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>
      <section className="container-page pb-24" aria-label="خانه‌های فروخته‌شده">
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="فیلتر بر اساس محله">
          {(['همه', ...AREAS] as const).map((a) => (
            <Chip key={a} selected={area === a} onClick={() => setArea(a)}>
              {a}
            </Chip>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {sales.length} فروش نمایش داده شد
        </p>
        {sales.length ? (
          <motion.div layout className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {sales.map((s) => (
                <motion.div key={s.address} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                  <SoldCard sale={s} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <EmptyState icon={House} title="هنوز چیزی اینجا فروخته نشده" body={`امسال در ${area} فروش تکمیل‌شده‌ای نداشته‌ام. خانه‌های آن محله اکنون در بازار هستند.`} action={<ArrowLink to="/homes">دیدن خانه‌های برای فروش</ArrowLink>} />
        )}
        <div className="mt-20 flex flex-col items-start gap-6 border-t border-ink/80 pt-10 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-display text-3xl text-balance leading-[1.6] md:text-4xl">می‌خواهید بدانید خانه شما چه قیمتی می‌گیرد؟</h2>
          <ArrowLink to="/valuation">درخواست ارزش‌گذاری</ArrowLink>
        </div>
      </section>
    </>
  )
}
