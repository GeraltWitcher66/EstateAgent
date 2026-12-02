import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** برچسب کوچک + عنوان + توضیح و اقدام اختیاری، برای آغاز هر بخش. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  align = 'start',
  as: Tag = 'h2',
  className,
}: {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  action?: ReactNode
  align?: 'start' | 'center'
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}) {
  return (
    <div
      className={cx(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center md:flex-col md:items-center',
        className,
      )}
    >
      <div className={cx('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && <p className="eyebrow mb-4 text-brass">{eyebrow}</p>}
        <Tag className="font-display text-[2.1rem] text-balance sm:text-[2.6rem] md:text-[3rem]">{title}</Tag>
        {lead && <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-pretty text-muted">{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
