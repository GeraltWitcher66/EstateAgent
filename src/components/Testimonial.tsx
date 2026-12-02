import type { Testimonial as T } from '../data'
import { cx } from '../lib/cx'

/** نقل‌قول با نام گوینده. */
export function Testimonial({ testimonial, className }: { testimonial: T; className?: string }) {
  return (
    <figure className={cx('flex h-full flex-col justify-between gap-8 border-t border-ink/80 pt-6', className)}>
      <blockquote className="text-[1.35rem] leading-[1.9] text-pretty">«{testimonial.quote}»</blockquote>
      <figcaption>
        <p className="text-[15px] font-medium">{testimonial.name}</p>
        <p className="text-[13px] text-muted">{testimonial.detail}</p>
      </figcaption>
    </figure>
  )
}
