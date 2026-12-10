import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PortCard({ port, index, east }) {
  return (
    <article className="group relative aspect-[4/3] overflow-hidden bg-navy text-white sm:aspect-[3/4]">
      <Image
        src={port.image}
        alt={`Representative maritime image for ${port.name}`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-[1.4s] ease-premium group-hover:scale-110"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent"
      />
      <span
        aria-hidden
        className={cn(
          'absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100',
          east ? 'bg-[#8fb3c2]' : 'bg-silver',
        )}
      />
      <div className="absolute top-5 left-5 font-label text-sm tracking-[0.3em] text-white/70">
        {String(index + 1).padStart(2, '0')}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <span
          className={cn(
            'inline-flex items-center gap-2 font-label text-xs font-semibold tracking-[0.25em] uppercase',
            east ? 'text-[#a9c7d3]' : 'text-silver',
          )}
        >
          <MapPin className="size-3.5" /> {port.place}
        </span>
        <h3 className="mt-3 font-display text-2xl leading-tight font-semibold md:text-[1.7rem]">
          {port.name}
        </h3>
        <div className="mt-4 h-px w-10 bg-white/40 transition-all duration-500 group-hover:w-24" />
      </div>
    </article>
  )
}
