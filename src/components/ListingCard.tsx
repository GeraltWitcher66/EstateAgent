import { Check, Heart, Plus } from 'lucide-react'
import { Link } from 'react-router'

import type { Listing } from '../data'
import { cx } from '../lib/cx'
import { formatPrice } from '../lib/format'
import { COMPARE_LIMIT, useShortlist } from '../lib/shortlist'
import { Badge } from './Badge'
import { IconButton } from './Button'
import { Facts } from './Facts'
import { Photo } from './Photo'
import { useToast } from './Toast'

export function statusTone(status: Listing['status']) {
  return status === 'جدید' ? 'ink' : status === 'زیر پیشنهاد' ? 'brass' : 'light'
}

/** دکمه ذخیره (قلب) برای هر آگهی؛ در کارت‌ها و صفحه جزئیات. */
export function SaveButton({ listing, tone = 'glass', className }: { listing: Listing; tone?: 'glass' | 'default'; className?: string }) {
  const { isSaved, toggleSaved } = useShortlist()
  const toast = useToast()
  const saved = isSaved(listing.slug)
  return (
    <IconButton
      tone={tone}
      pressed={saved}
      aria-label={saved ? `حذف ${listing.address} از خانه‌های ذخیره‌شده` : `ذخیره ${listing.address}`}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        const now = toggleSaved(listing.slug)
        toast(now ? 'به خانه‌های ذخیره‌شده اضافه شد' : 'از خانه‌های ذخیره‌شده حذف شد')
      }}
    >
      <Heart className={cx('size-[18px] transition-transform duration-200', saved && 'scale-110 fill-danger text-danger')} strokeWidth={1.6} />
    </IconButton>
  )
}

/** کلید افزودن به فهرست مقایسه (حداکثر سه خانه). */
export function CompareToggle({ listing, className }: { listing: Listing; className?: string }) {
  const { inCompare, toggleCompare } = useShortlist()
  const toast = useToast()
  const on = inCompare(listing.slug)
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={(e) => {
        e.preventDefault()
        if (!toggleCompare(listing.slug)) toast(`حداکثر ${COMPARE_LIMIT} خانه را می‌توانید مقایسه کنید`)
      }}
      className={cx(
        'inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors',
        on ? 'bg-ink text-paper' : 'text-muted hover:bg-sand hover:text-ink',
        className,
      )}
    >
      {on ? <Check className="size-3.5" aria-hidden /> : <Plus className="size-3.5" aria-hidden />}
      مقایسه
    </button>
  )
}

export function ListingCard({ listing, priority = false, className }: { listing: Listing; priority?: boolean; className?: string }) {
  return (
    <article className={cx('group relative flex flex-col', className)}>
      <Link to={`/homes/${listing.slug}`} className="relative block overflow-hidden rounded-[var(--radius-sm)]" tabIndex={-1} aria-hidden>
        <Photo photo={listing.photos[0]} ratio="4/3" zoom loading={priority ? 'eager' : 'lazy'} alt="" />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <Badge tone={statusTone(listing.status)} className="absolute top-3 right-3">
          {listing.status}
        </Badge>
      </Link>
      <SaveButton listing={listing} className="absolute top-2 left-2" />
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow text-[11px] text-muted">{listing.area}</p>
          <h3 className="mt-1 font-display text-[1.65rem] leading-tight">
            <Link to={`/homes/${listing.slug}`} className="link-underline inline-block py-1">
              {listing.address}
            </Link>
          </h3>
        </div>
        <p className="shrink-0 pt-5 text-[17px] font-medium tabular-nums">{formatPrice(listing.price)}</p>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <Facts listing={listing} />
        <CompareToggle listing={listing} className="-me-3" />
      </div>
    </article>
  )
}
