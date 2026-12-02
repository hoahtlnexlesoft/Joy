'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Download, X } from '@/components/joy/cute-icons'
import { joyButtonClass } from './ui'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const APPLE_PATH =
  'M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.27-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.78.74 2.99.72 1.24-.02 2.02-1.12 2.77-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.66ZM14.1 5.84c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.28Z'

function AppleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn('fill-current', className)} aria-hidden="true">
      <path d={APPLE_PATH} />
    </svg>
  )
}

function PlayMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3.6 2.2 13.3 12l-9.7 9.8c-.2-.2-.3-.6-.3-1V3.2c0-.4.1-.8.3-1Z" fill="#34a853" />
      <path d="m16.9 8.4-3.6 3.6-9.7-9.8c.3-.3.8-.3 1.3 0l12 6.2Z" fill="#4285f4" />
      <path d="M16.9 15.6 4.9 21.8c-.5.3-1 .3-1.3 0l9.7-9.8 3.6 3.6Z" fill="#ea4335" />
      <path d="m20.6 13-3.7 2.6-3.6-3.6 3.6-3.6 3.7 2.6c.9.6.9 1.4 0 2Z" fill="#fbc23c" />
    </svg>
  )
}

/** Gradient "Download app" button. Same look as the other Joy buttons, with a download icon. */
export function DownloadButton({ href = '#download', className, label }: { href?: string; className?: string; label?: string }) {
  const t = useT()
  return (
    <Link href={href} className={joyButtonClass('primary', className)}>
      <Download className="size-4 shrink-0" aria-hidden="true" />
      {t(label ?? 'Download app')}
    </Link>
  )
}

/** A real store link when `href` is given; otherwise a button that opens the "coming soon" pop-up. */
function StoreLink({ href, onSoon, className, children, ...rest }: { href?: string; onSoon: () => void; className?: string; children: React.ReactNode; 'aria-label'?: string }) {
  return href ? (
    <Link href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>{children}</Link>
  ) : (
    <button type="button" onClick={onSoon} aria-haspopup="dialog" className={className} {...rest}>{children}</button>
  )
}

/** Illustration for the "coming soon" pop-up: the Joy lion on a soft glow with a small phone and sparkles. */
function ComingSoonArt({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const spark = (x: number, y: number, r: number, fill: string) => (
    <path d={`M${x} ${y - r}C${x + r * 0.12} ${y - r * 0.28} ${x + r * 0.28} ${y - r * 0.12} ${x + r} ${y}C${x + r * 0.28} ${y + r * 0.12} ${x + r * 0.12} ${y + r * 0.28} ${x} ${y + r}C${x - r * 0.12} ${y + r * 0.28} ${x - r * 0.28} ${y + r * 0.12} ${x - r} ${y}C${x - r * 0.28} ${y - r * 0.12} ${x - r * 0.12} ${y - r * 0.28} ${x} ${y - r}Z`} fill={fill} />
  )
  return (
    <div className={cn('relative', className)} aria-hidden="true">
      <svg viewBox="0 0 160 160" className="absolute inset-0 size-full">
        <defs>
          <radialGradient id={`${id}g`} cx="50%" cy="55%" r="50%">
            <stop offset="0" stopColor="#ffd2b8" />
            <stop offset=".55" stopColor="#ffdfe9" />
            <stop offset="1" stopColor="#ffdfe9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff9a62" />
            <stop offset="1" stopColor="#ee5f93" />
          </linearGradient>
          <filter id={`${id}d`} x="-30%" y="-20%" width="160%" height="150%">
            <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#e8668f" floodOpacity=".4" />
          </filter>
        </defs>
        <circle cx="80" cy="84" r="76" fill={`url(#${id}g)`} />
        <circle cx="80" cy="84" r="62" fill="none" stroke="#f1a9c4" strokeOpacity=".6" strokeWidth="1.2" strokeDasharray="2 6" strokeLinecap="round" />
        {spark(132, 40, 9, '#ffc043')}
        {spark(26, 56, 6.5, '#ee5f93')}
        {spark(30, 118, 5, '#ff9a62')}
        <circle cx="48" cy="26" r="2.4" fill="#ffc043" />
        <circle cx="140" cy="76" r="1.9" fill="#ee5f93" />
      </svg>
      <div className="joy-float absolute bottom-[4%] right-[10%] w-[54%] rotate-[6deg] rounded-[1.5rem] bg-white p-[3px] shadow-[0_22px_30px_-12px_rgba(232,102,143,0.55)] ring-1 ring-[#f6c9d9]">
        <div className="relative flex aspect-[9/17] flex-col items-center justify-between overflow-hidden rounded-[1.3rem] bg-gradient-to-b from-[#fff8f1] via-[#fff1f6] to-[#ffe3ee] px-2 pb-3 pt-2">
          <span className="h-1 w-8 rounded-full bg-[#2a2240]/15" />
          <Image src="/images/joy-logo.webp" alt="" width={440} height={202} className="w-[104%] max-w-none drop-shadow-[0_6px_6px_rgba(0,0,0,0.12)]" />
          <span className="grid w-[86%] place-items-center rounded-full bg-gradient-joy py-1.5 text-[8px] font-bold uppercase tracking-wider text-white">Coming soon</span>
        </div>
      </div>
      <Image src="/images/animals/lion.webp" alt="" width={290} height={290} className="absolute bottom-[0%] left-[0%] w-[38%] drop-shadow-[0_14px_14px_rgba(190,100,60,0.3)]" />
    </div>
  )
}

/** "Coming soon" pop-up for the store buttons (the app is not in the stores yet). */
function ComingSoonDialog({ store, onClose }: { store: string | null; onClose: () => void }) {
  const t = useT()
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!store) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    btn.current?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [store, onClose])
  if (!store || typeof document === 'undefined') return null
  return createPortal(
    <div className="fixed inset-0 z-[300] grid place-items-center bg-[#2a2240]/45 p-4 backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="joy-soon-title" onClick={(e) => e.stopPropagation()} className="relative mt-24 w-full max-w-sm overflow-visible rounded-[2rem] bg-white px-7 pb-7 pt-0 text-center shadow-[0_30px_70px_-30px_rgba(42,34,64,0.55)]">
        <button type="button" onClick={onClose} aria-label={t('Close')} className="absolute right-4 top-4 z-20 grid size-8 place-items-center rounded-full text-[#2a2240]/60 transition hover:bg-[#f6f1fb]">
          <X className="size-4" aria-hidden="true" />
        </button>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-[2rem] bg-gradient-to-b from-[#fff0e6] to-white" />
        <ComingSoonArt className="relative z-10 mx-auto -mt-24 size-60" />
        <span className="mt-1 inline-block rounded-full bg-[#fff1e8] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e0703a]">{t('Joy mobile app')}</span>
        <h2 id="joy-soon-title" className="mt-2 font-display text-[1.65rem] font-medium text-[#2a2240]">{t('Coming soon')}</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#2a2240]/70">{t('The Joy app is not in the app stores yet. We are putting the finishing touches on it, so please check back soon!')}</p>
        <button ref={btn} type="button" onClick={onClose} className={joyButtonClass('primary', 'mt-6 w-full justify-center')}>{t('Got it')}</button>
      </div>
    </div>,
    document.body,
  )
}

/** App Store / Google Play pair in the stores' own black and white. One size and style used everywhere on the site. */
export function StoreBadges({ className, children, appleHref, googleHref }: { className?: string; tone?: 'dark' | 'light'; appleHref?: string; googleHref?: string; children?: React.ReactNode }) {
  const t = useT()
  const [soon, setSoon] = useState<string | null>(null)
  const base =
    'group inline-flex h-11 items-center gap-2.5 rounded-full py-0 pl-3.5 pr-5 transition-all duration-200 hover:-translate-y-0.5 hover:rotate-[-1.5deg]'
  const apple = 'bg-black text-white ring-1 ring-black shadow-[0_8px_18px_-8px_rgba(0, 0, 0, 0.55)]'
  const play = 'bg-white text-black ring-1 ring-black/25 shadow-[0_8px_18px_-10px_rgba(0, 0, 0, 0.35)]'
  return (
    <div className={cn('flex flex-wrap items-center gap-2.5', className)}>
      <StoreLink href={appleHref} onSoon={() => setSoon('App Store')} className={cn(base, apple)} aria-label="App Store">
        <AppleMark className="size-6 shrink-0 transition-transform group-hover:scale-110" />
        <span className="flex flex-col leading-none">
          <span className="text-[9px] font-semibold uppercase tracking-wider opacity-80">{t('Download on the')}</span>
          <span className="font-display text-[16px] font-semibold">App Store</span>
        </span>
      </StoreLink>
      <StoreLink href={googleHref} onSoon={() => setSoon('Google Play')} className={cn(base, play)} aria-label="Google Play">
        <PlayMark className="size-6 shrink-0 transition-transform group-hover:scale-110" />
        <span className="flex flex-col leading-none">
          <span className="text-[9px] font-semibold uppercase tracking-wider opacity-70">{t('Get it on')}</span>
          <span className="font-display text-[16px] font-semibold">Google Play</span>
        </span>
      </StoreLink>
      {children}
      <ComingSoonDialog store={soon} onClose={() => setSoon(null)} />
    </div>
  )
}

/** A slim "get the app" band that can be dropped between page sections. */
export function DownloadStrip({ className, tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const t = useT()
  const dark = tone === 'dark'
  return (
    <section aria-label={t('Download the app')} className={cn('px-4 py-5 md:py-6', className)}>
      <div
        className={cn(
          'mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 rounded-[2rem] px-6 py-5 md:flex-row md:px-8',
          dark ? 'bg-white/5 ring-1 ring-white/10' : 'bg-gradient-to-r from-[#f7f0e7] via-[#fffaf4] to-[#ffe7ef] ring-1 ring-black/[0.04]',
        )}
      >
        <div className="text-center md:text-left">
          <p className={cn('font-display text-xl font-medium', dark ? 'text-white' : 'text-[#2a2240]')}>{t('Get the Joy app')}</p>
          <p className={cn('text-sm', dark ? 'text-white/65' : 'text-foreground/70')}>{t('Free on iOS and Android')}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <StoreBadges tone={dark ? 'light' : 'dark'} className="justify-center" />
        </div>
      </div>
    </section>
  )
}

/** Mobile-only bar pinned to the bottom. Shown after the first screen, hidden while the download section is on screen. */
export function MobileDownloadBar() {
  const t = useT()
  const [show, setShow] = useState(false)
  useEffect(() => {
    let atTarget = false
    let past = false
    const update = () => setShow(past && !atTarget)
    const onScroll = () => {
      past = window.scrollY > 520
      update()
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    let io: IntersectionObserver | undefined
    const target = document.getElementById('download')
    if (target && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([e]) => {
        atTarget = e.isIntersecting
        update()
      })
      io.observe(target)
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      io?.disconnect()
    }
  }, [])
  return (
    <div
      data-review-ui
      data-no-reveal
      aria-hidden={!show}
      className={cn(
        'fixed inset-x-0 z-[60] px-3 pr-[6rem] transition-all duration-300 md:hidden',
        // same line as the contact bubble (bubble: bottom-4, size-14 -> its centre is 2.75rem up; this bar is h-12)
        'bottom-5',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0',
      )}
    >
      <Link
        href="#download"
        tabIndex={show ? 0 : -1}
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-joy text-[15px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(248, 96, 143, 0.8)]"
      >
        <Download className="size-5" aria-hidden="true" />
        {t('Download the app')}
      </Link>
    </div>
  )
}
