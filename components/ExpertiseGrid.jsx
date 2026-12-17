import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { serviceIcons } from './ServiceCards'
import { Stagger, StaggerItem } from './Reveal'
import { cn } from '@/lib/utils'

const items = [
  {
    id: 'husbandry',
    title: 'Husbandry Agency',
    text: 'Crew assistance, vessel supplies, medical coordination, fresh water, bunkers and other husbandry requirements.',
    more: ['Crew change', 'Provisions & stores', 'Cash-to-master*'],
  },
  {
    id: 'port-agency',
    title: 'Port Agency',
    text: 'Vessel arrival, berthing, port coordination, cargo monitoring and departure formalities.',
    more: ['Pre-arrival notices', 'Berthing', 'Daily updates'],
  },
  {
    id: 'cargo-agency',
    title: 'Cargo Agency',
    text: 'Agency coordination for bulk, container, tanker, breakbulk and project cargo vessels.',
    more: ['Shippers & receivers', 'Stevedores', 'Surveyors'],
  },
  {
    id: 'documentation',
    title: 'Documentation & Compliance',
    text: 'Vessel documentation, customs coordination, immigration and port clearance support.',
    more: ['SOF & NOR', 'Manifests', 'Port D/A'],
  },
  {
    id: 'ship-broking',
    title: 'Ship Broking',
    text: 'Dry bulk shipbroking and cargo broking — matching cargo requirements with suitable vessel availability.',
    more: ['Vessel sourcing', 'Cargo employment', 'Freight negotiation'],
  },
]

export function ExpertiseGrid() {
  return (
    <Stagger
      className="grid border-t border-l border-silver/20 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5"
      gap={0.1}
    >
      {items.map((s, i) => {
        const Icon = serviceIcons[s.id]
        return (
          <StaggerItem
            key={s.id}
            className={cn(
              'border-r border-b border-silver/20 xl:col-span-1',
              // 2 cols: last card spans the row · lg: 3 + 2 · xl: 5 across
              i === items.length - 1 && 'sm:col-span-2',
              i < 3 ? 'lg:col-span-2' : 'lg:col-span-3',
            )}
          >
            <Link
              href={`/services#${s.id}`}
              className="group relative flex h-full min-h-[18rem] flex-col overflow-hidden p-6 transition-colors duration-500 hover:bg-silver-light md:min-h-[20rem] md:p-8"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-700 bg-silver-sheen group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between">
                <span className="font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-semibold text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_#c5d0d0] group-hover:text-navy group-hover:[-webkit-text-stroke:0]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Icon
                  className="size-8 text-silver transition-colors duration-500 group-hover:text-ocean"
                  strokeWidth={1.3}
                />
              </div>
              <h3 className="mt-8 font-display text-[clamp(1.25rem,2vw,1.5rem)] leading-tight font-semibold tracking-wide text-white uppercase transition-colors duration-500 group-hover:text-navy md:mt-10">
                {s.title}
              </h3>
              <p className="mt-4 text-left text-[0.95rem] leading-relaxed text-silver/75 transition-colors duration-500 group-hover:text-navy/75">
                {s.text}
              </p>
              <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                <ul className="flex flex-wrap gap-2 overflow-hidden">
                  {s.more.map((m) => (
                    <li
                      key={m}
                      className="mt-5 border border-navy/15 px-2.5 py-1 font-label text-xs tracking-[0.12em] text-navy uppercase"
                    >
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-label text-xs font-semibold tracking-[0.24em] text-silver uppercase group-hover:text-ocean">
                Read more{' '}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </StaggerItem>
        )
      })}
    </Stagger>
  )
}
