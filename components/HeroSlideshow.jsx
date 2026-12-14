'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from './ui'
import { company } from '@/lib/site'

const slides = [
  {
    src: '/images/bulker-wake-aerial.jpg',
    alt: 'Bulk carrier under way across calm water, seen from the air',
    caption: 'Dry bulk under way',
    pos: 'object-[65%_center]',
  },
  {
    src: '/images/tanker-bow-sunset.jpg',
    alt: 'Crude tanker at anchor at sunset, seen bow-on from the air',
    caption: 'Tanker at anchorage',
    pos: 'object-[60%_center]',
  },
  {
    src: '/images/bulk-loading-terminal.jpg',
    alt: 'Bulk carrier loading beneath a shiploader at a bulk terminal',
    caption: 'Bulk loading berth',
    pos: 'object-[60%_center]',
  },
  {
    src: '/images/tanker-tug-aerial.jpg',
    alt: 'Tanker under way with a tug in attendance, seen from above',
    caption: 'Tanker with tug escort',
    pos: 'object-[70%_center]',
  },
  {
    src: '/images/tanker-sunset.jpg',
    alt: 'Tanker at anchor at dusk with other vessels on the horizon',
    caption: 'Anchorage at dusk',
    pos: 'object-[60%_center]',
  },
]
const INTERVAL = 4000
const ease = [0.22, 1, 0.36, 1]
const lines = ['Your trusted', 'maritime partner', 'in India.']

export function HeroSlideshow() {
  const root = useRef(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), INTERVAL)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('[data-hero-media]', { yPercent: 16, ease: 'none', scrollTrigger: st })
      gsap.to('[data-hero-content]', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: st })
    }, root)
    return () => ctx.revert()
  }, [])

  const fade = (d) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay: d, ease },
        }

  return (
    <section
      ref={root}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white md:min-h-[min(100svh,960px)]"
    >
      {/* All slides stay mounted (and loaded) so crossfades never flash a blank frame */}
      <div data-hero-media className="absolute inset-0 -z-20">
        {slides.map((s, i) => (
          <motion.div
            key={s.src}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: i === active ? 1 : 0 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          >
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={reduce ? {} : { scale: i === active ? 1 : 1.12 }}
              transition={{ duration: i === active ? INTERVAL / 1000 + 1.1 : 0, ease: 'linear' }}
            >
              <Image
                src={s.src}
                alt={i === 0 ? s.alt : ''}
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : 'eager'}
                quality={90}
                sizes="100vw"
                className={`object-cover ${s.pos}`}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-navy/60 to-navy/10"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink via-ink/50 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-ink/80 to-transparent"
      />

      <div
        data-hero-content
        className="shell flex flex-1 flex-col justify-center pt-28 pb-10 md:pt-32 md:pb-14"
      >
        <motion.p
          {...fade(0.2)}
          className="flex items-center gap-3 font-label text-[0.7rem] font-semibold tracking-[0.3em] text-silver uppercase sm:text-sm"
        >
          <motion.span
            aria-hidden
            className="h-px w-10 origin-left bg-silver sm:w-14"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease }}
          />
          Independent Ship Agency &amp; Maritime Services
        </motion.p>

        <h1 className="mt-5 font-display text-[clamp(1.8rem,7.6vw,4.75rem)] leading-[0.95] font-semibold tracking-[-0.01em] uppercase">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className={`block ${i === 1 ? 'text-silver-gradient' : ''}`}
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.4 + i * 0.14, ease }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          {...fade(0.95)}
          className="mt-6 max-w-xl text-[clamp(0.9rem,1.3vw,1.0625rem)] leading-relaxed text-white/85"
        >
          Delivering professional ship agency, vessel attendance and comprehensive port operation
          support with a commitment to reliability, transparency and operational excellence.
        </motion.p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <motion.div {...fade(1.1)}>
            <Button href="/services" className="w-full sm:w-auto">
              Explore Our Services
            </Button>
          </motion.div>
          <motion.div {...fade(1.22)}>
            <Button href="/contact" variant="outline" className="w-full sm:w-auto">
              Contact Our Team
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar: identity, slide progress, scroll cue */}
      <motion.div
        {...fade(1.4)}
        className="relative border-t border-white/15 bg-ink/30 backdrop-blur-sm"
      >
        <div className="shell flex items-center justify-between gap-6 py-5">
          <div className="min-w-0">
            <p className="truncate font-label text-[0.68rem] font-semibold tracking-[0.22em] text-white uppercase sm:text-xs">
              {company.name}
            </p>
            <p className="mt-1 font-label text-[0.62rem] tracking-[0.4em] text-silver/70 uppercase sm:text-[0.7rem]">
              Progress with Quality
            </p>
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <span className="font-label text-xs tracking-[0.25em] text-silver/80 uppercase">
              {slides[active].caption}
            </span>
            <div className="flex gap-2" role="tablist" aria-label="Hero images">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Show image ${i + 1}: ${s.caption}`}
                  onClick={() => setActive(i)}
                  className="relative h-8 w-10 cursor-pointer"
                >
                  <span className="absolute inset-x-0 top-1/2 h-0.5 bg-white/25" />
                  {i === active && (
                    <motion.span
                      key={`bar-${active}`}
                      className="absolute top-1/2 left-0 h-0.5 bg-white"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: INTERVAL / 1000, ease: 'linear' }}
                    />
                  )}
                </button>
              ))}
            </div>
            <span className="font-label text-xs tracking-[0.2em] text-white tabular-nums">
              {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
          </div>

          <a
            href="#who-we-are"
            aria-label="Scroll to next section"
            className="group flex shrink-0 items-center gap-3 font-label text-[0.65rem] tracking-[0.35em] text-silver/80 uppercase"
          >
            <span className="hidden sm:inline">Scroll</span>
            <span className="relative flex h-12 w-7 justify-center border-2 border-white/80 pt-2 transition-colors group-hover:border-white group-hover:bg-white/10">
              <span className="h-3 w-[3px] animate-scroll-dot bg-white" />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  )
}
