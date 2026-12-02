import { Heart } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

import { ArrowLink } from '../components/ArrowLink'
import { Button, ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { ListingCard } from '../components/ListingCard'
import { PageHeader } from '../components/PageHeader'
import { useToast } from '../components/Toast'
import { LISTINGS } from '../data'
import { formatPrice } from '../lib/format'
import { useShortlist } from '../lib/shortlist'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Saved() {
  useDocumentTitle('خانه‌های ذخیره‌شده')
  const { saved, clearSaved, compare, toggleCompare } = useShortlist()
  const toast = useToast()
  const homes = saved.map((s) => LISTINGS.find((l) => l.slug === s)).filter((l) => !!l)
  const total = homes.reduce((sum, l) => sum + l.price, 0)

  function compareAll() {
    const slugs = homes.slice(0, 3).map((h) => h.slug)
    let added = 0
    for (const slug of slugs) {
      if (!compare.includes(slug) && toggleCompare(slug)) added++
    }
    toast(added ? `${added} خانه به مقایسه اضافه شد` : 'از قبل در مقایسه هست')
  }

  return (
    <>
      <PageHeader
        eyebrow="فهرست شما"
        title="خانه‌های ذخیره‌شده"
        lead="خانه‌هایی که ذخیره می‌کنید روی همین دستگاه می‌مانند و بار بعد هم اینجا هستند. روی قلب هر خانه بزنید تا اضافه یا حذف شود."
      >
        {homes.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <p className="text-[15px] text-muted">
              <span className="font-medium text-ink">{homes.length}</span> خانه · از{' '}
              {formatPrice(Math.min(...homes.map((h) => h.price)))} تا {formatPrice(Math.max(...homes.map((h) => h.price)))}
              <span className="sr-only">، در مجموع {formatPrice(total)}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={compareAll} disabled={homes.length < 2}>
                مقایسه {Math.min(homes.length, 3)}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  clearSaved()
                  toast('خانه‌های ذخیره‌شده پاک شد')
                }}
              >
                پاک کردن همه
              </Button>
            </div>
          </div>
        )}
      </PageHeader>

      <section className="container-page pb-28">
        {homes.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="هنوز چیزی ذخیره نکرده‌اید"
            body="روی قلب یک خانه بزنید تا تا وقتی درباره‌اش فکر می‌کنید همین‌جا بماند."
            action={<ButtonLink to="/homes">دیدن خانه‌ها</ButtonLink>}
          />
        ) : (
          <motion.ul layout className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {homes.map((l) => (
                <motion.li
                  key={l.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ListingCard listing={l} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
        {homes.length > 0 && (
          <div className="mt-16 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-8">
            <ArrowLink to="/homes">ادامه گشت‌وگذار</ArrowLink>
            <ArrowLink to="/contact">پرسش درباره این خانه‌ها</ArrowLink>
          </div>
        )}
      </section>
    </>
  )
}
