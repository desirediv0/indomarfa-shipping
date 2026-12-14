'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Parallax } from './Parallax'
import { company } from '@/lib/site'

const ease = [0.22, 1, 0.36, 1]

/**
 * Cinematic inner-page hero — same language as the homepage hero:
 * full-bleed HD photo with slow zoom + parallax, uppercase word-reveal title,
 * and a bottom bar carrying the breadcrumb, identity and scroll cue.
 * `children` renders below the subtitle (e.g. quick-link chips).
 */
export function PageHero({
  title,
  subtitle,
  image,
  alt,
  crumb,
  eyebrow,
  children,
  nextId = 'content',
}) {
  const reduce = useReducedMotion()
  const fade = (d) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay: d, ease },
        }
  const words = title.split(' ')

  return (
    <>
      <section className="relative isolate flex min-h-[64svh] flex-col overflow-hidden bg-ink text-white sm:min-h-[60svh] lg:min-h-[72svh]">
        <Parallax className="absolute -z-20" amount={14}>
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={image}
              alt={alt}
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </Parallax>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-navy/65 to-navy/15"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink via-ink/50 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-ink/80 to-transparent"
        />

        <div className="shell flex flex-1 flex-col justify-end pt-28 pb-8 md:pt-32 md:pb-12">
          {eyebrow && (
            <motion.p
              {...fade(0.15)}
              className="flex items-center gap-3 font-label text-[0.7rem] font-semibold tracking-[0.3em] text-silver uppercase sm:text-sm"
            >
              <motion.span
                aria-hidden
                className="h-px w-10 origin-left bg-silver sm:w-14"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 0.25, ease }}
              />
              {eyebrow}
            </motion.p>
          )}
          <h1 className="mt-4 max-w-5xl font-display text-[clamp(1.75rem,6.8vw,4.5rem)] leading-[0.95] font-semibold tracking-[-0.01em] uppercase">
            <span className="sr-only">{title}</span>
            <span aria-hidden>
              {words.map((w, i) => (
                <span
                  key={i}
                  className="inline-block overflow-hidden pr-[0.24em] pb-[0.05em] align-bottom"
                >
                  <motion.span
                    className={`inline-block ${i >= words.length - Math.ceil(words.length / 3) ? 'text-silver-gradient' : ''}`}
                    initial={reduce ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.35 + i * 0.07, ease }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>
          <motion.p
            {...fade(0.8)}
            className="mt-4 max-w-2xl text-[clamp(0.9rem,1.3vw,1.0625rem)] leading-relaxed text-white/85"
          >
            {subtitle}
          </motion.p>
          {children && <motion.div {...fade(0.95)}>{children}</motion.div>}
        </div>

        <motion.div
          {...fade(1.1)}
          className="relative border-t border-white/15 bg-ink/30 backdrop-blur-sm"
        >
          <div className="shell flex items-center justify-between gap-6 py-5">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 font-label text-xs tracking-[0.25em] text-silver/80 uppercase sm:text-sm">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li aria-current="page" className="text-white">
                  {crumb}
                </li>
              </ol>
            </nav>
            <p className="hidden font-label text-xs tracking-[0.4em] text-silver/70 uppercase md:block">
              {company.tagline}
            </p>
            <a
              href={`#${nextId}`}
              aria-label="Scroll to content"
              className="group flex shrink-0 items-center gap-3 font-label text-[0.65rem] tracking-[0.35em] text-silver/80 uppercase"
            >
              <span className="hidden sm:inline">Scroll</span>
              <span className="relative flex h-12 w-7 justify-center border-2 border-white/80 pt-2 transition-colors group-hover:bg-white/10">
                <span className="h-3 w-[3px] animate-scroll-dot bg-white" />
              </span>
            </a>
          </div>
        </motion.div>
      </section>
      <span id={nextId} aria-hidden className="block scroll-mt-10" />
    </>
  )
}
