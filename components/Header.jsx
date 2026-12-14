'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { Logo } from './Logo'
import { company, navItems } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium',
        solid
          ? 'border-b border-silver/10 bg-navy/90 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl'
          : 'border-b border-white/10 bg-gradient-to-b from-ink/70 to-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <div
        className={cn(
          'shell flex items-center justify-between gap-6 transition-all duration-500',
          solid ? 'h-20' : 'h-20 md:h-28',
        )}
      >
        <Logo priority />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8 2xl:gap-10"
        >
          {navItems.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group relative py-2 font-label text-[0.95rem] font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors',
                  active ? 'text-white' : 'text-white/70 hover:text-white',
                )}
              >
                {item.label}
                <span
                  className={cn(
                    'absolute -bottom-0.5 left-0 h-px bg-silver transition-all duration-300 ease-premium',
                    active ? 'w-full' : 'w-0 group-hover:w-full',
                  )}
                />
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="group hidden items-center gap-2 px-5 py-3 font-label text-sm font-semibold tracking-[0.16em] whitespace-nowrap text-navy uppercase transition-all duration-300 bg-silver-sheen hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(197,208,208,0.8)] md:inline-flex lg:hidden xl:inline-flex"
          >
            Request a Quote
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-12 place-items-center border border-silver/30 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-navy grain lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="shell flex flex-col pt-6 pb-10">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.5 }}
                >
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between border-b border-silver/15 py-4 font-display text-[clamp(1.4rem,6vw,1.9rem)] font-semibold uppercase',
                      pathname === item.href ? 'text-white' : 'text-silver/80',
                    )}
                  >
                    {item.label}
                    <ArrowUpRight className="size-5 text-silver/60" />
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 grid gap-3"
              >
                <Link
                  href="/contact"
                  className="flex min-h-14 items-center justify-center gap-2 font-label font-semibold tracking-[0.16em] text-navy uppercase bg-silver-sheen"
                >
                  Request a Quote <ArrowUpRight className="size-4" />
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={company.phoneHref}
                    className="flex min-h-14 items-center justify-center gap-2 border border-silver/30 font-label tracking-widest text-white uppercase"
                  >
                    <Phone className="size-4" /> Call
                  </a>
                  <a
                    href={company.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-14 items-center justify-center gap-2 border border-silver/30 font-label tracking-widest text-white uppercase"
                  >
                    <MessageCircle className="size-4" /> WhatsApp
                  </a>
                </div>
                <p className="mt-4 text-sm text-silver/70">{company.phoneDisplay}</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
