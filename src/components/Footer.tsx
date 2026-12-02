import { Link } from 'react-router'

import { SITE } from '../data'
import { NewsletterForm } from './NewsletterForm'

const COLUMNS = [
  { title: 'خانه‌ها', links: [{ label: 'برای فروش', to: '/homes' }, { label: 'فروخته‌شده‌ها', to: '/sold' }, { label: 'ذخیره‌شده‌ها', to: '/saved' }, { label: 'مقایسه', to: '/compare' }] },
  { title: 'فروش', links: [{ label: 'درخواست ارزش‌گذاری', to: '/valuation' }, { label: 'درباره مارا', to: '/about' }, { label: 'مجله', to: '/blog' }] },
  { title: 'دفتر', links: [{ label: 'تماس', to: '/contact' }, { label: 'راهنمای طراحی', to: '/styleguide' }] },
]

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-paper on-dark">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Link to="/" className="inline-flex min-h-11 items-center font-serif text-2xl font-semibold">
            {SITE.name}
          </Link>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-paper/70">{SITE.tagline}</p>
          <NewsletterForm className="mt-8 max-w-sm" />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="eyebrow text-[11px] text-paper/60">{col.title}</h2>
              <ul className="mt-4 space-y-1">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="link-underline inline-block py-2 text-[15px] text-paper/90 hover:text-paper md:py-1">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-3">
            <address className="text-[15px] leading-relaxed text-paper/70 not-italic">
              {SITE.office.join('، ')} ·{' '}
              <a href={SITE.phoneHref} className="link-underline text-paper/90">
                {SITE.phone}
              </a>{' '}
              ·{' '}
              <a href={`mailto:${SITE.email}`} className="link-underline text-paper/90">
                {SITE.email}
              </a>
            </address>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-[13px] text-paper/60 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. {SITE.licence}.</p>
          <p className="flex gap-4">
            {SITE.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-underline hover:text-paper">
                {s.label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
