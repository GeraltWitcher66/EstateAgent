import { Bath, BedDouble, Maximize2, Sofa } from 'lucide-react'

import type { Listing } from '../data'
import { cx } from '../lib/cx'
import { formatNumber } from '../lib/format'

/** خواب · حمام · پذیرایی · متراژ، همراه با آیکون. */
export function Facts({ listing, className, showReceptions = false }: { listing: Listing; className?: string; showReceptions?: boolean }) {
  const items = [
    { icon: BedDouble, label: `${listing.beds} خواب` },
    { icon: Bath, label: `${listing.baths} حمام` },
    ...(showReceptions ? [{ icon: Sofa, label: `${listing.receptions} پذیرایی` }] : []),
    { icon: Maximize2, label: `${formatNumber(listing.sqft)} فوت مربع` },
  ]
  return (
    <ul className={cx('flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted', className)}>
      {items.map(({ icon: Icon, label }) => (
        <li key={label} className="inline-flex items-center gap-1.5">
          <Icon className="size-3.5 text-ink/60" strokeWidth={1.6} aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  )
}
