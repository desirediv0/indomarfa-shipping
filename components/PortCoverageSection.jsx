import { PortExplorer } from './PortExplorer'
import { Button, Eyebrow } from './ui'
import { Reveal } from './Reveal'
import { coverageNote, portCount } from '@/lib/site'

export function PortCoverageSection() {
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
              Our intended operational coverage spans {portCount()} ports on India’s western and
              eastern seaboards — from the Gulf of Kutch to the Hooghly — supported through
              applicable permissions and local operational arrangements.
            </p>
          </Reveal>
        </div>

        <PortExplorer className="mt-8 md:mt-10" />

        <div className="mt-8 flex flex-col items-start justify-between gap-8 border-t border-silver/15 pt-6 md:mt-10 md:flex-row md:items-center md:pt-8">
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
