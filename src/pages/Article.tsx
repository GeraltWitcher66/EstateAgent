import { ArrowLeft, ArrowRight, NotebookPen } from 'lucide-react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Link, useParams } from 'react-router'

import { ArrowLink } from '../components/ArrowLink'
import { ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { Photo } from '../components/Photo'
import { PostCard } from '../components/PostCard'
import { BIO, POSTS, SITE, type Block } from '../data'
import { formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6 text-[17px] leading-[2.1] text-ink-2">
      {blocks.map((b, i) => {
        if (b.type === 'list')
          return (
            <ul key={i} className="space-y-2">
              {b.items.map((it) => (
                <li key={it} className="relative ps-6 before:absolute before:top-[0.95em] before:start-0 before:h-px before:w-3 before:bg-brass">
                  {it}
                </li>
              ))}
            </ul>
          )
        if (b.type === 'h2')
          return (
            <h2 key={i} className="pt-6 font-display text-3xl text-ink">
              {b.text}
            </h2>
          )
        if (b.type === 'quote')
          return (
            <blockquote key={i} className="my-10 border-s-2 border-brass ps-6 font-display text-[1.6rem] leading-[1.9] text-ink md:-ms-8 md:ps-8">
              {b.text}
            </blockquote>
          )
        return <p key={i}>{b.text}</p>
      })}
    </div>
  )
}

function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[55] h-0.5 origin-right bg-brass" style={{ scaleX }} />
}

export function Article() {
  const { slug } = useParams()
  const sorted = [...POSTS].sort((a, b) => b.date.localeCompare(a.date))
  const index = sorted.findIndex((p) => p.slug === slug)
  const post = sorted[index]
  useDocumentTitle(post ? post.title : 'مقاله پیدا نشد')

  if (!post) {
    return (
      <div className="container-page pt-36 pb-24">
        <EmptyState
          icon={NotebookPen}
          title="مقاله پیدا نشد"
          body="ممکن است این مقاله جابه‌جا یا بایگانی شده باشد."
          action={
            <ButtonLink to="/blog" variant="outline">
              بازگشت به مجله
            </ButtonLink>
          }
        />
      </div>
    )
  }

  const newer = sorted[index - 1]
  const older = sorted[index + 1]
  const more = sorted.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <article>
      <ReadingProgress />
      <header className="container-page pt-32 md:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <Link to={`/blog?category=${post.category}`} className="eyebrow link-underline inline-flex min-h-10 items-center text-brass">
            {post.category}
          </Link>
          <h1 className="mt-5 font-display text-[2.1rem] leading-[1.5] text-balance sm:text-4xl md:text-[3.2rem]">{post.title}</h1>
          <p className="mt-5 text-[15px] text-muted">
            نوشته {SITE.name} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} دقیقه مطالعه
          </p>
        </div>
        <motion.div className="mt-12 overflow-hidden rounded-[var(--radius-sm)]" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          <Photo photo={post.photo} ratio="16/9" loading="eager" />
        </motion.div>
      </header>

      <div className="container-page py-16 md:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="mb-8 text-[1.3rem] leading-[2] text-pretty">{post.excerpt}</p>
          <Body blocks={post.body} />

          <aside className="mt-16 flex items-center gap-5 border-y border-line py-8" aria-label="درباره نویسنده">
            <Photo photo="portrait" ratio="1/1" className="size-20 shrink-0 rounded-full" />
            <div>
              <p className="font-display text-xl">{SITE.name}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">{BIO.paragraphs[0].split('.')[0]}.</p>
              <ArrowLink to="/about" rule={false} className="mt-1 text-sm">
                بیشتر درباره مارا
              </ArrowLink>
            </div>
          </aside>

          <nav aria-label="مقاله‌های دیگر" className="mt-10 grid grid-cols-2 gap-6">
            {older ? (
              <Link to={`/blog/${older.slug}`} className="group flex flex-col gap-1">
                <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden /> قبلی
                </span>
                <span className="font-display text-lg leading-snug">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link to={`/blog/${newer.slug}`} className="group flex flex-col items-end gap-1 text-end">
                <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
                  بعدی <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" aria-hidden />
                </span>
                <span className="font-display text-lg leading-snug">{newer.title}</span>
              </Link>
            )}
          </nav>
        </div>
      </div>

      <section className="border-t border-line bg-surface py-16 md:py-20" aria-labelledby="more-title">
        <div className="container-page">
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 id="more-title" className="font-display text-3xl md:text-4xl">
              بیشتر از مجله
            </h2>
            <ArrowLink to="/blog" className="hidden sm:inline-flex">
              همه مقاله‌ها
            </ArrowLink>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
