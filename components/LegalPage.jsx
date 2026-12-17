import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { company } from '@/lib/site'

/** Compact, readable layout for legal documents (Privacy Policy, Terms). */
export function LegalPage({ title, updated, intro, sections }) {
  return (
    <>
      <section className="relative overflow-hidden bg-navy pt-32 pb-10 text-white md:pt-40 md:pb-14">
        <div aria-hidden className="absolute inset-0 grain" />
        <div className="relative shell">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-label text-xs tracking-[0.25em] text-silver/80 uppercase sm:text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="text-white">
                {title}
              </li>
            </ol>
          </nav>
          <h1 className="mt-5 font-display text-[clamp(1.9rem,6vw,4rem)] leading-[1] font-semibold uppercase">
            {title}
          </h1>
          {updated && (
            <p className="mt-4 font-label text-sm tracking-[0.2em] text-silver/70 uppercase">
              Last updated: {updated}
            </p>
          )}
        </div>
      </section>

      <section className="bg-soft py-10 md:py-14 lg:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-14">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28 border-l border-navy/12">
              {sections.map((s, i) => (
                <a
                  key={s.title}
                  href={`#s-${i + 1}`}
                  className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-ocean hover:text-navy"
                >
                  {i + 1}. {s.title}
                </a>
              ))}
            </nav>
          </aside>
          <article className="max-w-3xl bg-white p-5 sm:p-8 md:p-10">
            <p className="text-[clamp(0.95rem,1.3vw,1.0625rem)] leading-relaxed text-navy/85">
              {intro}
            </p>
            {sections.map((s, i) => (
              <section
                key={s.title}
                id={`s-${i + 1}`}
                className="mt-6 scroll-mt-28 border-t border-navy/10 pt-6"
              >
                <h2 className="font-display text-[clamp(1.15rem,2vw,1.45rem)] font-semibold tracking-wide text-navy uppercase">
                  {i + 1}. {s.title}
                </h2>
                <div className="mt-3 space-y-3 leading-relaxed text-muted [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-1.5">
                  {s.body}
                </div>
              </section>
            ))}
            <div className="mt-8 border-t border-navy/10 pt-6 text-sm leading-relaxed text-muted">
              <p className="font-semibold text-navy">{company.name}</p>
              <p className="text-left">{company.addressOneLine}</p>
              <p>
                Mobile:{' '}
                <a href={company.phoneHref} className="text-ocean underline">
                  {company.phoneDisplay}
                </a>
              </p>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
