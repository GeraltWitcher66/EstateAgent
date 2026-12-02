import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useLocation } from 'react-router'

import { LISTINGS } from '../data'
import { COMPARE_LIMIT, useShortlist } from '../lib/shortlist'
import { ButtonLink, TextButton } from './Button'
import { Photo } from './Photo'

/** نوار شناور خانه‌های انتخاب‌شده برای مقایسه. در /compare پنهان است. */
export function CompareTray() {
  const { compare, removeCompare, clearCompare } = useShortlist()
  const { pathname } = useLocation()
  const homes = compare.map((s) => LISTINGS.find((l) => l.slug === s)).filter((l) => !!l)
  const show = homes.length > 0 && pathname !== '/compare' && pathname !== '/styleguide'
  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          aria-label="مقایسه خانه‌ها"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-xl items-center gap-3 rounded-[var(--radius-md)] bg-ink p-2.5 pe-3 ps-3 text-paper shadow-[var(--shadow-float)] on-dark sm:inset-x-6"
        >
          <ul className="flex min-w-0 flex-1 items-center gap-2">
            {homes.map((l) => (
              <li key={l.slug} className="relative">
                <Photo photo={l.photos[0]} ratio="1/1" className="size-11 rounded-[var(--radius-xs)]" alt={l.address} />
                <button
                  type="button"
                  onClick={() => removeCompare(l.slug)}
                  aria-label={`حذف ${l.address} از مقایسه`}
                  className="absolute -top-2 -left-2 inline-flex size-6 items-center justify-center rounded-full bg-paper text-ink shadow"
                >
                  <X className="size-3" />
                </button>
              </li>
            ))}
            <li className="ms-1 hidden text-[13px] text-paper/70 sm:block">
              {homes.length} از {COMPARE_LIMIT}
            </li>
          </ul>
          <TextButton tone="light" onClick={clearCompare} className="px-2 text-[13px]">
            پاک کردن
          </TextButton>
          <ButtonLink to="/compare" variant="light" size="sm">
            مقایسه
          </ButtonLink>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
