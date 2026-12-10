import Link from 'next/link'
import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Logo } from './Logo'
import { company, mapsLink, navItems, services } from '@/lib/site'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute inset-0 grain opacity-60" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-ocean/25 blur-3xl"
      />

      <div className="relative shell border-b border-silver/10 py-10 text-center md:py-14">
        <p className="text-silver-gradient font-display text-[clamp(1.35rem,3.6vw,2.75rem)] font-semibold text-balance">
          Your Vessel, Our Responsibility.
          <br />
          Your Interests, Our Priority.
        </p>
      </div>

      <div className="relative shell grid gap-8 py-10 sm:grid-cols-2 md:gap-10 md:py-14 lg:grid-cols-[1.4fr_0.8fr_1fr_1.3fr] lg:gap-10">
        <div>
          <Logo variant="stacked" className="items-start" />
          <p className="mt-6 font-label text-sm font-semibold tracking-[0.18em] text-white uppercase">
            {company.name}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver/70">
            An independent ship agency providing professional vessel attendance, port-call
            coordination and maritime documentation support for principals calling at Indian ports.
          </p>
        </div>

        <FooterCol title="Quick Links">
          {navItems.map((n) => (
            <FooterLink key={n.href} href={n.href}>
              {n.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Our Services">
          {services.map((s) => (
            <FooterLink key={s.id} href={`/services#${s.id}`}>
              {s.title.replace(' Services', '')}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Contact">
          <a
            href={company.phoneHref}
            className="group flex items-start gap-3 text-silver/80 transition-colors hover:text-white"
          >
            <Phone className="mt-0.5 size-4 shrink-0 text-silver" /> {company.phoneDisplay}
          </a>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-silver/80 transition-colors hover:text-white"
          >
            <MessageCircle className="mt-0.5 size-4 shrink-0 text-silver" /> WhatsApp our team
          </a>
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-silver/80 transition-colors hover:text-white"
          >
            <MapPin className="mt-0.5 size-4 shrink-0 text-silver" />
            <span>
              {company.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </span>
          </a>
        </FooterCol>
      </div>

      <div className="relative border-t border-silver/10">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-silver/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
            <span className="font-label tracking-[0.3em] uppercase">Progress with Quality</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }) {
  return (
    <div>
      <h2 className="font-label text-sm font-semibold tracking-[0.24em] text-silver uppercase">
        {title}
      </h2>
      <div className="mt-6 flex flex-col gap-3.5 text-sm">{children}</div>
    </div>
  )
}

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-silver/80 transition-colors hover:text-white"
    >
      {children}
      <ArrowUpRight className="size-3.5 opacity-0 transition-all group-hover:opacity-100" />
    </Link>
  )
}
