import { ArrowUpRight, Clock4, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { ContactForm } from '@/components/ContactForm'
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal'
import { Eyebrow } from '@/components/ui'
import { company, mapsEmbed, mapsLink } from '@/lib/site'

export const metadata = {
  title: 'Contact Us',
  description:
    'Contact INDOMARFA Shipping India Private Limited for ship agency and maritime service enquiries. Call +91 95408 45559 or visit our office in Dwarka, New Delhi.',
  alternates: { canonical: '/contact' },
}

const cards = [
  {
    icon: Phone,
    label: 'Call our team',
    value: company.phoneDisplay,
    href: company.phoneHref,
    cta: 'Call now',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: company.phoneDisplay,
    href: company.whatsappHref,
    cta: 'Start chat',
    external: true,
  },
  {
    icon: MapPin,
    label: 'Office address',
    value: company.addressOneLine,
    href: mapsLink,
    cta: 'Open in Maps',
    external: true,
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact Us"
        eyebrow="Get in touch"
        title="Let’s Connect for Your Next Port Call"
        subtitle={`Get in touch with ${company.name} for ship agency and maritime service enquiries.`}
        image="/images/harbor-sunset.jpg"
        alt="Cargo ship moored in harbour at sunset"
      />

      <section className="relative z-10 -mt-10 pb-10">
        <Stagger className="shell grid gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <StaggerItem key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full flex-col bg-white p-7 shadow-[0_25px_60px_-30px_rgba(6,19,29,0.45)] transition-all duration-500 hover:-translate-y-1 hover:bg-navy md:p-8"
              >
                <span className="grid size-12 place-items-center bg-navy text-silver transition-colors group-hover:text-navy group-hover:bg-silver-sheen">
                  <c.icon className="size-5" />
                </span>
                <p className="mt-6 font-label text-xs font-semibold tracking-[0.26em] text-ocean uppercase group-hover:text-silver">
                  {c.label}
                </p>
                <p className="mt-2 flex-1 font-display text-lg leading-snug font-semibold text-navy group-hover:text-white">
                  {c.value}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-label text-sm font-semibold tracking-[0.18em] text-navy uppercase group-hover:text-silver">
                  {c.cta}{' '}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="py-10 md:py-14 lg:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-8 lg:gap-12">
          <Reveal className="bg-white p-5 sm:p-8 md:p-10">
            <Eyebrow>Enquiry form</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(1.4rem,2.8vw,2.1rem)] leading-[1.05] font-semibold uppercase">
              Tell us about your port call
            </h2>
            <p className="mt-3 mb-10 text-muted">
              Share your vessel and service requirements — we’ll respond as soon as possible.
            </p>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="relative overflow-hidden bg-navy grain p-8 text-white md:p-10">
              <p className="font-label text-xs font-semibold tracking-[0.3em] text-silver uppercase">
                Company
              </p>
              <p className="mt-3 font-display text-2xl leading-snug font-semibold">
                {company.name}
              </p>
              <address className="mt-6 space-y-1 leading-relaxed text-silver/80 not-italic">
                {company.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <div className="mt-6 flex flex-col gap-3 border-t border-silver/15 pt-6 text-sm">
                <a href={company.phoneHref} className="flex items-center gap-3 hover:text-silver">
                  <Phone className="size-4 text-silver" /> {company.phoneDisplay}
                </a>
                <p className="flex items-center gap-3 text-silver/80">
                  <Clock4 className="size-4 text-silver" /> Operational assistance aligned with
                  vessel schedules
                </p>
              </div>
            </div>
            <div className="relative min-h-80 flex-1 overflow-hidden border border-navy/10 bg-silver-light">
              <iframe
                title="Map showing INDOMARFA office in Sector-7, Dwarka, New Delhi"
                src={mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full grayscale-[0.4]"
              />
            </div>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start font-label text-sm font-semibold tracking-[0.18em] text-ocean uppercase hover:text-navy"
            >
              Get directions <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
