import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { ButtonLink, IconButton } from '../components/Button'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Stat } from '../components/Stat'
import { Testimonial } from '../components/Testimonial'
import { BIO, PRINCIPLES, STATS, TESTIMONIALS } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

function Testimonials() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const go = (d: number) => {
    setDir(d)
    setI((x) => (x + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  }
  return (
    <>
      {/* دسکتاپ: شبکه */}
      <div className="hidden gap-10 md:grid md:grid-cols-2">
        {TESTIMONIALS.map((t, n) => (
          <Reveal key={t.name} delay={n * 0.08}>
            <Testimonial testimonial={t} />
          </Reveal>
        ))}
      </div>
      {/* موبایل: اسلایدر */}
      <div className="md:hidden" role="group" aria-roledescription="carousel" aria-label="نظر مشتریان">
        <div className="relative min-h-[22rem] overflow-hidden">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
              aria-label={`${i + 1} از ${TESTIMONIALS.length}`}
              role="group"
              aria-roledescription="slide"
            >
              <Testimonial testimonial={TESTIMONIALS[i]} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-1">
            {TESTIMONIALS.map((t, n) => (
              <button
                key={t.name}
                type="button"
                onClick={() => {
                  setDir(n > i ? 1 : -1)
                  setI(n)
                }}
                aria-label={`نمایش نظر ${n + 1}`}
                aria-current={n === i || undefined}
                className="inline-flex size-10 items-center justify-center"
              >
                <span className={cx('block h-1.5 rounded-full transition-all', n === i ? 'w-6 bg-ink' : 'w-1.5 bg-line-strong')} />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <IconButton aria-label="نظر قبلی" onClick={() => go(-1)}>
              <ChevronRight className="size-4" />
            </IconButton>
            <IconButton aria-label="نظر بعدی" onClick={() => go(1)}>
              <ChevronLeft className="size-4" />
            </IconButton>
          </div>
        </div>
      </div>
    </>
  )
}

export function About() {
  useDocumentTitle('درباره من')
  return (
    <>
      <section className="container-page grid gap-12 pt-28 pb-20 md:grid-cols-12 md:gap-16 md:pt-40 md:pb-28">
        <motion.div
          className="overflow-hidden rounded-[var(--radius-sm)] md:col-span-5"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}>
            <Photo photo="portrait" ratio="4/5" loading="eager" />
          </motion.div>
        </motion.div>
        <motion.div
          className="flex flex-col justify-end md:col-span-7"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow mb-4 text-brass">درباره مارا</p>
          <h1 className="font-display text-[2.2rem] leading-[1.5] text-balance sm:text-4xl md:text-[3rem]">{BIO.heading}</h1>
          <div className="mt-8 max-w-xl space-y-5 text-[17px] leading-[2] text-pretty text-ink-2">
            {BIO.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <p className="mt-8 font-display text-3xl">— {BIO.signature}</p>
        </motion.div>
      </section>

      <section aria-label="در یک نگاه" className="border-y border-line bg-surface">
        <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4 md:py-20">
          {STATS.map((s) => (
            <Stat key={s.label} value={s.value} label={s.label} />
          ))}
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <SectionHeading eyebrow="روش کار من" title="خانه‌های کمتر، درست فروخته‌شده." />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {PRINCIPLES.map((p, n) => (
            <Reveal key={p.title} delay={n * 0.08} className="border-t border-ink/80 pt-6">
              <p className="font-display text-lg text-brass">۰{n + 1}</p>
              <h3 className="mt-2 font-display text-[1.5rem] leading-snug">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand/60 py-20 md:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="حرف دل" title="از کسانی که برایشان فروخته‌ام و خانه پیدا کرده‌ام." className="mb-12" />
          <Testimonials />
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="flex flex-col items-start gap-8 border-t border-ink/80 pt-10 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl font-display text-[2rem] text-balance leading-[1.6] md:text-[2.6rem]">به فکر فروش هستید؟ با یک عدد صادقانه شروع کنید.</h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/valuation" size="lg">
              درخواست ارزش‌گذاری
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline" size="lg">
              تماس با من
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
