import Image from 'next/image'
import {
  BadgeCheck,
  Clock4,
  FileBarChart2,
  Fingerprint,
  Handshake,
  LifeBuoy,
  Map,
  Stamp,
} from 'lucide-react'
import { HeroSlideshow } from '@/components/HeroSlideshow'
import { ShipVoyage } from '@/components/ui/ShipVoyage'
import { ExpertiseGrid } from '@/components/ExpertiseGrid'
import { ProcessTimeline } from '@/components/ProcessTimeline'
import { PortCoverageSection } from '@/components/PortCoverageSection'
import { CTASection } from '@/components/CTASection'
import { Parallax } from '@/components/Parallax'
import { ImageReveal, Reveal, Stagger, StaggerItem } from '@/components/Reveal'
import { Button, Eyebrow } from '@/components/ui'
import { company } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata = {
  title: { absolute: 'INDOMARFA Shipping India | Independent Ship Agency & Maritime Services' },
  description:
    'INDOMARFA Shipping India Private Limited is an independent ship agency providing husbandry, port and cargo agency, vessel attendance and maritime documentation support across Indian ports.',
  alternates: { canonical: '/' },
}

/** Shared homepage heading: large, uppercase, fluid. */
function H2({ children, light, className }) {
  return (
    <h2
      className={cn(
        'font-display text-[clamp(1.5rem,4vw,2.875rem)] leading-[1] font-semibold tracking-[-0.005em] text-balance uppercase',
        light ? 'text-white' : 'text-navy',
        className,
      )}
    >
      {children}
    </h2>
  )
}

const highlights = [
  'Independent Corporate Identity',
  'Professional Maritime Coordination',
  'Principal-Focused Service',
]

const reasons = [
  { icon: Fingerprint, title: 'Independent Corporate Identity' },
  {
    icon: Stamp,
    title: 'Direct Agency Appointment Capability',
    note: 'Subject to port requirements',
  },
  { icon: Map, title: 'Professional Understanding of Indian Port Operations' },
  { icon: FileBarChart2, title: 'Transparent Financial & Operational Reporting' },
  { icon: LifeBuoy, title: 'Comprehensive Husbandry Support' },
  { icon: BadgeCheck, title: 'Regulatory Compliance' },
  { icon: Handshake, title: 'Principal-Oriented Approach' },
  { icon: Clock4, title: 'Operational Assistance Around the Clock' },
]

export default function HomePage() {
  return (
    <>
      <HeroSlideshow />

      {/* WHO WE ARE */}
      <section id="who-we-are" className="scroll-mt-20 bg-white py-10 md:py-14 lg:py-20">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="relative">
            <ImageReveal className="relative aspect-[4/3] overflow-hidden bg-navy lg:aspect-[4/5]">
              <Image
                src="/images/tanker-aerial-bow.jpg"
                alt="Gas tanker under way, seen from the air"
                fill
                quality={88}
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
              />
            </ImageReveal>
            <span
              aria-hidden
              className="absolute -top-4 -left-4 hidden h-28 w-28 border-t border-l border-ocean/50 md:block"
            />
            <span
              aria-hidden
              className="absolute -right-4 -bottom-4 hidden h-28 w-28 border-r border-b border-ocean/50 md:block"
            />
          </div>

          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <H2 className="mt-6">An independent approach to maritime excellence.</H2>
            <p className="mt-5 text-[clamp(0.9rem,1.3vw,1.0625rem)] leading-relaxed text-navy/80">
              <strong className="font-semibold text-navy">
                INDOMARFA SHIPPING INDIA PRIVATE LIMITED
              </strong>{' '}
              is an independent ship agency company committed to delivering reliable and
              professional maritime services across Indian ports.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              We work to support shipowners, ship managers, charterers and vessel operators through
              professional vessel attendance, port coordination, documentation and comprehensive
              husbandry services.
            </p>
            <ul className="mt-6 border-t border-navy/10">
              {highlights.map((h, i) => (
                <li key={h} className="flex items-center gap-5 border-b border-navy/10 py-4">
                  <span className="font-label text-sm tracking-[0.2em] text-ocean">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg font-medium tracking-wide text-navy uppercase">
                    {h}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button href="/about" variant="navy">
                Discover Our Company
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OUR EXPERTISE */}
      <section className="relative overflow-hidden bg-navy py-10 text-white md:py-14 lg:py-20">
        <div aria-hidden className="absolute inset-0 grain" />
        <div className="relative shell">
          <div className="mb-8 grid items-end gap-6 md:mb-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <Eyebrow light>Our expertise</Eyebrow>
              <H2 light className="mt-6">
                Comprehensive maritime support.{' '}
                <span className="text-silver-gradient">Every port call.</span>
              </H2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-md leading-relaxed text-silver/75 lg:ml-auto">
                Five service lines, one accountable partner — from fixing the vessel to attending it
                from appointment to sailing.
              </p>
            </Reveal>
          </div>
          <ExpertiseGrid />
        </div>
      </section>

      {/* IMAGE BREAK */}
      <section className="relative isolate flex min-h-[46svh] items-center overflow-hidden py-14 text-white md:min-h-[60svh] md:py-20">
        <Parallax className="absolute -z-20" amount={18}>
          <Image
            src="/images/bulker-silhouette.jpg"
            alt="Geared bulk carrier silhouetted against the sunset"
            fill
            quality={88}
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/30"
        />
        <div className="shell text-center">
          <Reveal>
            <span aria-hidden className="mx-auto block h-10 w-px bg-silver/60 md:h-14" />
            <p className="mt-6 font-display text-[clamp(1.6rem,5vw,3.5rem)] leading-[0.98] font-semibold uppercase">
              Beyond port operations.
              <span className="block text-silver-gradient">Building trust at every call.</span>
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-[clamp(0.9rem,1.3vw,1.0625rem)] leading-relaxed text-white/85">
              Professional representation, proactive coordination and dependable maritime support —
              throughout every stage of a vessel’s port call.
            </p>
          </Reveal>
        </div>
      </section>

      {/* OPERATIONAL APPROACH */}
      <section className="bg-soft py-10 md:py-14 lg:py-20">
        <div className="shell">
          <Reveal className="mb-8 max-w-4xl md:mb-10">
            <Eyebrow>Our operational approach</Eyebrow>
            <H2 className="mt-6">Every port call. Every detail. Every responsibility.</H2>
          </Reveal>
          <ProcessTimeline />
        </div>
      </section>

      {/* PORT COVERAGE */}
      <PortCoverageSection />

      <ShipVoyage />

      {/* WHY CHOOSE */}
      <section className="bg-white py-10 md:py-14 lg:py-20">
        <div className="shell">
          <div className="mb-8 grid items-end gap-6 md:mb-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <Eyebrow>Why choose INDOMARFA</Eyebrow>
              <H2 className="mt-6">
                Built on independence. <span className="text-ocean">Driven by reliability.</span>
              </H2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-md leading-relaxed text-muted lg:ml-auto">
                What principals can expect when they appoint us — at every port, on every call.
              </p>
            </Reveal>
          </div>
          <Stagger
            className="grid border-t border-navy/15 sm:grid-cols-2 lg:grid-cols-4"
            gap={0.06}
          >
            {reasons.map((r, i) => (
              <StaggerItem
                key={r.title}
                className="group relative border-b border-navy/15 py-8 sm:px-6 lg:border-r lg:[&:nth-child(4n)]:border-r-0 sm:[&:nth-child(odd)]:border-r"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-0.5 w-0 bg-ocean transition-all duration-700 group-hover:w-full"
                />
                <div className="flex items-center justify-between">
                  <r.icon className="size-7 text-ocean" strokeWidth={1.4} />
                  <span className="font-label text-sm tracking-[0.2em] text-navy/30">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.35rem] leading-snug font-semibold tracking-wide text-navy uppercase">
                  {r.title}
                </h3>
                {r.note && <p className="mt-2 text-sm text-muted">{r.note}</p>}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="relative isolate overflow-hidden bg-ink py-12 text-white md:py-16 lg:py-24">
        <Parallax className="absolute -z-20 opacity-45" amount={16}>
          <Image
            src="/images/tanker-deck-dusk.jpg"
            alt=""
            fill
            quality={85}
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-navy/85 to-navy/60"
        />
        <div className="shell">
          <Stagger className="grid gap-10 lg:grid-cols-2 lg:gap-8 lg:gap-12" gap={0.2}>
            <StaggerItem>
              <p className="font-display text-[clamp(1.7rem,4.6vw,3.4rem)] leading-[0.95] font-semibold uppercase">
                Your vessel,
                <span className="block text-silver-gradient">our responsibility.</span>
              </p>
            </StaggerItem>
            <StaggerItem className="lg:pt-16">
              <p className="font-display text-[clamp(1.7rem,4.6vw,3.4rem)] leading-[0.95] font-semibold uppercase">
                Your interests,
                <span className="block text-silver-gradient">our priority.</span>
              </p>
            </StaggerItem>
          </Stagger>
          <Reveal className="mt-8 flex items-center gap-6 md:mt-7">
            <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-silver to-transparent" />
            <p className="font-label text-sm font-semibold tracking-[0.5em] text-silver uppercase md:text-base">
              {company.tagline}.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CONTACT CTA */}
      <CTASection
        eyebrow="Get in touch"
        title="Let’s discuss your next port call."
        text="Connect with our team for reliable ship agency and maritime support across Indian ports."
        image="/images/capesize-tugs.jpg"
        alt="Large red-hulled merchant ship attended by tugs at sea"
      />
    </>
  )
}
