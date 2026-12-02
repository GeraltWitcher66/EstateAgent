import { Link } from 'react-router'

import { ArrowLink } from '../components/ArrowLink'
import { Badge } from '../components/Badge'
import { ButtonLink } from '../components/Button'
import { Facts } from '../components/Facts'
import { Hero } from '../components/Hero'
import { ListingCard } from '../components/ListingCard'
import { Photo } from '../components/Photo'
import { PostCard } from '../components/PostCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SoldStrip } from '../components/SoldCard'
import { Stat } from '../components/Stat'
import { BIO, LISTINGS, POSTS, STATS, TESTIMONIALS, featuredListing } from '../data'
import { formatPrice } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  const latest = [...LISTINGS]
    .filter((l) => l.slug !== featuredListing.slug)
    .sort((a, b) => b.listed.localeCompare(a.listed))
    .slice(0, 3)
  const quote = TESTIMONIALS[0]
  const f = featuredListing

  return (
    <>
      <Hero />

      {/* معرفی */}
      <section className="container-page grid gap-10 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-4">
          <p className="eyebrow text-brass">مستقل · کینگاسپورت</p>
        </Reveal>
        <Reveal className="md:col-span-8" delay={0.08}>
          <p className="font-display text-[1.8rem] leading-[1.6] text-balance sm:text-[2.2rem]">{BIO.heading} یک مشاور، از نخستین بازدید تا روزی که کلیدها دست به دست می‌شود.</p>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            <ArrowLink to="/about">درباره مارا</ArrowLink>
            <ArrowLink to="/valuation">درخواست ارزش‌گذاری</ArrowLink>
          </div>
        </Reveal>
      </section>

      {/* خانه شاخص */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-page grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-7">
            <Link to={`/homes/${f.slug}`} className="group block overflow-hidden rounded-[var(--radius-sm)]" tabIndex={-1} aria-hidden>
              <Photo photo={f.photos[0]} ratio="16/11" zoom alt="" />
            </Link>
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.1}>
            <Badge tone="ink">شاخص · {f.status}</Badge>
            <p className="eyebrow mt-6 text-[11px] text-muted">{f.area}</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">{f.address}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">{f.summary}</p>
            <Facts listing={f} showReceptions className="mt-6" />
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <p className="font-display text-3xl tabular-nums">{formatPrice(f.price)}</p>
              <ButtonLink to={`/homes/${f.slug}`} size="lg">
                دیدن خانه
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* آخرین آگهی‌ها */}
      <section className="container-page py-24 md:py-32">
        <SectionHeading
          eyebrow="برای فروش"
          title="تازه‌ترین خانه‌ها"
          lead="هر خانه پیش از انتشار، توسط من دیده، اندازه‌گیری و عکاسی می‌شود."
          action={<ArrowLink to="/homes">همه {LISTINGS.length} خانه</ArrowLink>}
        />
        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((l, i) => (
            <Reveal key={l.slug} delay={i * 0.08}>
              <ListingCard listing={l} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* آمار */}
      <section className="border-y border-line">
        <div className="container-page grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4 md:py-16">
          {STATS.map((s) => (
            <Stat key={s.label} value={s.value} label={s.label} className="px-2 md:px-6 md:first:ps-0" />
          ))}
        </div>
      </section>

      {/* فروخته‌شده‌ها */}
      <section className="container-page py-24 md:py-32">
        <SectionHeading eyebrow="تازه فروخته شد" title="فروخته شد، و به چه قیمتی" action={<ArrowLink to="/sold">همه فروش‌های گذشته</ArrowLink>} />
        <SoldStrip className="mt-14" />
      </section>

      {/* نظر مشتری */}
      <section className="on-dark bg-ink py-24 text-paper md:py-32">
        <Reveal className="container-page max-w-4xl text-center">
          <p className="eyebrow text-paper/60">از زبان خودشان</p>
          <blockquote className="mt-8 text-[1.6rem] leading-[1.7] text-balance sm:text-[2.1rem]">«{quote.quote}»</blockquote>
          <p className="mt-8 text-[15px] text-paper/80">
            {quote.name} · {quote.detail}
          </p>
          <ArrowLink to="/about" tone="light" className="mt-10">
            بیشتر از مشتری‌ها
          </ArrowLink>
        </Reveal>
      </section>

      {/* مجله */}
      <section className="container-page py-24 md:py-32">
        <SectionHeading eyebrow="مجله" title="یادداشت‌هایی درباره خرید و فروش در این شهر" action={<ArrowLink to="/blog">خواندن مجله</ArrowLink>} />
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* دعوت به ارزش‌گذاری */}
      <section className="on-dark relative isolate overflow-hidden text-white">
        <Photo photo="livingDusk" ratio="auto" className="absolute inset-0 -z-10 !aspect-auto" alt="" />
        <div className="absolute inset-0 -z-10 bg-[#16120d]/55" />
        <div className="container-page flex flex-col items-start gap-8 py-24 md:flex-row md:items-end md:justify-between md:py-32">
          <div className="max-w-2xl">
            <p className="eyebrow text-white/75">به فکر فروش هستید؟</p>
            <h2 className="mt-5 font-display text-4xl text-balance md:text-5xl">یک ارزش‌گذاری صادقانه، کتبی، ظرف یک روز.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/valuation" variant="light" size="lg">
              درخواست ارزش‌گذاری
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline-light" size="lg">
              گفت‌وگو با مارا
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
