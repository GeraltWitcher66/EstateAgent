import { ArrowLeft, Heart, Image as ImageIcon, Mail, Search } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useId, useState, type ReactNode } from 'react'

import { AreaMap } from '../components/AreaMap'
import { ArrowLink } from '../components/ArrowLink'
import { Badge, type BadgeTone } from '../components/Badge'
import { Button, ButtonLink, IconButton, TextButton, buttonClass, type ButtonSize, type ButtonVariant } from '../components/Button'
import { Chip } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { Facts } from '../components/Facts'
import { Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { FloorPlan } from '../components/FloorPlan'
import { Lightbox } from '../components/Lightbox'
import { CompareToggle, ListingCard, SaveButton } from '../components/ListingCard'
import { Modal } from '../components/Modal'
import { MortgageCalculator } from '../components/MortgageCalculator'
import { NewsletterForm } from '../components/NewsletterForm'
import { PageHeader } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { PostCard } from '../components/PostCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Segmented } from '../components/Segmented'
import { SoldCard } from '../components/SoldCard'
import { Stat } from '../components/Stat'
import { Stepper } from '../components/Stepper'
import { Testimonial } from '../components/Testimonial'
import { useToast } from '../components/Toast'
import { LISTINGS, POSTS, SOLD, TESTIMONIALS, type PhotoKey } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// ---------------------------------------------------------------------------
// جدول توکن‌ها (هم‌ارز @theme در src/styles.css)

const COLORS: { name: string; token: string; hex: string; use: string }[] = [
  { name: 'Paper', token: '--color-paper', hex: '#f5f1eb', use: 'پس‌زمینه صفحه' },
  { name: 'Surface', token: '--color-surface', hex: '#fbf9f5', use: 'کارت‌ها، ورودی‌ها، نوارهای برجسته' },
  { name: 'Sand', token: '--color-sand', hex: '#ebe4d9', use: 'قاب عکس، نشان‌های خنثی، پس‌زمینه هاور' },
  { name: 'Line', token: '--color-line', hex: '#e0d8cc', use: 'خطوط نازک و حاشیه‌ها' },
  { name: 'Line strong', token: '--color-line-strong', hex: '#c9bfb0', use: 'حاشیه ورودی‌ها و چیپ‌ها' },
  { name: 'Ink', token: '--color-ink', hex: '#1b1916', use: 'متن، دکمه‌های توپر، نوارهای تیره' },
  { name: 'Ink 2', token: '--color-ink-2', hex: '#2e2a25', use: 'هاور دکمه توپر' },
  { name: 'Muted', token: '--color-muted', hex: '#665f56', use: 'متن ثانویه (AA روی paper)' },
  { name: 'Faint', token: '--color-faint', hex: '#8f877c', use: 'فقط placeholder و تزئین' },
  { name: 'Brass', token: '--color-brass', hex: '#765a36', use: 'برچسب‌ها، حلقه فوکوس، تأکیدها' },
  { name: 'Brass soft', token: '--color-brass-soft', hex: '#efe6d8', use: 'نشان برنجی، انتخاب متن' },
  { name: 'Success', token: '--color-success', hex: '#3c6a4c', use: 'تأییدها، بالاتر از قیمت درخواستی' },
  { name: 'Danger', token: '--color-danger', hex: '#a33f2e', use: 'خطاها، قلب ذخیره‌شده' },
  { name: 'Scrim', token: '--color-scrim', hex: '#14110d', use: 'پوشش پشت دیالوگ‌ها و هیرو' },
]

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

const DISPLAY_SIZES = [
  { label: 'نام در هیرو', size: 'clamp(3rem, 1.6rem + 5vw, 5.4rem)', cls: 'text-[clamp(2.2rem,1.6rem+3.6vw,4.6rem)] font-semibold', sample: 'مارا' },
  { label: 'عنوان صفحه', size: '3.6rem', cls: 'text-[2.2rem] sm:text-5xl md:text-[3.6rem]', sample: 'خانه‌های برای فروش' },
  { label: 'عنوان بخش', size: '3rem', cls: 'text-[2.1rem] sm:text-[2.6rem] md:text-[3rem]', sample: 'تازه‌ترین خانه‌ها' },
  { label: 'جمله شاخص', size: '2rem', cls: 'text-[1.6rem] sm:text-[2rem]', sample: 'یک مشاور، از آغاز تا پایان.' },
  { label: 'عنوان کارت', size: '1.65rem', cls: 'text-[1.65rem]', sample: 'خیابان کی، پلاک ۱۴' },
]
const SANS_SIZES = [
  { size: '18px', cls: 'text-[18px]', use: 'پیوندهای منو' },
  { size: '17px', cls: 'text-[17px]', use: 'متن معرفی، قیمت‌ها' },
  { size: '16px', cls: 'text-base', use: 'متن اصلی' },
  { size: '15px', cls: 'text-[15px]', use: 'ورودی فرم‌ها، فوتر' },
  { size: '13px', cls: 'text-[13px]', use: 'برچسب‌ها، مشخصات، چیپ‌ها' },
  { size: '11–12px برچسب', cls: 'eyebrow', use: 'برچسب‌های کوچک و نشان‌ها' },
]
const WEIGHTS = [300, 400, 500, 600]
const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
const RADII = [
  { name: 'xs', value: '2px', cls: 'rounded-[var(--radius-xs)]', use: 'دکمه‌ها، ورودی‌ها، نشان‌ها' },
  { name: 'sm', value: '4px', cls: 'rounded-[var(--radius-sm)]', use: 'عکس‌ها، کارت‌ها' },
  { name: 'md', value: '8px', cls: 'rounded-[var(--radius-md)]', use: 'دیالوگ‌ها، نوارها، پنل‌ها' },
  { name: 'lg', value: '14px', cls: 'rounded-[var(--radius-lg)]', use: 'بالای شیت موبایل' },
  { name: 'full', value: '9999px', cls: 'rounded-full', use: 'چیپ‌ها، دکمه‌های آیکونی، بخش‌بندی' },
]
const SHADOWS = [
  { name: 'card', token: '--shadow-card', use: 'کارت‌های کنار، فرم‌های چسبان' },
  { name: 'float', token: '--shadow-float', use: 'دیالوگ‌ها، توست‌ها، نوار مقایسه' },
  { name: 'focus', token: '--shadow-focus', use: 'ورودی‌های فوکوس‌شده' },
]
const DURATIONS = [
  { name: 'fast', token: '--duration-fast', ms: 160, use: 'تغییر رنگ در هاور و فشار' },
  { name: 'base', token: '--duration-base', ms: 280, use: 'زیرخط‌ها، فلش‌ها، حرکت‌های کوچک' },
  { name: 'slow', token: '--duration-slow', ms: 600, use: 'ظاهر شدن با اسکرول' },
  { name: 'hero', token: '--duration-hero', ms: 1200, use: 'ظاهر شدن نام در هیرو' },
  { name: 'ken-burns', token: '--duration-ken-burns', ms: 9000, use: 'زوم آرام اسلایدهای هیرو' },
]
const EASINGS = [
  { name: 'ease-out-soft', token: '--ease-out-soft', value: 'cubic-bezier(0.22, 1, 0.36, 1)', curve: [0.22, 1, 0.36, 1] as const, use: 'هر چیزی که وارد می‌شود' },
  { name: 'ease-in-out-soft', token: '--ease-in-out-soft', value: 'cubic-bezier(0.65, 0, 0.35, 1)', curve: [0.65, 0, 0.35, 1] as const, use: 'چیزهایی که جابه‌جا می‌شوند' },
]

const SECTIONS = [
  ['colour', 'رنگ'],
  ['type', 'تایپوگرافی'],
  ['space', 'فاصله و شعاع'],
  ['elevation', 'سایه'],
  ['motion', 'حرکت'],
  ['buttons', 'دکمه‌ها'],
  ['forms', 'فیلدهای فرم'],
  ['selection', 'چیپ و بخش‌بندی'],
  ['badges', 'نشان‌ها'],
  ['overlays', 'مودال، لایت‌باکس، توست'],
  ['media', 'عکس و مشخصات'],
  ['listings', 'کارت آگهی'],
  ['headings', 'عنوان‌ها و پیوندها'],
  ['content', 'کارت‌های محتوا'],
  ['feedback', 'خالی و بارگذاری'],
  ['flows', 'مرحله‌شمار'],
  ['tools', 'نقشه طبقه و ماشین‌حساب'],
  ['map', 'نقشه محله'],
  ['chrome', 'قاب سایت'],
] as const

// ---------------------------------------------------------------------------
// اجزای چیدمان

function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-line pt-12 pb-16 first:border-t-0 first:pt-0">
      <p className="eyebrow text-brass">{eyebrow}</p>
      <h2 id={`${id}-title`} className="mt-3 font-display text-[1.9rem] sm:text-[2.3rem]">
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-2xl text-[15px] leading-[1.9] text-muted">{intro}</p>}
      <div className="mt-10 space-y-12">{children}</div>
    </section>
  )
}

/** یک نمونه جزء: نام، توضیح کاربرد، رندر زنده. */
function Specimen({ name, note, children, dark = false, className }: { name: string; note?: ReactNode; children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className="min-w-0">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 dir="ltr" className="font-mono text-[13px] font-medium text-ink">{name}</h3>
        {note && <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-end">{note}</p>}
      </div>
      <div
        className={cx(
          'min-w-0 rounded-[var(--radius-sm)] border p-5 sm:p-7',
          dark ? 'on-dark border-ink bg-ink text-paper' : 'border-line bg-surface',
          className,
        )}
      >
        {children}
      </div>
    </div>
  )
}

function Label({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={cx('eyebrow mb-3 text-[10.5px]', dark ? 'text-paper/70' : 'text-muted')}>{children}</p>
}

function ReplayButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <Button variant="outline" size="sm" onClick={onClick} aria-label={label}>
      تکرار
    </Button>
  )
}

// ---------------------------------------------------------------------------
// بخش توکن‌ها

function ColourSection() {
  return (
    <Section id="colour" eyebrow="توکن‌ها" title="رنگ" intro="کاغذ گرم، مرکب و یک لهجه برنجی. سایت فقط روشن است و کلید تم تاریک ندارد. نوارهای تیره (فوتر، نظر مشتری، هیرو) از مرکب و متن سفید استفاده می‌کنند و کلاس on-dark دارند تا حلقه فوکوس سفید شود. نسبت‌ها کنتراست WCAG در برابر paper و ink هستند؛ ۴٫۵ به بالا برای متن اصلی AA است.">
      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-sm)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {COLORS.map((c) => {
          const onPaper = contrast(c.hex, '#f5f1eb')
          const onInk = contrast(c.hex, '#1b1916')
          return (
            <li key={c.token} className="flex gap-4 bg-surface p-4">
              <span className="size-14 shrink-0 rounded-[var(--radius-xs)] border border-black/5" style={{ background: c.hex }} aria-hidden />
              <div className="min-w-0 text-[13px]">
                <p dir="ltr" className="text-[15px] font-medium">{c.name}</p>
                <p dir="ltr" className="font-mono text-muted">
                  {c.hex} · {c.token}
                </p>
                <p className="mt-1 text-muted">{c.use}</p>
                <p dir="ltr" className="mt-1 font-mono text-[12px] text-muted">
                  paper {onPaper.toFixed(2)} {onPaper >= 4.5 ? 'AA' : onPaper >= 3 ? 'AA large' : '—'} · ink {onInk.toFixed(2)} {onInk >= 4.5 ? 'AA' : onInk >= 3 ? 'AA large' : '—'}
                </p>
              </div>
            </li>
          )
        })}
        <li aria-hidden className="hidden bg-surface lg:block" />
      </ul>
    </Section>
  )
}

function TypeSection() {
  return (
    <Section id="type" eyebrow="توکن‌ها" title="تایپوگرافی" intro="فونت وزیرمتن (--font-sans و --font-serif) همه عنوان‌ها، قیمت‌ها و نقل‌قول‌ها را با کلاس font-display می‌چیند و بقیه متن‌ها را هم. فونت از Google Fonts در index.html بارگذاری می‌شود و جایگزین‌های سیستمی دارد. برای متن فارسی، فاصله حروف و تبدیل به حروف بزرگ اعمال نمی‌شود.">
      <Specimen name="font-display · وزیرمتن" note="عنوان‌ها، قیمت‌ها، نقل‌قول‌ها.">
        <ul className="divide-y divide-line">
          {DISPLAY_SIZES.map((t) => (
            <li key={t.label} className="grid gap-2 py-4 first:pt-0 last:pb-0 md:grid-cols-[180px_1fr] md:items-baseline">
              <p className="text-[13px] text-muted">
                <span className="font-medium text-ink">{t.label}</span>
                <br />
                <span dir="ltr" className="font-mono">{t.size}</span>
              </p>
              <p className={cx('font-display break-words', t.cls)}>{t.sample}</p>
            </li>
          ))}
          <li className="grid gap-2 py-4 last:pb-0 md:grid-cols-[180px_1fr] md:items-baseline">
            <p className="text-[13px] font-medium">نقل‌قول</p>
            <p className="font-display text-[1.6rem] leading-[1.9]">«آرام، روراست و همیشه در دسترس.»</p>
          </li>
        </ul>
      </Specimen>
      <Specimen name="font-sans · وزیرمتن" note="متن، رابط، منو. برچسب = ۱۲px، وزن ۵۰۰.">
        <ul className="divide-y divide-line">
          {SANS_SIZES.map((t) => (
            <li key={t.size} className="grid gap-1 py-3 first:pt-0 last:pb-0 md:grid-cols-[180px_1fr] md:items-baseline">
              <p dir="ltr" className="font-mono text-[13px] text-muted">{t.size}</p>
              <p className={t.cls}>{t.use} — دو دقیقه تا بندر</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5">
          {WEIGHTS.map((w) => (
            <p key={w} className="text-[17px]" style={{ fontWeight: w }}>
              {w} آب
            </p>
          ))}
          {[400, 500, 600].map((w) => (
            <p key={`s${w}`} className="font-serif text-[22px]" style={{ fontWeight: w }}>
              عنوان {w}
            </p>
          ))}
        </div>
      </Specimen>
    </Section>
  )
}

function SpaceSection() {
  return (
    <Section id="space" eyebrow="توکن‌ها" title="فاصله و شعاع" intro="فاصله‌ها از شبکه ۴ پیکسلی Tailwind پیروی می‌کنند. بخش‌ها در دسکتاپ ۹۶ تا ۱۲۸ پیکسل فاصله دارند و کارت‌ها ۳۲ پیکسل. گوشه‌ها کوچک می‌مانند: این یک سایت تحریریه‌ای است، نه یک اپلیکیشن.">
      <Specimen name="spacing" note="مقادیر پیکسلی استفاده‌شده در چیدمان‌ها.">
        <ul className="space-y-2">
          {SPACING.map((s) => (
            <li key={s} className="flex items-center gap-4">
              <span dir="ltr" className="w-12 shrink-0 font-mono text-[13px] text-muted">{s}</span>
              <span className="h-3 max-w-full rounded-[var(--radius-xs)] bg-brass/70" style={{ width: s * 2 }} aria-hidden />
            </li>
          ))}
        </ul>
      </Specimen>
      <Specimen name="radius" note="--radius-xs / sm / md / lg، به‌علاوه full برای قرص‌ها.">
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-5">
          {RADII.map((r) => (
            <li key={r.name}>
              <span className={cx('block h-20 border border-line-strong bg-sand', r.cls)} aria-hidden />
              <p dir="ltr" className="mt-3 text-[13px] font-medium">
                {r.name} · <span className="font-mono">{r.value}</span>
              </p>
              <p className="text-[13px] text-muted">{r.use}</p>
            </li>
          ))}
        </ul>
      </Specimen>
    </Section>
  )
}

function ElevationSection() {
  return (
    <Section id="elevation" eyebrow="توکن‌ها" title="سایه" intro="بیشتر سطوح تخت‌اند و با خطوط نازک جدا می‌شوند. سایه فقط برای چیزهایی است که بالای صفحه شناورند.">
      <ul className="grid gap-6 sm:grid-cols-3">
        {SHADOWS.map((s) => (
          <li key={s.name} className="rounded-[var(--radius-md)] bg-surface p-6" style={{ boxShadow: `var(${s.token})` }}>
            <p dir="ltr" className="text-[15px] font-medium">{s.name}</p>
            <p dir="ltr" className="font-mono text-[13px] text-muted">{s.token}</p>
            <p className="mt-2 text-[13px] text-muted">{s.use}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function DurationDemo({ ms, curve }: { ms: number; curve: readonly [number, number, number, number] }) {
  const [run, setRun] = useState(0)
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-8 min-w-0 flex-1 overflow-hidden rounded-full bg-sand">
        <motion.span
          key={run}
          className="absolute top-1 left-1 size-6 rounded-full bg-ink"
          initial={{ left: '4px' }}
          animate={{ left: 'calc(100% - 28px)' }}
          transition={{ duration: Math.min(ms, 3000) / 1000, ease: curve }}
        />
      </div>
      <ReplayButton onClick={() => setRun((r) => r + 1)} label={`تکرار نمونه ${ms} میلی‌ثانیه`} />
    </div>
  )
}

function MotionSection() {
  const [kb, setKb] = useState(0)
  const [hero, setHero] = useState(0)
  return (
    <Section id="motion" eyebrow="توکن‌ها" title="حرکت" intro="حرکت آهسته و نرم است: عناصر آرام می‌نشینند، نه اینکه بپرند. همه انیمیشن‌ها prefers-reduced-motion را رعایت می‌کنند (MotionConfig با reducedMotion='user' به‌علاوه بازنویسی CSS) که محو شدن‌ها را نگه می‌دارد و جابه‌جایی‌ها را حذف می‌کند.">
      <Specimen name="durations" note="نمونه‌ها با ease-out-soft. کن برنز اینجا حداکثر ۳ ثانیه است.">
        <ul className="divide-y divide-line">
          {DURATIONS.map((d) => (
            <li key={d.name} className="grid gap-3 py-4 first:pt-0 last:pb-0 md:grid-cols-[220px_1fr] md:items-center">
              <p className="text-[13px]">
                <span dir="ltr" className="font-medium">{d.name}</span> · <span dir="ltr" className="font-mono text-muted">{d.ms}ms</span>
                <br />
                <span className="text-muted">{d.use}</span>
              </p>
              <DurationDemo ms={d.ms} curve={[0.22, 1, 0.36, 1]} />
            </li>
          ))}
        </ul>
      </Specimen>
      <Specimen name="easings">
        <ul className="divide-y divide-line">
          {EASINGS.map((e) => (
            <li key={e.name} className="grid gap-3 py-4 first:pt-0 last:pb-0 md:grid-cols-[220px_1fr] md:items-center">
              <p className="text-[13px]">
                <span dir="ltr" className="font-medium">{e.name}</span>
                <br />
                <span dir="ltr" className="font-mono text-muted">{e.value}</span>
                <br />
                <span className="text-muted">{e.use}</span>
              </p>
              <DurationDemo ms={1200} curve={e.curve} />
            </li>
          ))}
        </ul>
      </Specimen>
      <div className="grid gap-8 lg:grid-cols-2">
        <Specimen name="Ken Burns" note="اسلایدهای هیرو از ۱٫۰۴ به ۱٫۱۶ بزرگ می‌شوند و در ۲٫۲ ثانیه محو می‌شوند.">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-xs)] bg-sand">
            <motion.img
              key={kb}
              src="/images/halcyon.jpg"
              alt="نمونه کن برنز: ورودی سنگی"
              className="absolute inset-0 size-full object-cover"
              initial={{ scale: 1.04, x: '0%', y: '0%' }}
              animate={{ scale: 1.16, x: '-1.5%', y: '-1%' }}
              transition={{ duration: 9, ease: 'linear' }}
            />
          </div>
          <div className="mt-4">
            <ReplayButton onClick={() => setKb((k) => k + 1)} label="تکرار نمونه کن برنز" />
          </div>
        </Specimen>
        <Specimen name="Hero text reveal" note="هر خط از یک ماسک بالا می‌آید، با ۰٫۱۴ ثانیه فاصله، سپس عنوان نقش باز می‌شود." dark>
          <div className="flex aspect-[16/10] flex-col items-center justify-center text-center" key={hero}>
            {['مارا', 'لیندکویست'].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block font-serif text-[clamp(2rem,1.2rem+3vw,3.5rem)] leading-[1.25] font-semibold"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.2, delay: 0.25 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
            <motion.span
              className="mt-3 text-[13px] tracking-[0.12em]"
              initial={{ opacity: 0, letterSpacing: '0.3em' }}
              animate={{ opacity: 1, letterSpacing: '0.12em' }}
              transition={{ duration: 1.6, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              مشاور املاک
            </motion.span>
          </div>
          <div className="mt-4">
            <Button variant="outline-light" size="sm" onClick={() => setHero((h) => h + 1)} aria-label="تکرار ظاهر شدن نام در هیرو">
              تکرار
            </Button>
          </div>
        </Specimen>
      </div>
    </Section>
  )
}

// ---------------------------------------------------------------------------
// بخش اجزا

const VARIANTS: ButtonVariant[] = ['solid', 'outline', 'ghost', 'light', 'outline-light']
const SIZES: ButtonSize[] = ['sm', 'md', 'lg']
const FORCED: Record<ButtonVariant, { hover: string; active: string }> = {
  solid: { hover: 'bg-ink-2', active: 'translate-y-px bg-black' },
  outline: { hover: 'bg-ink !text-paper', active: 'translate-y-px bg-black !text-paper' },
  ghost: { hover: 'bg-sand', active: 'translate-y-px bg-line' },
  light: { hover: 'bg-white', active: 'translate-y-px bg-white' },
  'outline-light': { hover: 'bg-white !text-ink', active: 'translate-y-px bg-white/90 !text-ink' },
}

function ButtonsSection() {
  const toast = useToast()
  const [loading, setLoading] = useState<string | null>(null)
  useEffect(() => {
    if (!loading) return
    const t = window.setTimeout(() => setLoading(null), 1600)
    return () => window.clearTimeout(t)
  }, [loading])
  const demo = (what: string) => () => toast(`${what} فشرده شد`)

  return (
    <Section id="buttons" eyebrow="اجزا" title="دکمه‌ها" intro="برای هر کنش یک دکمه، با گوشه‌های تیز و آرام. برای کنش اصلی روی سطح روشن solid، برای دوم outline، داخل رابط فشرده ghost و روی عکس‌ها و نوارهای مرکبی از جفت روشن استفاده کنید.">
      {(['paper', 'ink'] as const).map((surface) => (
        <Specimen
          key={surface}
          name={surface === 'paper' ? '<Button variant size />' : '<Button variant="light | outline-light" /> on ink'}
          note={surface === 'paper' ? 'ویژگی‌ها: variant، size، loading، icon، iconRight، disabled. یک <button type="button"> معمولی رندر می‌کند.' : 'گونه‌های روشن کلاس on-dark دارند تا حلقه فوکوس سفید شود.'}
          dark={surface === 'ink'}
        >
          <div className="-mx-1 overflow-x-auto px-1">
            <table className="w-full min-w-[520px] border-separate border-spacing-y-3 text-start">
              <thead>
                <tr className={cx('text-[11px]', surface === 'ink' ? 'text-paper/70' : 'text-muted')}>
                  <th scope="col" className="w-28 text-start font-medium">
                    گونه
                  </th>
                  {SIZES.map((s) => (
                    <th key={s} scope="col" className="text-start font-medium">
                      {s}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {VARIANTS.filter((v) => (surface === 'ink' ? v === 'light' || v === 'outline-light' : v !== 'light' && v !== 'outline-light')).map((v) => (
                  <tr key={v}>
                    <th scope="row" dir="ltr" className="font-mono text-[13px] font-normal">
                      {v}
                    </th>
                    {SIZES.map((s) => (
                      <td key={s}>
                        <Button variant={v} size={s} onClick={demo(`${v} ${s}`)}>
                          درخواست بازدید
                        </Button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={cx('mt-6 border-t pt-6', surface === 'ink' ? 'border-white/15' : 'border-line')}>
            <Label dark={surface === 'ink'}>حالت‌ها (هاور، فوکوس و فشار برای نمایش ثابت شده‌اند)</Label>
            <div className="flex flex-wrap items-center gap-3">
              {(surface === 'ink' ? (['light', 'outline-light'] as ButtonVariant[]) : (['solid', 'outline', 'ghost'] as ButtonVariant[])).map((v) => (
                <div key={v} className="flex flex-wrap items-center gap-3">
                  <button type="button" onClick={demo(`${v} hover`)} className={buttonClass(v, 'md', FORCED[v].hover)}>
                    هاور
                  </button>
                  <button
                    type="button"
                    onClick={demo(`${v} focus`)}
                    className={buttonClass(v, 'md', cx('outline-2 outline-offset-3', surface === 'ink' ? 'outline-white' : 'outline-brass'))}
                    style={{ outlineStyle: 'solid' }}
                  >
                    فوکوس
                  </button>
                  <button type="button" onClick={demo(`${v} active`)} className={buttonClass(v, 'md', FORCED[v].active)}>
                    فشار
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button variant={surface === 'ink' ? 'light' : 'solid'} icon={<Search className="size-4" aria-hidden />} onClick={demo('With icon')}>
                با آیکون
              </Button>
              <Button variant={surface === 'ink' ? 'outline-light' : 'outline'} iconRight={<ArrowLeft className="size-4" aria-hidden />} onClick={demo('Icon right')}>
                آیکون در انتها
              </Button>
              <Button variant={surface === 'ink' ? 'light' : 'solid'} loading={loading === surface} onClick={() => setLoading(surface)}>
                {loading === surface ? 'در حال ارسال' : 'برای بارگذاری بزنید'}
              </Button>
              <Button variant={surface === 'ink' ? 'light' : 'solid'} disabled>
                غیرفعال
              </Button>
            </div>
          </div>
        </Specimen>
      ))}

      <Specimen name="<ButtonLink to />" note="یک Link از react-router با ظاهر دکمه. برای ناوبری از آن و برای کنش‌ها از Button استفاده کنید.">
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/homes">دیدن خانه‌ها</ButtonLink>
          <ButtonLink to="/valuation" variant="outline">
            درخواست ارزش‌گذاری
          </ButtonLink>
        </div>
      </Specimen>

      <Specimen name="<IconButton tone size pressed aria-label />" note="کنش آیکونی گرد. aria-label الزامی است؛ pressed مقدار aria-pressed را برای کلیدهای دوتایی می‌گذارد.">
        <div className="flex flex-wrap items-center gap-5">
          <IconButton aria-label="دکمه آیکونی پیش‌فرض" onClick={demo('Default icon')}>
            <Mail className="size-4" />
          </IconButton>
          <IconButton aria-label="دکمه آیکونی کوچک" size="sm" onClick={demo('Small icon')}>
            <Mail className="size-4" />
          </IconButton>
          <PressedDemo />
          <div className="relative overflow-hidden rounded-[var(--radius-xs)]">
            <Photo photo="nook" ratio="16/9" className="w-48" alt="دکمه‌های شیشه‌ای روی عکس" />
            <div className="absolute inset-0 flex items-center justify-center gap-3">
              <IconButton tone="glass" aria-label="دکمه آیکونی شیشه‌ای" onClick={demo('Glass')}>
                <Heart className="size-4" />
              </IconButton>
              <IconButton tone="ink" aria-label="دکمه آیکونی مرکبی" onClick={demo('Ink')}>
                <ImageIcon className="size-4" />
              </IconButton>
            </div>
          </div>
          <IconButton tone="bare" aria-label="دکمه آیکونی ساده" onClick={demo('Bare')}>
            <Mail className="size-4" />
          </IconButton>
          <IconButton aria-label="دکمه آیکونی غیرفعال" disabled>
            <Mail className="size-4" />
          </IconButton>
        </div>
      </Specimen>

      <Specimen name="<TextButton tone />" note="کنشی که مثل پیوند درون‌متنی دیده می‌شود: پاک کردن فیلترها، ویرایش، پاک کردن. tone می‌تواند ink (پیش‌فرض)، muted یا light (روی سطح مرکبی) باشد. ارتفاع لمسی ۴۰ پیکسل حفظ می‌شود.">
        <div className="flex flex-wrap items-center gap-6">
          <TextButton onClick={demo('Text button')}>پاک کردن فیلترها</TextButton>
          <TextButton tone="muted" onClick={demo('Muted text button')}>
            ویرایش
          </TextButton>
          <TextButton disabled>غیرفعال</TextButton>
          <span className="on-dark rounded-[var(--radius-xs)] bg-ink px-4">
            <TextButton tone="light" onClick={demo('Light text button')}>
              پاک کردن
            </TextButton>
          </span>
        </div>
      </Specimen>
    </Section>
  )
}

function PressedDemo() {
  const [on, setOn] = useState(true)
  return (
    <IconButton aria-label="کلید ذخیره" pressed={on} onClick={() => setOn((v) => !v)}>
      <Heart className={cx('size-4', on && 'fill-danger text-danger')} />
    </IconButton>
  )
}

function FormsSection() {
  const [message, setMessage] = useState('')
  return (
    <Section id="forms" eyebrow="اجزا" title="فیلدهای فرم" intro="Field برچسب، راهنما و خطا را با useId، aria-describedby و aria-invalid به ورودی وصل می‌کند. اعتبارسنجی با Worker مشترک است (src/shared/validation.ts): خطاها را بعد از نخستین ارسال و سپس هنگام خروج از فیلد نشان دهید.">
      <Specimen name="<Field label hint error optional>{(props) => <Input {...props} />}</Field>" note="فرزند render-prop شناسه، aria-invalid و aria-describedby را می‌گیرد.">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="نام و نام خانوادگی">{(p) => <Input {...p} placeholder="جین اشبی" autoComplete="off" />}</Field>
          <Field label="ایمیل" hint="ظرف یک روز کاری پاسخ می‌دهم.">
            {(p) => <Input {...p} type="email" placeholder="you@example.com" autoComplete="off" />}
          </Field>
          <Field label="کد پستی" error="یک کد پستی معتبر وارد کنید، مثلاً KP1 2HD.">{(p) => <Input {...p} defaultValue="KP1" />}</Field>
          <Field label="شماره پیگیری" hint="برای شما پر شده است.">{(p) => <Input {...p} disabled value="VW-4K2Q9" readOnly />}</Field>
          <Field label="نوع درخواست">
            {(p) => (
              <Select {...p} defaultValue="خرید">
                <option>خرید</option>
                <option>فروش</option>
                <option>ارزش‌گذاری</option>
              </Select>
            )}
          </Field>
          <Field label="تلفن" optional>
            {(p) => <Input {...p} type="tel" placeholder="۰۱۶۳۲ ۹۶۰ ۴۱۸" autoComplete="off" />}
          </Field>
          <Field label="پیام" hint={`${message.length} / ۱٬۰۰۰`} optional className="sm:col-span-2">
            {(p) => <Textarea {...p} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="نکته‌ای که باید بدانم؟" />}
          </Field>
        </div>
      </Specimen>
      <Specimen name="<FormMessage tone>" note="خلاصه سطح فرم زیر دکمه ارسال. خطا با role=alert و موفقیت با role=status.">
        <div className="space-y-3">
          <FormMessage tone="error">لطفاً فیلدهای مشخص‌شده را بررسی کنید.</FormMessage>
          <FormMessage tone="success">سپاسگزارم. شماره پیگیری شما VW-4K2Q9 است.</FormMessage>
        </div>
      </Specimen>
    </Section>
  )
}

function SelectionSection() {
  const [beds, setBeds] = useState('2')
  const [view, setView] = useState<'grid' | 'map'>('grid')
  const [floor, setFloor] = useState<'ground' | 'first'>('ground')
  return (
    <Section id="selection" eyebrow="اجزا" title="چیپ و بخش‌بندی" intro="چیپ‌ها فیلترها را روشن و خاموش می‌کنند (aria-pressed)؛ Segmented بین نماها جابه‌جا می‌شود (گروه رادیویی با پیمایش کلیدهای جهت و نشانگر کشویی).">
      <Specimen name="<Chip selected disabled />" note="برای فیلترهای چندگزینه و انتخاب‌های تک‌گزینه در فرم‌ها.">
        <div className="flex flex-wrap gap-2">
          {['همه', '1+', '2+', '3+', '4+'].map((b) => (
            <Chip key={b} selected={beds === b} onClick={() => setBeds(b)}>
              {b}
            </Chip>
          ))}
          <Chip disabled>5+ (خالی)</Chip>
        </div>
      </Specimen>
      <Specimen name="<Segmented value onChange options label />" note="دو تا چهار گزینه کوتاه. پس از فوکوس با ← → امتحان کنید.">
        <div className="flex flex-wrap gap-6">
          <Segmented
            label="نمایش"
            value={view}
            onChange={setView}
            options={[
              { value: 'grid', label: 'شبکه' },
              { value: 'map', label: 'نقشه' },
            ]}
          />
          <Segmented
            label="طبقه"
            value={floor}
            onChange={setFloor}
            options={[
              { value: 'ground', label: 'همکف' },
              { value: 'first', label: 'طبقه اول' },
            ]}
          />
        </div>
      </Specimen>
    </Section>
  )
}

function BadgesSection() {
  const tones: BadgeTone[] = ['neutral', 'brass', 'ink', 'light', 'success']
  return (
    <Section id="badges" eyebrow="اجزا" title="نشان‌ها" intro="برچسب‌های کوتاه وضعیت. statusTone() وضعیت آگهی را به رنگ نگاشت می‌کند: جدید → مرکبی، زیر پیشنهاد → برنجی، برای فروش → روشن.">
      <Specimen name="<Badge tone>">
        <div className="flex flex-wrap items-center gap-3">
          {tones.map((t) => (
            <Badge key={t} tone={t} className={t === 'light' ? 'border border-line' : undefined}>
              {t}
            </Badge>
          ))}
        </div>
      </Specimen>
    </Section>
  )
}

function OverlaysSection() {
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const photos: PhotoKey[] = ['hall', 'dining', 'nook']
  return (
    <Section id="overlays" eyebrow="اجزا" title="مودال، لایت‌باکس، توست" intro="پوشش‌ها در portal رندر می‌شوند، فوکوس را حبس می‌کنند، با Esc و کلیک روی پوشش بسته می‌شوند و فوکوس را به دکمه‌ای که بازشان کرد برمی‌گردانند.">
      <div className="grid gap-8 lg:grid-cols-3">
        <Specimen name="<Modal open onClose title description>" note="در موبایل شیت پایین و در دسکتاپ کارت وسط.">
          <Button onClick={() => setOpen(true)}>باز کردن مودال</Button>
          <Modal open={open} onClose={() => setOpen(false)} title="درخواست تماس" description="ظرف یک روز کاری تماس می‌گیرم.">
            <Field label="تلفن">{(p) => <Input {...p} type="tel" data-autofocus autoComplete="off" />}</Field>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setOpen(false)}>
                انصراف
              </Button>
              <Button
                onClick={() => {
                  setOpen(false)
                  toast('درخواست تماس ثبت شد')
                }}
              >
                درخواست
              </Button>
            </div>
          </Modal>
        </Specimen>
        <Specimen name="<Lightbox photos index onIndex onClose title>" note="کلیدهای ← →، تصاویر کوچک و توضیح از alt عکس‌ها.">
          <div className="flex gap-2">
            {photos.map((p, i) => (
              <button key={p} type="button" onClick={() => setLightbox(i)} className="group block w-1/3 overflow-hidden rounded-[var(--radius-xs)]" aria-label={`باز کردن عکس ${i + 1} از ${photos.length}`}>
                <Photo photo={p} ratio="1/1" zoom alt="" />
              </button>
            ))}
          </div>
          <Lightbox photos={photos} index={lightbox} onIndex={setLightbox} onClose={() => setLightbox(null)} title="عکس‌های راهنمای طراحی" />
        </Specimen>
        <Specimen name="useToast()(message)" note="تأیید کوتاه پس از ذخیره، مقایسه یا کپی. با ادب اعلام می‌شود.">
          <Button variant="outline" onClick={() => toast('به خانه‌های ذخیره‌شده اضافه شد')}>
            نمایش توست
          </Button>
        </Specimen>
      </div>
    </Section>
  )
}

function MediaSection() {
  const l = LISTINGS[0]
  return (
    <Section id="media" eyebrow="اجزا" title="عکس و مشخصات" intro="همه تصاویر از PHOTOS در src/data.ts و از طریق Photo می‌آیند، پس جایگزینی با عکس واقعی یک ویرایش است.">
      <div className="grid gap-8 md:grid-cols-2">
        <Specimen name="<Photo photo ratio zoom />" note="قاب با نسبت ثابت روی زمینه شنی. zoom تصویر را با هاور یا فوکوس والد .group بزرگ می‌کند.">
          <div className="group">
            <Photo photo="living" ratio="4/3" zoom className="rounded-[var(--radius-sm)]" />
          </div>
          <p className="mt-3 text-[13px] text-muted">روی عکس هاور کنید.</p>
        </Specimen>
        <Specimen name="<Facts listing showReceptions />" note="خواب، حمام، پذیرایی و متراژ با آیکون‌های نازک.">
          <Facts listing={l} />
          <Facts listing={l} showReceptions className="mt-4" />
        </Specimen>
      </div>
    </Section>
  )
}

function ListingsSection() {
  return (
    <Section id="listings" eyebrow="اجزا" title="کارت آگهی" intro="واحد اصلی سایت. کل عکس و نشانی به صفحه خانه پیوند دارند؛ ذخیره و مقایسه دکمه‌های جداگانه‌اند و در localStorage می‌مانند.">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Specimen name="<ListingCard listing priority />" note="priority عکس را با اولویت بالا بارگذاری می‌کند (بالای صفحه).">
          <ListingCard listing={LISTINGS[2]} />
        </Specimen>
        <div className="space-y-8">
          <Specimen name="<SaveButton listing tone />" note="کلید قلب؛ شیشه‌ای روی عکس، پیش‌فرض روی کاغذ.">
            <div className="flex gap-4">
              <SaveButton listing={LISTINGS[1]} tone="default" />
              <div className="relative overflow-hidden rounded-[var(--radius-xs)]">
                <Photo photo="hall" ratio="16/9" className="w-40" alt="دکمه ذخیره روی عکس" />
                <SaveButton listing={LISTINGS[1]} className="absolute top-2 left-2" />
              </div>
            </div>
          </Specimen>
          <Specimen name="<CompareToggle listing />" note="به نوار مقایسه اضافه می‌کند، حداکثر سه خانه؛ خانه چهارم توست نشان می‌دهد.">
            <div className="flex flex-wrap gap-2">
              <CompareToggle listing={LISTINGS[1]} />
              <CompareToggle listing={LISTINGS[3]} />
            </div>
          </Specimen>
        </div>
      </div>
    </Section>
  )
}

function HeadingsSection() {
  return (
    <Section id="headings" eyebrow="اجزا" title="عنوان‌ها و پیوندها">
      <Specimen name="<SectionHeading eyebrow title lead action align as />" note="آغاز هر بخش. در دسکتاپ action سمت چپ و در موبایل پایین می‌آید.">
        <SectionHeading eyebrow="برای فروش" title="تازه‌ترین خانه‌ها" lead="هر خانه پیش از انتشار، توسط من دیده، اندازه‌گیری و عکاسی می‌شود." action={<ArrowLink to="/homes">همه خانه‌ها</ArrowLink>} as="h3" />
      </Specimen>
      <Specimen name="<PageHeader eyebrow title lead children />" note="تنها h1 صفحه، در بالای هر صفحه داخلی، با فضای کافی برای منوی ثابت. بلوک عنوان بالای همین صفحه یک PageHeader زنده است.">
        <p className="eyebrow text-brass">سیستم طراحی</p>
        <p className="mt-3 font-display text-[2.2rem] sm:text-5xl">راهنمای طراحی</p>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">برچسب، عنوان تا ۳٫۶rem و متن مقدمه اختیاری. برای فیلترها یا تب‌های زیرش children بدهید.</p>
      </Specimen>
      <div className="grid gap-8 md:grid-cols-2">
        <Specimen name="<ArrowLink to tone='ink' rule />" note="ناوبری ثانویه. فلش در هاور کمی حرکت می‌کند.">
          <div className="flex flex-wrap gap-8">
            <ArrowLink to="/about">درباره مارا</ArrowLink>
            <ArrowLink to="/sold" rule={false}>
              بدون خط
            </ArrowLink>
          </div>
        </Specimen>
        <Specimen name="<ArrowLink tone='light' />" note="روی عکس‌ها و نوارهای مرکبی، مثل نوار خانه شاخص در هیرو." dark>
          <ArrowLink to="/homes/14-quay-street" tone="light">
            شاخص · خیابان کی، پلاک ۱۴
          </ArrowLink>
        </Specimen>
      </div>
      <Specimen name="<Reveal delay y>" note="نخستین بار که به دید می‌رسد، محتوا را محو و کمی بالا می‌آورد. کارت‌ها و بلوک‌ها را بپیچید، نه کلمه‌های تک.">
        <RevealDemo />
      </Specimen>
    </Section>
  )
}

function RevealDemo() {
  const [k, setK] = useState(0)
  return (
    <div>
      <div key={k} className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Reveal key={i} delay={i * 0.08} className="rounded-[var(--radius-xs)] bg-sand p-5 text-[13px]">
            بلوک {i + 1}
          </Reveal>
        ))}
      </div>
      <div className="mt-4">
        <ReplayButton onClick={() => setK((v) => v + 1)} label="تکرار نمونه نمایش تدریجی" />
      </div>
    </div>
  )
}

function ContentSection() {
  return (
    <Section id="content" eyebrow="اجزا" title="کارت‌های محتوا">
      <div className="grid gap-8 md:grid-cols-2">
        <Specimen name="<Stat value label />" note="یک بار که به دید برسد بالا می‌شمارد؛ مقدار کامل همیشه در یک span مخصوص صفحه‌خوان است.">
          <div className="grid grid-cols-2 gap-6">
            <Stat value="412" label="خانه فروخته‌شده از ۲۰۱۴" />
            <Stat value="101.6%" label="نسبت به قیمت درخواستی" />
          </div>
        </Specimen>
        <Specimen name="<Testimonial testimonial />" note="نقل‌قول بالای یک خط نازک، نام و توضیح در پایین.">
          <Testimonial testimonial={TESTIMONIALS[1]} />
        </Specimen>
        <Specimen name="<PostCard post large />" note="پیش‌نمایش مقاله؛ large برای مقاله شاخص اول.">
          <PostCard post={POSTS[1]} />
        </Specimen>
        <Specimen name="<SoldCard sale />" note="فروش گذشته با قیمت درخواستی و نهایی؛ بالاتر از درخواستی سبز نمایش داده می‌شود.">
          <SoldCard sale={SOLD[0]} />
        </Specimen>
      </div>
    </Section>
  )
}

function FeedbackSection() {
  return (
    <Section id="feedback" eyebrow="اجزا" title="خالی و بارگذاری" intro="هر فهرست یک حالت خالی با راه خروج دارد و محتوای کند یک skeleton در شکل نهایی خود می‌گیرد.">
      <div className="grid gap-8 md:grid-cols-2">
        <Specimen name="<EmptyState icon title body action />">
          <EmptyState icon={Heart} title="هنوز خانه‌ای ذخیره نشده" body="روی قلب هر خانه بزنید تا اینجا بماند." action={<ButtonLink to="/homes">دیدن خانه‌ها</ButtonLink>} className="py-10" />
        </Specimen>
        <Specimen name=".skeleton" note="جایگزین درخشان (کلاس کمکی در styles.css).">
          <div role="status" aria-busy="true" aria-label="در حال بارگذاری آگهی">
            <div className="skeleton aspect-[4/3] rounded-[var(--radius-sm)]" />
            <div className="skeleton mt-4 h-3 w-24 rounded-[var(--radius-xs)]" />
            <div className="skeleton mt-3 h-6 w-3/4 rounded-[var(--radius-xs)]" />
            <div className="skeleton mt-3 h-3 w-1/2 rounded-[var(--radius-xs)]" />
          </div>
        </Specimen>
      </div>
    </Section>
  )
}

function FlowsSection() {
  const steps = ['نشانی', 'خانه', 'اطلاعات شما', 'بازبینی']
  const [current, setCurrent] = useState(1)
  return (
    <Section id="flows" eyebrow="اجزا" title="مرحله‌شمار" intro="پیشرفت در مسیر ارزش‌گذاری را نشان می‌دهد. مراحل کامل‌شده دکمه‌های بازگشت به آن مرحله‌اند؛ مرحله جاری aria-current='step' دارد.">
      <Specimen name="<Stepper steps current onSelect />">
        <Stepper steps={steps} current={current} onSelect={setCurrent} />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline" size="sm" disabled={current === 0} onClick={() => setCurrent((c) => Math.max(0, c - 1))}>
            مرحله قبل
          </Button>
          <Button size="sm" disabled={current === steps.length - 1} onClick={() => setCurrent((c) => Math.min(steps.length - 1, c + 1))}>
            مرحله بعد
          </Button>
        </div>
      </Specimen>
    </Section>
  )
}

function ToolsSection() {
  return (
    <Section id="tools" eyebrow="اجزا" title="نقشه طبقه و ماشین‌حساب" intro="هر دو در صفحه هر آگهی زنده‌اند.">
      <Specimen name="<FloorPlan listing />" note="نقشه SVG که از listing.plan و متراژ ساخته می‌شود. تصویری است؛ وقتی نقشه واقعی داشتید جایگزین کنید.">
        <FloorPlan listing={LISTINGS[2]} />
      </Specimen>
      <Specimen name="<MortgageCalculator price />" note="قسط، وام، سود و مالیات نقل‌وانتقال (lib/mortgage.ts). راهنماست، نه مشاوره.">
        <MortgageCalculator price={485000} />
      </Specimen>
    </Section>
  )
}

function MapSection() {
  return (
    <Section id="map" eyebrow="اجزا" title="نقشه محله" intro="نقشه تصویری شهر با سنجاق قیمت‌ها که با listing.map (۰ تا ۱۰۰ در هر محور) جای می‌گیرند. سنجاق‌ها دکمه‌اند؛ کارت پیش‌نمایش با Esc بسته می‌شود.">
      <Specimen name="<AreaMap listings />" className="p-3 sm:p-4">
        <AreaMap listings={LISTINGS.slice(0, 5)} />
      </Specimen>
    </Section>
  )
}

function ChromeSection() {
  return (
    <Section id="chrome" eyebrow="اجزا" title="قاب سایت" intro="این‌ها یک بار در App.tsx رندر می‌شوند، پس اینجا توصیف شده‌اند نه تکرار.">
      <dl className="grid gap-px overflow-hidden rounded-[var(--radius-sm)] border border-line bg-line md:grid-cols-2">
        {[
          ['منو', 'روی هیرو صفحه اصلی شفاف و سفید، با اسکرول و در بقیه صفحه‌ها کاغذی توپر با یک خط نازک. خانه‌ها · درباره · مجله در یک سمت، نام در مرکز، تعداد ذخیره‌شده و تماس در سمت دیگر؛ منوی تمام‌صفحه در موبایل با فوکوس حبس‌شده.'],
          ['هیرو', 'محو تدریجی کن برنز روی HERO_SLIDES هر ۷ ثانیه، پوشش تیره ملایم، ظاهر شدن ماسک‌دار نام، نوار خانه شاخص پایین و کلید توقف اسلایدشو.'],
          ['فوتر', 'نوار مرکبی با نام، NewsletterForm (POST /api/subscribe)، ستون‌های پیوند شامل همین راهنما، نشانی دفتر و خط مجوز.'],
          ['CompareTray', 'نوار مرکبی شناور وقتی یک تا سه خانه برای مقایسه انتخاب شده؛ حذف هرکدام، پاک کردن یا رفتن به /compare. در /compare و همین صفحه پنهان است.'],
        ].map(([k, v]) => (
          <div key={k} className="bg-surface p-5">
            <dt className="text-[15px] font-medium">{k}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{v}</dd>
          </div>
        ))}
      </dl>
      <Specimen name="<NewsletterForm />" note="یک فیلد ایمیل با موفقیت و خطای درون‌خطی، برای سطوح مرکبی." dark>
        <NewsletterForm className="max-w-sm" />
      </Specimen>
    </Section>
  )
}

// ---------------------------------------------------------------------------

function Toc() {
  const id = useId()
  const [active, setActive] = useState<string>(SECTIONS[0][0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    SECTIONS.forEach(([s]) => {
      const el = document.getElementById(s)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return (
    <nav aria-labelledby={`${id}-toc`} className="sticky top-[62px] z-20 -mx-5 border-b border-line bg-paper/95 px-5 py-3 backdrop-blur lg:top-28 lg:mx-0 lg:border-b-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <h2 id={`${id}-toc`} className="eyebrow mb-4 hidden text-[11px] text-muted lg:block">
        فهرست
      </h2>
      <ul className="scrollbar-none flex gap-2 overflow-x-auto lg:flex-col lg:gap-0.5 lg:overflow-visible">
        {SECTIONS.map(([s, label]) => (
          <li key={s} className="shrink-0">
            <a
              href={`#${s}`}
              aria-current={active === s ? 'location' : undefined}
              className={cx(
                'inline-flex h-10 items-center rounded-full border px-4 text-[13px] whitespace-nowrap transition-colors lg:h-8 lg:rounded-none lg:border-0 lg:border-s lg:px-3',
                active === s ? 'border-ink bg-ink text-paper lg:bg-transparent lg:font-medium lg:text-ink' : 'border-line-strong text-muted hover:text-ink lg:border-line',
              )}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Styleguide() {
  useDocumentTitle('راهنمای طراحی')
  return (
    <>
      <PageHeader
        eyebrow="سیستم طراحی"
        title="راهنمای طراحی"
        lead="توکن‌ها و اجزایی که این سایت از آن‌ها ساخته شده، به‌صورت زنده. توکنی در src/styles.css یا جزئی در src/components را عوض کنید و همین صفحه با آن به‌روز می‌شود."
      />
      <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-10 pb-24 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
        <aside className="min-w-0">
          <Toc />
        </aside>
        <div className="min-w-0">
          <ColourSection />
          <TypeSection />
          <SpaceSection />
          <ElevationSection />
          <MotionSection />
          <ButtonsSection />
          <FormsSection />
          <SelectionSection />
          <BadgesSection />
          <OverlaysSection />
          <MediaSection />
          <ListingsSection />
          <HeadingsSection />
          <ContentSection />
          <FeedbackSection />
          <FlowsSection />
          <ToolsSection />
          <MapSection />
          <ChromeSection />
        </div>
      </div>
    </>
  )
}
