'use client'

import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { CoastMap } from './CoastMap'
import { Button, Eyebrow } from './ui'
import { Reveal } from './Reveal'
import { coverageNote, eastPorts, westPorts } from '@/lib/site'
import { cn } from '@/lib/utils'

export function PortCoverageSection() {
  const [active, setActive] = useState(null)
  return (
    <section className="relative overflow-hidden bg-navy py-10 text-white md:py-14 lg:py-20">
      <div aria-hidden className="absolute inset-0 grain" />
      <div className="relative shell">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <Reveal>
            <Eyebrow light>Indian Port Coverage</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(1.5rem,4vw,2.875rem)] leading-[1] font-semibold uppercase">
              Connected to India’s <span className="text-silver-gradient">maritime gateways.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-lg text-[clamp(0.9rem,1.3vw,1.0625rem)] leading-relaxed text-silver/80 lg:ml-auto">
              Our intended operational coverage spans major ports on India’s western and eastern
              seaboards, supported through applicable permissions and local operational
              arrangements.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 grid items-center gap-12 md:mt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:gap-12">
          <Reveal className="relative">
            <div aria-hidden className="absolute inset-[10%] bg-ocean/25 blur-3xl" />
            <CoastMap
              active={active}
              onHover={setActive}
              className="relative mx-auto w-full max-w-2xl"
            />
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
            <PortColumn
              title="Western Coast"
              ports={westPorts}
              active={active}
              setActive={setActive}
            />
            <PortColumn
              title="Eastern Coast"
              ports={eastPorts}
              active={active}
              setActive={setActive}
              east
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-8 border-t border-silver/15 pt-6 md:mt-7 md:flex-row md:items-center md:pt-8">
          <p className="flex max-w-2xl gap-3 border-l-2 border-silver/40 pl-4 text-sm leading-relaxed text-silver/70">
            {coverageNote}
          </p>
          <Button href="/port-coverage" className="shrink-0">
            View All Port Locations
          </Button>
        </div>
      </div>
    </section>
  )
}

function PortColumn({ title, ports, active, setActive, east }) {
  return (
    <Reveal>
      <p
        className={cn(
          'mb-4 flex items-center gap-3 font-label text-sm font-semibold tracking-[0.3em] uppercase',
          east ? 'text-[#8fb3c2]' : 'text-silver',
        )}
      >
        <span className={cn('size-2', east ? 'bg-[#8fb3c2]' : 'bg-silver')} /> {title}
      </p>
      <ul className="border-t border-silver/15">
        {ports.map((p, i) => (
          <li
            key={p.name}
            onMouseEnter={() => setActive(p.name)}
            onMouseLeave={() => setActive(null)}
            className={cn(
              'flex items-center gap-4 border-b border-silver/15 py-4 transition-all duration-300',
              active === p.name ? 'translate-x-2 text-white' : 'text-silver/80',
            )}
          >
            <span className="font-label text-xs tracking-widest text-silver/45">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="flex-1">
              <span className="block font-display text-lg font-medium">{p.name}</span>
              <span className="block text-xs text-silver/55">{p.place}</span>
            </span>
            <MapPin
              className={cn(
                'size-4 transition-opacity',
                active === p.name ? 'opacity-100' : 'opacity-30',
              )}
            />
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
