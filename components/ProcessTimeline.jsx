'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ClipboardList, FileCheck2, Building2, Ship } from 'lucide-react'
import { Stagger, StaggerItem } from './Reveal'

const steps = [
  {
    title: 'Pre-arrival planning',
    icon: ClipboardList,
    text: 'Vessel information, documentation and coordination before arrival.',
  },
  {
    title: 'Port coordination',
    icon: Building2,
    text: 'Liaison with port authorities, terminals and relevant service providers.',
  },
  {
    title: 'Vessel attendance',
    icon: Ship,
    text: 'Coordination of vessel requirements, cargo activities and husbandry services.',
  },
  {
    title: 'Departure & reporting',
    icon: FileCheck2,
    text: 'Clearance formalities, documentation and operational reporting.',
  },
]

export function ProcessTimeline() {
  const root = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(root.current.querySelectorAll('[data-progress]'), { scaleX: 1, scaleY: 1 })
      return
    }
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 }
      gsap.fromTo(
        '[data-progress="x"]',
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: st },
      )
      gsap.fromTo(
        '[data-progress="y"]',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: st },
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={root} className="relative">
      {/* desktop horizontal rail */}
      <div aria-hidden className="absolute top-7 right-0 left-0 hidden h-px bg-navy/12 lg:block">
        <span data-progress="x" className="absolute inset-0 origin-left bg-ocean" />
      </div>
      {/* mobile/tablet vertical rail */}
      <div aria-hidden className="absolute top-0 bottom-0 left-7 w-px bg-navy/12 lg:hidden">
        <span data-progress="y" className="absolute inset-0 origin-top bg-ocean" />
      </div>

      <Stagger as="ol" className="relative grid gap-8 lg:grid-cols-4 lg:gap-8" gap={0.12}>
        {steps.map((s, i) => (
          <StaggerItem as="li" key={s.title} className="group relative flex gap-6 lg:block">
            <span className="relative z-10 grid size-14 shrink-0 place-items-center border border-navy/15 bg-white text-ocean transition-colors duration-500 group-hover:bg-navy group-hover:text-silver">
              <s.icon className="size-6" strokeWidth={1.5} />
            </span>
            <div className="lg:mt-6 lg:pr-6">
              <p className="font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-none font-semibold text-navy/10 transition-colors duration-500 group-hover:text-ocean/30">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.1rem,1.8vw,1.4rem)] font-semibold tracking-wide text-navy uppercase">
                {s.title}
              </h3>
              <p className="mt-3 max-w-sm text-left leading-relaxed text-muted">{s.text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  )
}
