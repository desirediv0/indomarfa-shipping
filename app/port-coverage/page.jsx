import { Info, Waves } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { PortCoverageMap } from '@/components/PortCoverageMap'
import { RegionCard } from '@/components/RegionCard'
import { CTASection } from '@/components/CTASection'
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal'
import { Eyebrow, Heading } from '@/components/ui'
import { coverageNote, eastRegions, portCount, westRegions } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata = {
  title: 'Port Coverage',
  description: `INDOMARFA’s intended operational network across ${portCount()} Indian ports — Kandla, Mundra, the Gujarat ports, Mumbai, JNPT, Goa and Kochi in the west to Chennai, Vizag, Paradip, Haldia and Kolkata in the east.`,
  alternates: { canonical: '/port-coverage' },
}

export default function PortCoveragePage() {
  return (
    <>
      <PageHero
        crumb="Port Coverage"
        eyebrow="Indian port network"
        title="Our Operational Network Across Indian Ports"
        subtitle="Supporting maritime operations across India’s western and eastern coastlines."
        image="/images/vlcc-tug.jpg"
        alt="Crude tankers at anchor with a tug in attendance"
      />

      <section className="bg-white py-10 md:py-14 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <Reveal>
            <Eyebrow>The network</Eyebrow>
            <Heading className="mt-6">{portCount()} ports. Two seaboards.</Heading>
          </Reveal>
          <Reveal
            delay={0.1}
            className="space-y-5 text-[clamp(0.9rem,1.3vw,1.0625rem)] leading-relaxed text-muted"
          >
            <p>
              India’s maritime trade flows through major and non-major ports on the Arabian Sea and
              the Bay of Bengal. Our intended coverage spans {portCount('west')} ports on the
              western coast and {portCount('east')} on the eastern coast, organised into regional
              clusters — from the Gulf of Kutch, Jamnagar and Surat to the Konkan coast, and from
              Tuticorin to the Hooghly.
            </p>
            <p>
              Each port call is supported through the applicable port-specific permissions and local
              operational arrangements, with INDOMARFA remaining the principal’s single point of
              accountability.
            </p>
            <p>
              We also seek to extend our operational reach to other non-major ports and private
              ports through appropriate local arrangements and regulatory authorisations.
            </p>
          </Reveal>
        </div>
      </section>

      <PortCoverageMap />

      <CoastSection title="Western Coast" sea="Arabian Sea" regions={westRegions} />
      <CoastSection title="Eastern Coast" sea="Bay of Bengal" regions={eastRegions} east />

      <section className="bg-soft pb-24">
        <div className="shell">
          <Reveal className="flex gap-5 border-l-2 border-ocean bg-white p-7 md:p-10">
            <Info className="mt-1 size-6 shrink-0 text-ocean" />
            <div>
              <p className="font-label text-sm font-semibold tracking-[0.24em] text-ocean uppercase">
                Important note
              </p>
              <p className="mt-3 leading-relaxed text-navy/80">{coverageNote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Port agency enquiries"
        title="Discuss Your Port Agency Requirements."
        text="Tell us your vessel, cargo and port of call — we’ll confirm how we can support the call."
        image="/images/bulk-loading-terminal.jpg"
        alt="Bulk carrier loading beneath a shiploader at a bulk terminal"
      />
    </>
  )
}

function CoastSection({ title, sea, regions, east }) {
  const count = regions.reduce((n, r) => n + r.ports.length, 0)
  return (
    <section className={cn('py-10 md:py-14 lg:py-20', east ? 'bg-soft' : 'bg-white')}>
      <div className="shell">
        <Reveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p
              className={cn(
                'flex items-center gap-3 font-label text-sm font-semibold tracking-[0.3em] uppercase',
                east ? 'text-ocean-light' : 'text-ocean',
              )}
            >
              <Waves className="size-4" /> {sea}
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.6rem,4.4vw,3rem)] leading-[1] font-semibold uppercase">
              {title}
            </h2>
          </div>
          <p className="font-label text-sm tracking-[0.3em] text-muted uppercase">
            {regions.length} regions · {count} ports
          </p>
        </Reveal>
        <Stagger className="gap-5 sm:columns-2 lg:columns-3">
          {regions.map((r, i) => (
            <StaggerItem key={r.id} className="mb-5 break-inside-avoid">
              <RegionCard region={r} index={i} east={east} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
