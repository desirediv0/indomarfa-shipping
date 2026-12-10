'use client'

import { useState } from 'react'
import { CoastMap } from './CoastMap'
import { Reveal } from './Reveal'
import { eastPorts, westPorts } from '@/lib/site'
import { cn } from '@/lib/utils'

export function PortCoverageMap() {
  const [active, setActive] = useState(null)
  return (
    <section className="relative overflow-hidden bg-navy py-10 text-white md:py-14 lg:py-20">
      <div aria-hidden className="absolute inset-0 grain" />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ocean/30 blur-3xl"
      />
      <div className="relative shell grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <CoastMap active={active} onHover={setActive} className="w-full" />
        </Reveal>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
          {[
            { title: 'Western Coast', ports: westPorts, dot: 'bg-silver' },
            { title: 'Eastern Coast', ports: eastPorts, dot: 'bg-[#8fb3c2]' },
          ].map((c) => (
            <Reveal key={c.title}>
              <p className="flex items-center gap-3 font-label text-sm font-semibold tracking-[0.3em] text-silver uppercase">
                <span className={cn('size-2.5 rounded-full', c.dot)} /> {c.title}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.ports.map((p) => (
                  <li key={p.name}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(p.name)}
                      onMouseLeave={() => setActive(null)}
                      onFocus={() => setActive(p.name)}
                      onBlur={() => setActive(null)}
                      className={cn(
                        'border px-3 py-1.5 text-sm transition-colors',
                        active === p.name
                          ? 'border-silver bg-silver text-navy'
                          : 'border-silver/25 text-silver/85 hover:border-silver/60',
                      )}
                    >
                      {p.name}
                    </button>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
          <p className="text-xs leading-relaxed text-silver/50 sm:col-span-2 lg:col-span-1">
            Stylised coastline for illustration only; port positions are approximate and the map is
            not to scale.
          </p>
        </div>
      </div>
    </section>
  )
}
