import { Compass, Scale, ShieldCheck } from 'lucide-react'
import { Stagger, StaggerItem } from './Reveal'

const values = [
  {
    title: 'Integrity',
    icon: Scale,
    text: 'Conducting every assignment with honesty, transparency and professional ethics.',
  },
  {
    title: 'Independence',
    icon: Compass,
    text: 'Maintaining our own corporate identity, commercial responsibility and operational accountability.',
  },
  {
    title: 'Reliability',
    icon: ShieldCheck,
    text: 'Delivering consistent service standards and ensuring that our principals can depend on us throughout every stage of a vessel’s port call.',
  },
]

export function Values() {
  return (
    <Stagger className="grid gap-px overflow-hidden border border-silver/15 bg-silver/15 md:grid-cols-3">
      {values.map((v) => (
        <StaggerItem
          key={v.title}
          className="group relative bg-navy p-6 transition-colors duration-500 hover:bg-navy-2 md:p-9"
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-silver to-transparent transition-transform duration-700 group-hover:scale-x-100"
          />
          <span className="grid size-16 place-items-center border border-silver/40 text-silver transition-all duration-500 group-hover:border-silver group-hover:text-navy group-hover:bg-silver-sheen">
            <v.icon className="size-7" strokeWidth={1.4} />
          </span>
          <h3 className="mt-6 text-silver-gradient font-display text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold tracking-[0.12em] uppercase">
            {v.title}
          </h3>
          <p className="mt-4 text-left leading-relaxed text-silver/75">{v.text}</p>
        </StaggerItem>
      ))}
    </Stagger>
  )
}
