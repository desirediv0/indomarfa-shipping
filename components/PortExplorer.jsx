'use client'

import { useState } from 'react'
import { CoastMap } from './CoastMap'
import { Reveal } from './Reveal'
import { eastRegions, ports, westRegions } from '@/lib/site'
import { cn } from '@/lib/utils'

/** Coastline map + port lists grouped by region; hovering, focusing or tapping a port locates it. */
export function PortExplorer({ className }) {
  const [active, setActive] = useState(null)
  const port = ports.find((p) => p.name === active)

  return (
    <div className={cn('grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12', className)}>
      <Reveal className="relative lg:sticky lg:top-28">
        <div aria-hidden className="absolute inset-[10%] bg-ocean/25 blur-3xl" />
        <CoastMap
          active={active}
          onHover={setActive}
          className="relative mx-auto w-full max-w-2xl"
        />
        <p className="relative mt-4 min-h-12 text-center text-sm leading-relaxed text-silver/65">
          {port ? (
            <>
              <span className="font-display text-base font-medium text-white">{port.name}</span>
              {port.official && <> · {port.official}</>}
              <span className="block text-silver/55">{port.place}</span>
            </>
          ) : (
            'Hover over or tap a port to locate it on the map.'
          )}
        </p>
      </Reveal>

      <div className="grid gap-10 sm:grid-cols-2 sm:gap-8" onMouseLeave={() => setActive(null)}>
        <PortRegionList
          title="Western Coast"
          regions={westRegions}
          active={active}
          setActive={setActive}
        />
        <PortRegionList
          title="Eastern Coast"
          regions={eastRegions}
          active={active}
          setActive={setActive}
          east
        />
      </div>
    </div>
  )
}

function PortRegionList({ title, regions, active, setActive, east }) {
  const count = regions.reduce((n, r) => n + r.ports.length, 0)
  return (
    <Reveal>
      <p
        className={cn(
          'mb-4 flex items-center gap-3 font-label text-sm font-semibold tracking-[0.3em] uppercase',
          east ? 'text-[#8fb3c2]' : 'text-silver',
        )}
      >
        <span className={cn('size-2 rotate-45', east ? 'bg-[#8fb3c2]' : 'bg-silver')} /> {title}
        <span className="ml-auto text-xs tracking-[0.2em] text-silver/45">{count} ports</span>
      </p>
      <div className="border-t border-silver/15">
        {regions.map((r) => (
          <div key={r.id} className="border-b border-silver/15 py-3.5">
            <p className="font-label text-xs font-semibold tracking-[0.22em] text-silver/50 uppercase">
              {r.name}
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {r.ports.map((p) => {
                const on = active === p.name
                return (
                  <li key={p.name}>
                    <button
                      type="button"
                      aria-pressed={on}
                      title={[p.official, p.place].filter(Boolean).join(' · ')}
                      onMouseEnter={() => setActive(p.name)}
                      onFocus={() => setActive(p.name)}
                      onBlur={() => setActive(null)}
                      onClick={() => setActive(p.name)}
                      className={cn(
                        'border px-2.5 py-1 text-[0.9rem] transition-colors duration-200',
                        on
                          ? 'border-silver bg-silver text-navy'
                          : 'border-silver/20 text-silver/85 hover:border-silver/60',
                      )}
                    >
                      {p.name}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
