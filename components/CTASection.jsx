import Image from 'next/image'
import { Phone } from 'lucide-react'
import { Button, Eyebrow } from './ui'
import { Parallax } from './Parallax'
import { Reveal } from './Reveal'
import { company } from '@/lib/site'

export function CTASection({
  eyebrow = 'Let’s talk port calls',
  title = 'Looking for a Reliable Ship Agency Partner in India?',
  text = 'Connect with our team for professional ship agency and maritime assistance.',
  image = '/images/port-twilight.jpg',
  alt = 'Container vessel alongside illuminated cranes at twilight',
  titleClassName = 'uppercase',
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-12 text-white md:py-16 lg:py-24">
      <Parallax className="absolute -z-20" amount={16}>
        <Image src={image} alt={alt} fill quality={85} sizes="100vw" className="object-cover" />
      </Parallax>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-navy/80 to-navy/30"
      />
      <div className="shell">
        <Reveal className="max-w-3xl">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h2
            className={`mt-6 font-display text-[clamp(1.6rem,4.4vw,3.1rem)] leading-[1] font-semibold text-balance ${titleClassName}`}
          >
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-[clamp(0.9rem,1.3vw,1.0625rem)] text-white/80">{text}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact">Contact Our Team</Button>
            <a
              href={company.phoneHref}
              className="inline-flex min-h-13 items-center justify-center gap-3 border border-white/40 px-6 font-label text-sm font-semibold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              <Phone className="size-4" /> Call {company.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
