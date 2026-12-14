import { MessageCircle, Phone } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { CareerForm } from '@/components/CareerForm'
import { Reveal } from '@/components/Reveal'
import { Eyebrow, Heading } from '@/components/ui'
import { careerAreas } from '@/lib/careers'
import { company } from '@/lib/site'

export const metadata = {
  title: 'Careers',
  description:
    'Careers at INDOMARFA Shipping India — port operations, documentation, ship broking, accounts and business development roles across Indian ports. Share your profile with our team.',
  alternates: { canonical: '/careers' },
}

const areas = careerAreas.filter((a) => a !== 'Other')

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumb="Careers"
        eyebrow="Careers at INDOMARFA"
        title="Build Your Career in Maritime Services"
        subtitle="Join an independent ship agency and ship broking team supporting vessels, principals and cargo interests across Indian ports."
        image="/images/bulker-deck-sunset.jpg"
        alt="View from a bulk carrier’s deck towards a vessel at anchor at sunset"
      />

      <section id="apply" className="scroll-mt-24 bg-soft py-10 md:py-14 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Join our team</Eyebrow>
            <Heading className="mt-5">Work where every port call counts.</Heading>
            <p className="mt-5 text-[clamp(0.9rem,1.3vw,1.0625rem)] leading-relaxed text-muted">
              We look for dependable, detail-minded people — freshers and experienced professionals
              alike. Share your profile and we will be in touch when a suitable role opens.
            </p>

            <p className="mt-8 font-label text-xs font-semibold tracking-[0.3em] text-ocean uppercase">
              Areas we recruit for
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {areas.map((a) => (
                <li
                  key={a}
                  className="border border-navy/15 bg-white px-3 py-1.5 text-sm text-navy/85"
                >
                  {a}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-navy/10 pt-6 text-sm">
              <a
                href={company.phoneHref}
                className="flex items-center gap-2 font-semibold text-navy hover:text-ocean"
              >
                <Phone className="size-4 text-ocean" /> {company.phoneDisplay}
              </a>
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-semibold text-navy hover:text-ocean"
              >
                <MessageCircle className="size-4 text-ocean" /> WhatsApp our team
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="bg-white p-5 sm:p-8 md:p-10">
            <h2 className="mb-8 font-display text-[clamp(1.4rem,2.8vw,2.1rem)] leading-[1.05] font-semibold uppercase">
              Share your profile
            </h2>
            <CareerForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
