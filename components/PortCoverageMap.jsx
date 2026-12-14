import { PortExplorer } from './PortExplorer'

export function PortCoverageMap() {
  return (
    <section className="relative overflow-hidden bg-navy py-10 text-white md:py-14 lg:py-20">
      <div aria-hidden className="absolute inset-0 grain" />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/3 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ocean/30 blur-3xl"
      />
      <div className="relative shell">
        <PortExplorer />
        <p className="mt-8 text-xs leading-relaxed text-silver/50">
          Stylised coastline for illustration; port positions are plotted from their actual
          coordinates. Gujarat is shown enlarged in the inset.
        </p>
      </div>
    </section>
  )
}
