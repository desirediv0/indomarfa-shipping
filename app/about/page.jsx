import Image from 'next/image'
import {
  BadgeCheck,
  Check,
  Clock4,
  Eye,
  Gauge,
  LockKeyhole,
  MessagesSquare,
  PiggyBank,
  ShieldCheck,
  Target,
} from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { Values } from '@/components/Values'
import { CTASection } from '@/components/CTASection'
import { Parallax } from '@/components/Parallax'
import { ImageReveal, Reveal, Stagger, StaggerItem } from '@/components/Reveal'
import { Eyebrow, Heading } from '@/components/ui'

export const metadata = {
  title: 'About Us',
  description:
    'About INDOMARFA Shipping India Private Limited — an independent ship agency in India built on integrity, independence and reliability, serving shipowners, charterers and operators at Indian ports.',
  alternates: { canonical: '/about' },
}

const body = 'text-[clamp(0.9rem,1.3vw,1.0625rem)] leading-relaxed'

const capabilities = [
  'Enter into ship agency appointments directly with shipowners, charterers, ship managers and vessel operators.',
  'Undertake vessel agency assignments under our own company name.',
  'Issue and manage relevant agency correspondence and documentation.',
  'Coordinate directly with port authorities, customs, immigration authorities, terminal operators and other statutory bodies.',
  'Arrange and supervise vessel-related services through approved and authorised service providers.',
  'Prepare and manage port call documentation, disbursement accounts and other commercial records.',
  'Maintain independent financial, administrative and operational accountability.',
  'Develop long-term business relationships with domestic and international shipping companies.',
]

const commitments = [
  {
    icon: Gauge,
    title: 'Operational Efficiency',
    text: 'Minimising avoidable delays through advance planning and proactive coordination.',
  },
  {
    icon: MessagesSquare,
    title: 'Transparency',
    text: 'Maintaining clear communication and accurate reporting throughout the vessel’s stay.',
  },
  {
    icon: PiggyBank,
    title: 'Cost Control',
    text: 'Ensuring proper monitoring of port expenses and service-related costs.',
  },
  {
    icon: BadgeCheck,
    title: 'Regulatory Compliance',
    text: 'Following applicable statutory requirements and port regulations.',
  },
  {
    icon: ShieldCheck,
    title: 'Accountability',
    text: 'Taking responsibility for the agency functions entrusted to us.',
  },
  {
    icon: LockKeyhole,
    title: 'Confidentiality',
    text: 'Protecting commercial, operational and contractual information belonging to our principals.',
  },
  {
    icon: Clock4,
    title: '24/7 Availability',
    text: 'Providing operational assistance and coordination whenever required by vessel schedules.',
  },
]

const hsse = [
  'Indian maritime legislation and regulations.',
  'Port authority rules and operational procedures.',
  'Customs and immigration requirements.',
  'International maritime safety standards, where applicable.',
  'Environmental protection and pollution prevention requirements.',
  'Port facility security and access-control procedures.',
]

const strengths = [
  'Independent legal corporate identity.',
  'Own company registrations and applicable ship agency licences/permissions.',
  'Direct agency appointment capability, subject to relevant port requirements.',
  'Professional understanding of Indian port operations.',
  'Comprehensive husbandry and port agency services.',
  'Strong coordination with maritime stakeholders.',
  'Transparent financial and operational reporting.',
  'Principal-oriented service approach.',
  'Flexible and cost-effective agency solutions.',
  'Commitment to long-term relationships with international shipping organisations.',
]

const whyChoose = [
  'A direct and accountable agency relationship.',
  'Professional vessel attendance and port call management.',
  'Efficient coordination with port and government authorities.',
  'Comprehensive husbandry and crew assistance.',
  'Transparent port expense management.',
  'Timely operational updates and reporting.',
  'Dedicated support throughout the vessel’s port stay.',
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        eyebrow="Independent Ship Agency & Maritime Services"
        title="About INDOMARFA"
        subtitle="An independent ship agency company in India — a dependable representative of vessel principals at Indian ports."
        image="/images/bulker-mountains.jpg"
        alt="Large bulk carrier at anchor beneath snow-capped mountains"
      />

      {/* 1. About us */}
      <section className="bg-soft py-10 md:py-14 lg:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[0.9fr_1.2fr] lg:gap-14">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <Heading className="mt-5">A dependable representative of vessel principals.</Heading>
          </Reveal>
          <Reveal delay={0.1} className={`space-y-4 text-muted ${body}`}>
            <p>
              <strong className="font-semibold text-navy">
                INDOMARFA SHIPPING INDIA PRIVATE LIMITED
              </strong>{' '}
              is an independent ship agency company, legally established and operating as a separate
              business entity in India, holding the requisite registrations, licences, permissions
              and authorisations to undertake ship agency services at Indian ports, subject to
              applicable port-specific requirements and regulations.
            </p>
            <p>
              The company is committed to delivering comprehensive, reliable and professional ship
              agency services to shipowners, ship managers, charterers, operators, commercial
              shipping organisations and other stakeholders in the maritime industry.
            </p>
            <p>
              With a strong understanding of the Indian maritime sector, port operations, regulatory
              procedures and shipping documentation, INDOMARFA acts as a dependable representative
              of vessel principals, ensuring the smooth coordination and efficient handling of
              vessels during their port calls.
            </p>
            <p>
              As an independent ship agency, the company operates in its own name and under its own
              corporate identity, maintaining its own business registrations, statutory compliance
              framework and applicable licensing arrangements. This independent status enables us to
              establish direct commercial relationships with principals and provide ship agency
              services with accountability, transparency and operational responsibility.
            </p>
            <p className="border-l-2 border-ocean pl-4 text-navy">
              Our objective is to become a trusted maritime partner by providing efficient vessel
              attendance, cost-effective port call management and seamless coordination between
              vessels, port authorities, government agencies, service providers and other maritime
              stakeholders.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. Identity */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
          <ImageReveal className="relative min-h-[16rem] sm:min-h-[22rem] lg:min-h-full">
            <Image
              src="/images/bulker-fog.jpg"
              alt="Bulk carrier emerging from low sea fog, seen from the air"
              fill
              quality={85}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </ImageReveal>
          <div className="grain px-5 py-10 sm:px-10 md:py-14 lg:px-14 lg:py-20">
            <Reveal>
              <Eyebrow light>Our identity</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.5rem,4vw,2.875rem)] leading-[1] font-semibold text-balance uppercase">
                Our identity as an independent ship agency
              </h2>
              <p className={`mt-5 text-silver/80 ${body}`}>
                INDOMARFA functions as an independent ship agency business and is not merely a
                representative office, branch, franchise or operating division of another shipping
                or logistics organisation. The company possesses its own legal identity and operates
                under its own corporate name, with the necessary registrations and applicable
                authorisations to conduct ship agency activities in accordance with Indian maritime
                laws, regulations and port-specific requirements.
              </p>
              <p className="mt-6 font-label text-sm font-semibold tracking-[0.24em] text-silver uppercase">
                Our independent structure enables us to
              </p>
            </Reveal>
            <Stagger as="ul" className="mt-4 grid gap-x-6 sm:grid-cols-2" gap={0.05}>
              {capabilities.map((c) => (
                <StaggerItem
                  as="li"
                  key={c}
                  className="flex gap-3 border-b border-silver/15 py-3 text-sm leading-relaxed text-white/85"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-silver" /> {c}
                </StaggerItem>
              ))}
            </Stagger>
            <p className="mt-6 text-sm leading-relaxed text-silver/70 italic">
              We believe that an independent ship agency must be built on professional integrity,
              regulatory compliance, operational competence and the confidence of its principals.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Philosophy */}
      <section className="bg-navy py-10 text-white md:py-14 lg:py-20">
        <div className="shell">
          <div className="mb-8 grid items-end gap-5 md:mb-10 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <Eyebrow light>Our business philosophy</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.5rem,4vw,2.875rem)] leading-[1] font-semibold text-balance uppercase">
                More than arrivals and departures.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={`text-silver/80 ${body}`}>
                A professional ship agent represents the interests of the principal at the port and
                serves as the connecting link between the vessel, port authorities, government
                departments, terminal operators, service providers and commercial stakeholders.
              </p>
            </Reveal>
          </div>
          <Values />
        </div>
      </section>

      {/* 5. Commitments */}
      <section className="bg-white py-10 md:py-14 lg:py-20">
        <div className="shell">
          <div className="mb-8 grid items-end gap-5 md:mb-10 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <Eyebrow>Our commitment to shipowners &amp; principals</Eyebrow>
              <Heading className="mt-5">Safeguarding the interests of our principals.</Heading>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={`text-muted ${body}`}>
                Every vessel call involves considerable commercial commitments, operational
                deadlines and coordination requirements. Our role is to ensure that all aspects of
                the port call are handled professionally, efficiently and transparently.
              </p>
            </Reveal>
          </div>
          <Stagger
            className="grid border-t border-l border-navy/12 sm:grid-cols-2 lg:grid-cols-4"
            gap={0.06}
          >
            {commitments.map((c) => (
              <StaggerItem
                key={c.title}
                className="group border-r border-b border-navy/12 p-5 transition-colors duration-500 hover:bg-navy md:p-7"
              >
                <c.icon
                  className="size-7 text-ocean transition-colors group-hover:text-silver"
                  strokeWidth={1.4}
                />
                <h3 className="mt-5 font-display text-[clamp(1.05rem,1.6vw,1.25rem)] font-semibold tracking-wide text-navy uppercase transition-colors group-hover:text-white">
                  {c.title}
                </h3>
                <p className="mt-2 text-left text-sm leading-relaxed text-muted transition-colors group-hover:text-silver/75">
                  {c.text}
                </p>
              </StaggerItem>
            ))}
            <StaggerItem className="flex items-center border-r border-b border-navy/12 bg-silver-light p-5 md:p-7">
              <p className="font-display text-[clamp(1.1rem,1.8vw,1.4rem)] leading-snug font-semibold text-navy uppercase">
                Your vessel, our responsibility. Your interests, our priority.
              </p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* 9-10. Vision & Mission */}
      <section className="bg-soft py-10 md:py-14 lg:py-20">
        <div className="shell grid gap-5 lg:grid-cols-2">
          {[
            {
              icon: Eye,
              label: 'Our Vision',
              text: 'To establish INDOMARFA as a recognised and trusted independent ship agency in India, providing professional maritime representation and comprehensive port agency solutions to domestic and international shipping companies.',
              more: 'We aspire to build a strong reputation based on service quality, operational excellence, regulatory compliance and long-term business relationships.',
            },
            {
              icon: Target,
              label: 'Our Mission',
              text: 'To deliver dependable, transparent and efficient ship agency services at Indian ports while protecting the commercial and operational interests of our principals.',
              more: 'We aim to simplify port operations, facilitate seamless vessel calls and provide our customers with a reliable local maritime partner in India.',
            },
          ].map((b, i) => (
            <Reveal
              key={b.label}
              delay={i * 0.1}
              className="group relative overflow-hidden border border-navy/10 bg-white p-6 transition-colors duration-500 hover:bg-navy sm:p-8 md:p-10"
            >
              <b.icon
                className="size-9 text-ocean transition-colors duration-500 group-hover:text-silver"
                strokeWidth={1.3}
              />
              <p className="mt-5 font-label text-sm font-semibold tracking-[0.3em] text-ocean uppercase transition-colors duration-500 group-hover:text-silver">
                {b.label}
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.15rem,2vw,1.6rem)] leading-snug font-semibold text-navy transition-colors duration-500 group-hover:text-white">
                {b.text}
              </h3>
              <p className="mt-4 leading-relaxed text-muted transition-colors duration-500 group-hover:text-silver/80">
                {b.more}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. HSSE */}
      <section className="relative isolate overflow-hidden py-10 text-white md:py-14 lg:py-20">
        <Parallax className="absolute -z-20" amount={18}>
          <Image
            src="/images/chemical-tanker.jpg"
            alt="Chemical tanker at anchor in open water"
            fill
            quality={85}
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-navy/90 to-navy/75"
        />
        <div className="shell grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <Reveal>
            <Eyebrow light>HSSE</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(1.5rem,4vw,2.875rem)] leading-[1] font-semibold text-balance uppercase">
              Health, Safety, Security &amp; Environmental Responsibility
            </h2>
            <p className={`mt-5 text-silver/80 ${body}`}>
              Safety and regulatory compliance are integral to our operational approach. We
              recognise the importance of maintaining high standards of health, safety, security and
              environmental responsibility across maritime operations.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-silver/70">
              We also coordinate with authorised service providers to ensure that vessel-related
              activities are carried out responsibly and in accordance with applicable requirements.
            </p>
          </Reveal>
          <Reveal
            delay={0.1}
            className="border border-white/15 bg-white/5 p-5 backdrop-blur-md md:p-7"
          >
            <p className="font-label text-sm font-semibold tracking-[0.24em] text-silver uppercase">
              We endeavour to align our agency activities with applicable
            </p>
            <ul className="mt-4">
              {hsse.map((h) => (
                <li
                  key={h}
                  className="flex gap-3 border-b border-white/10 py-3 text-sm leading-relaxed text-white/85 last:border-0"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-silver" /> {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 8. Strengths */}
      <section className="bg-white py-10 md:py-14 lg:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[0.85fr_1.3fr] lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow>Our competitive strengths</Eyebrow>
              <Heading className="mt-5">The strengths behind every call.</Heading>
            </Reveal>
            <ImageReveal className="relative mt-8 hidden aspect-[4/3] overflow-hidden bg-navy lg:block">
              <Image
                src="/images/tanker-deck-rainbow.jpg"
                alt="View along a crude tanker’s deck towards the bow, with a rainbow"
                fill
                quality={85}
                sizes="35vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>
          <Stagger
            as="ol"
            className="grid self-start border-t border-navy/12 sm:grid-cols-2 sm:gap-x-8"
            gap={0.05}
          >
            {strengths.map((s, i) => (
              <StaggerItem
                as="li"
                key={s}
                className="group flex items-start gap-4 border-b border-navy/12 py-4"
              >
                <span className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-none font-semibold text-navy/15 transition-colors group-hover:text-ocean">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="pt-0.5 font-medium text-navy">{s}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 11. Why choose */}
      <section className="bg-silver-light/60 py-10 md:py-14 lg:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <Reveal>
            <Eyebrow>Why choose us?</Eyebrow>
            <Heading className="mt-5">The right ship agent is an important decision.</Heading>
            <p className={`mt-5 text-muted ${body}`}>
              At INDOMARFA, we offer the advantage of an independently established ship agency
              business with its own corporate identity and applicable regulatory authorisations.
            </p>
            <blockquote className="mt-6 border-l-2 border-ocean pl-5 font-display text-[clamp(1.15rem,2vw,1.5rem)] leading-snug font-semibold text-navy uppercase">
              “Our approach is simple: your vessel, our responsibility; your interests, our
              priority.”
            </blockquote>
          </Reveal>
          <Reveal delay={0.1} className="bg-white p-5 md:p-8">
            <p className="font-label text-sm font-semibold tracking-[0.24em] text-ocean uppercase">
              We are committed to providing our principals with
            </p>
            <ul className="mt-4">
              {whyChoose.map((w) => (
                <li
                  key={w}
                  className="flex gap-3 border-b border-navy/10 py-3 text-navy/85 last:border-0"
                >
                  <Check className="mt-1 size-4 shrink-0 text-ocean" /> {w}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Appoint INDOMARFA"
        title="Your reliable local maritime partner in India."
        text="Talk to our team about your next port call."
        image="/images/bulker-deep-blue.jpg"
        alt="Bulk carrier at sea, seen from the air"
      />
    </>
  )
}
