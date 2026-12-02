import { motion } from 'motion/react'

import { ArrowLink } from '../components/ArrowLink'
import { ButtonLink } from '../components/Button'
import { Photo } from '../components/Photo'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('صفحه پیدا نشد')
  return (
    <section className="container-page grid min-h-[80svh] items-center gap-12 pt-32 pb-24 md:grid-cols-2 md:pt-40">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
        <p className="eyebrow text-brass">خطای ۴۰۴</p>
        <h1 className="mt-5 font-display text-[2.4rem] text-balance leading-[1.4] sm:text-6xl">این در باز نمی‌شود.</h1>
        <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">صفحه‌ای که می‌خواستید جابه‌جا شده، فروخته شده یا هرگز وجود نداشته. یکی از این‌ها را امتحان کنید.</p>
        <div className="mt-9 flex flex-wrap items-center gap-6">
          <ButtonLink to="/homes" size="lg">
            دیدن خانه‌ها
          </ButtonLink>
          <ArrowLink to="/">بازگشت به صفحه اصلی</ArrowLink>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
        <Photo photo="nook" ratio="4/5" className="rounded-[var(--radius-sm)]" alt="گوشه مطالعه خالی با نیمکت بلوط و یک چراغ" />
      </motion.div>
    </section>
  )
}
