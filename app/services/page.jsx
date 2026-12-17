import Image from 'next/image'
import { ClipboardList, FileSignature, Radio, Ship } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { ServiceBlock } from '@/components/ServiceBlock'
import { serviceIcons } from '@/components/ServiceCards'
import { CTASection } from '@/components/CTASection'
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal'
import { Eyebrow } from '@/components/ui'
import { services } from '@/lib/site'

export const metadata = {
  title: 'Our Services',
  description:
    'Husbandry agency, port agency, cargo agency, documentation & regulatory compliance and dry bulk ship broking services for vessels and cargo interests at Indian ports.',
  alternates: { canonical: '/services' },
}

const flow = [
  {
    icon: ClipboardList,
    title: 'Appointment & Pre-arrival',
    text: 'Appointment confirmed, call planned, pre-arrival documents filed.',
  },
  {
    icon: Ship,
    title: 'Arrival & Berthing',
    text: 'Pilotage, tugs, berth and inward clearance coordinated.',
  },
  {
    icon: Radio,
    title: 'Operations & Updates',
    text: 'Cargo and husbandry needs attended, principals updated daily.',
  },
  {
    icon: FileSignature,
    title: 'Sailing & Final Records',
    text: 'Outward clearance, SOF, time sheets and final PDA delivered.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Our Services"
        eyebrow="What we do"
        title="Our Maritime Services"
        subtitle="Comprehensive ship agency, port support and dry bulk ship broking — from fixture to sailing."
        image="/images/bulkers-berth-aerial.jpg"
        alt="Aerial view of bulk carriers loading alongside a jetty at dawn"
      >
        <div className="mt-7 flex flex-wrap gap-2">
          {services.map((s) => {
            const Icon = serviceIcons[s.id]
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-4 py-2.5 text-sm backdrop-blur-md transition-colors hover:border-silver hover:bg-white/15"
              >
                <Icon className="size-4 text-silver" /> {s.title.replace(' Services', '')}
              </a>
            )
          })}
        </div>
      </PageHero>

      {/* Port call flow */}
      <section className="bg-soft py-10 md:py-14 lg:py-20">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <Eyebrow>How a port call runs</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(1.5rem,4vw,2.875rem)] leading-[1] font-semibold text-balance uppercase">
              One accountable agent across the entire call.
            </h2>
          </Reveal>
          <Stagger className="relative mt-8 grid gap-8 sm:grid-cols-2 md:mt-10 lg:grid-cols-4">
            <span
              aria-hidden
              className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-ocean/0 via-ocean/40 to-ocean/0 lg:block"
            />
            {flow.map((f, i) => (
              <StaggerItem key={f.title} className="relative">
                <span className="relative z-10 grid size-14 place-items-center bg-navy text-silver ring-8 ring-soft">
                  <f.icon className="size-6" strokeWidth={1.5} />
                </span>
                <p className="mt-6 font-label text-xs tracking-[0.3em] text-ocean uppercase">
                  Step {i + 1}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-left text-sm leading-relaxed text-muted">{f.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {services.map((s, i) => (
        <ServiceBlock key={s.id} service={s} index={i} />
      ))}

      <section className="relative isolate overflow-hidden bg-silver-light py-8 md:py-12">
        <div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-2xl font-display text-[clamp(1.15rem,2.4vw,1.75rem)] leading-snug font-semibold text-navy">
            Need a tailored scope for a specific vessel or port? We’ll shape the service around your
            call.
          </p>
          <div className="relative h-20 w-40 shrink-0 overflow-hidden">
            <Image
              src="/images/tanker-top-green.jpg"
              alt=""
              fill
              sizes="160px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Appoint INDOMARFA"
        title="Planning a call at an Indian port?"
        text="Share your vessel details and port of call — our team will respond with the support you need."
        image="/images/bulker-sunset.jpg"
        alt="Geared bulk carrier at sea in the evening light"
      />
    </>
  )
}
