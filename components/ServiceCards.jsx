import Image from 'next/image'
import Link from 'next/link'
import { Anchor, ArrowUpRight, FileCheck2, Container, Handshake, Ship } from 'lucide-react'
import { Stagger, StaggerItem } from './Reveal'
import { services } from '@/lib/site'

export const serviceIcons = {
  husbandry: Anchor,
  'port-agency': Ship,
  'cargo-agency': Container,
  documentation: FileCheck2,
  'ship-broking': Handshake,
}

export function ServiceCards() {
  return (
    <Stagger className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {services.map((s) => {
        const Icon = serviceIcons[s.id]
        return (
          <StaggerItem key={s.id}>
            <Link
              href={`/services#${s.id}`}
              className="group relative flex h-[22rem] flex-col justify-end overflow-hidden border border-silver/20 bg-navy p-7 text-white transition-all duration-500 ease-premium hover:-translate-y-1.5 hover:border-silver/60 hover:shadow-[0_30px_60px_-25px_rgba(6,19,29,0.7)] sm:h-[26rem]"
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                className="object-cover transition-transform duration-[1.2s] ease-premium group-hover:scale-110"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink via-navy/75 to-navy/10 transition-opacity duration-500 group-hover:from-ink group-hover:via-navy/85"
              />
              <span className="absolute top-6 left-7 font-label text-sm tracking-[0.3em] text-silver/80">
                {s.number}
              </span>
              <span className="absolute top-5 right-5 grid size-11 place-items-center border border-white/30 bg-white/5 backdrop-blur-sm transition-all duration-500 group-hover:rotate-45 group-hover:bg-silver group-hover:text-navy">
                <ArrowUpRight className="size-5" />
              </span>
              <div className="relative">
                <span className="grid size-12 place-items-center text-navy bg-silver-sheen">
                  <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-display text-2xl leading-tight font-semibold">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-label text-xs font-semibold tracking-[0.22em] text-silver uppercase">
                  Learn more
                  <span className="h-px w-6 bg-silver transition-all duration-500 group-hover:w-12" />
                </span>
              </div>
            </Link>
          </StaggerItem>
        )
      })}
    </Stagger>
  )
}
