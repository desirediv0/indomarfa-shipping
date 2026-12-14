'use client'

import Image from 'next/image'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { ImageReveal, Reveal } from './Reveal'
import { serviceIcons } from './ServiceCards'
import { cn } from '@/lib/utils'

const PREVIEW = 6

export function ServiceBlock({ service, index }) {
  const [open, setOpen] = useState(false)
  const dark = index % 2 === 1
  const reversed = index % 2 === 1
  const Icon = serviceIcons[service.id]
  const items = service.items || []
  const visible = open ? items : items.slice(0, PREVIEW)
  const hasMore = items.length > PREVIEW

  return (
    <section
      id={service.id}
      className={cn(
        'scroll-mt-24 py-10 md:py-14 lg:py-20',
        dark ? 'bg-navy text-white' : 'bg-white text-navy',
      )}
    >
      <div className={cn('shell grid items-start gap-12 lg:grid-cols-2 lg:gap-12')}>
        <div className={cn('lg:sticky lg:top-36', reversed && 'lg:order-2')}>
          <ImageReveal className="relative aspect-[4/3] overflow-hidden bg-navy lg:aspect-[4/5]">
            <Image
              src={service.image}
              alt={service.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </ImageReveal>
          <div
            className={cn(
              'mt-5 flex items-center gap-4 font-label tracking-[0.3em] uppercase',
              dark ? 'text-silver/70' : 'text-navy/50',
            )}
          >
            <span
              className={cn(
                'font-display text-[clamp(2.2rem,4vw,3rem)] font-semibold tracking-normal text-transparent',
                dark ? '[-webkit-text-stroke:1px_#c5d0d0]' : '[-webkit-text-stroke:1px_#17465b]',
              )}
            >
              {service.number}
            </span>
            <span className="h-px flex-1 bg-current opacity-30" />
            <span className="text-xs">Service</span>
          </div>
        </div>

        <div>
          <Reveal>
            <span
              className={cn(
                'grid size-14 place-items-center',
                dark ? 'text-navy bg-silver-sheen' : 'bg-navy text-silver',
              )}
            >
              <Icon className="size-6" strokeWidth={1.5} />
            </span>
            <h2 className="mt-7 font-display text-[clamp(1.5rem,4vw,2.875rem)] leading-[1] font-semibold text-balance uppercase">
              {service.title}
            </h2>
            <p
              className={cn(
                'mt-6 text-[clamp(0.9rem,1.3vw,1.0625rem)] leading-relaxed',
                dark ? 'text-silver/80' : 'text-muted',
              )}
            >
              {service.intro}
            </p>
          </Reveal>

          {service.stakeholders && (
            <Reveal className="mt-6">
              <p
                className={cn(
                  'font-label text-sm font-semibold tracking-[0.24em] uppercase',
                  dark ? 'text-silver' : 'text-ocean',
                )}
              >
                {service.stakeholdersLabel || 'We coordinate with'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.stakeholders.map((s) => (
                  <span
                    key={s}
                    className={cn(
                      'border px-4 py-2 text-sm',
                      dark ? 'border-silver/25 text-silver' : 'border-navy/15',
                    )}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          )}

          {service.sections && (
            <div className={cn('mt-7 border-t', dark ? 'border-silver/15' : 'border-navy/10')}>
              {service.sections.map((sec, i) => (
                <Reveal
                  key={sec.title}
                  delay={i * 0.05}
                  className={cn('border-b py-6', dark ? 'border-silver/15' : 'border-navy/10')}
                >
                  <h3
                    className={cn(
                      'flex items-center gap-3 font-label text-sm font-semibold tracking-[0.24em] uppercase',
                      dark ? 'text-silver' : 'text-ocean',
                    )}
                  >
                    <span className="tabular-nums opacity-60">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {sec.title}
                  </h3>
                  <p
                    className={cn('mt-3 leading-relaxed', dark ? 'text-white/85' : 'text-navy/80')}
                  >
                    {sec.text}
                  </p>
                </Reveal>
              ))}
            </div>
          )}

          {items.length > 0 && (
            <Reveal className="mt-7">
              <p
                className={cn(
                  'mb-4 font-label text-sm font-semibold tracking-[0.24em] uppercase',
                  dark ? 'text-silver' : 'text-ocean',
                )}
              >
                {service.id === 'cargo-agency' ? 'Vessel types supported' : 'Scope of service'}
              </p>
              <ul className={cn('border-t', dark ? 'border-silver/15' : 'border-navy/10')}>
                <AnimatePresence initial={false}>
                  {visible.map((item) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35 }}
                      className={cn(
                        'overflow-hidden border-b',
                        dark ? 'border-silver/15' : 'border-navy/10',
                      )}
                    >
                      <span className="flex items-start gap-4 py-4">
                        <Check
                          className={cn(
                            'mt-1 size-4 shrink-0',
                            dark ? 'text-silver' : 'text-ocean',
                          )}
                        />
                        <span className={dark ? 'text-white/90' : 'text-navy/85'}>{item}</span>
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              {service.note && (
                <p
                  className={cn(
                    'mt-5 border-l-2 pl-4 text-sm leading-relaxed',
                    dark ? 'border-silver/40 text-silver/75' : 'border-ocean text-muted',
                  )}
                >
                  {service.note}
                </p>
              )}
              {hasMore && (
                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  aria-expanded={open}
                  className={cn(
                    'mt-6 inline-flex items-center gap-2 font-label text-sm font-semibold tracking-[0.2em] uppercase transition-colors',
                    dark ? 'text-silver hover:text-white' : 'text-ocean hover:text-navy',
                  )}
                >
                  {open ? 'Show less' : `View all ${items.length} services`}
                  <ChevronDown
                    className={cn('size-4 transition-transform', open && 'rotate-180')}
                  />
                </button>
              )}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
