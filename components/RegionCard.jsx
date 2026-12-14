import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

export function RegionCard({ region, index, east }) {
  const n = region.ports.length
  return (
    <article className="group overflow-hidden bg-white shadow-[0_25px_60px_-35px_rgba(6,19,29,0.45)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-navy text-white">
        <Image
          src={region.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1.4s] ease-premium group-hover:scale-110"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent"
        />
        <span
          aria-hidden
          className={cn(
            'absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100',
            east ? 'bg-[#8fb3c2]' : 'bg-silver',
          )}
        />
        <div className="absolute inset-x-5 top-5 flex justify-between font-label text-sm tracking-[0.3em] text-white/75">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span className="text-xs tracking-[0.22em] uppercase">
            {n} {n === 1 ? 'port' : 'ports'}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-6">
          <span
            className={cn(
              'inline-flex items-center gap-2 font-label text-xs font-semibold tracking-[0.25em] uppercase',
              east ? 'text-[#a9c7d3]' : 'text-silver',
            )}
          >
            <MapPin className="size-3.5" /> {region.area}
          </span>
          <h3 className="mt-2 font-display text-2xl leading-tight font-semibold md:text-[1.7rem]">
            {region.name}
          </h3>
        </div>
      </div>
      <ul className="divide-y divide-navy/10 px-6 py-1.5">
        {region.ports.map((p) => (
          <li key={p.name} className="flex items-baseline justify-between gap-4 py-3">
            <span className="font-display text-lg font-medium text-navy">{p.name}</span>
            <span className="text-right text-xs leading-snug text-muted">
              {p.official && <span className="block text-navy/75">{p.official}</span>}
              {p.place}
            </span>
          </li>
        ))}
      </ul>
    </article>
  )
}
