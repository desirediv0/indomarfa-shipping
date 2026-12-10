import { Button } from '@/components/ui'

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center bg-navy px-6 pt-24 text-center text-white">
      <div>
        <p className="font-label tracking-[0.3em] text-silver uppercase">404 · Off course</p>
        <h1 className="mt-4 font-display text-[clamp(1.8rem,6vw,3rem)] font-semibold uppercase">
          This page has sailed.
        </h1>
        <div className="mt-8">
          <Button href="/">Back to Home</Button>
        </div>
      </div>
    </section>
  )
}
