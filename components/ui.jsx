import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const styles = {
  silver:
    'bg-silver-sheen text-navy shadow-[0_10px_30px_-12px_rgba(197,208,208,0.6)] hover:shadow-[0_16px_40px_-12px_rgba(197,208,208,0.8)]',
  outline: 'border border-white/40 text-white hover:border-white hover:bg-white/10',
  navy: 'bg-navy text-white hover:bg-ocean',
  ghost: 'border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white',
}

export function Button({
  href,
  children,
  variant = 'silver',
  className,
  icon = true,
  external,
  ...rest
}) {
  const cls = cn(
    'group relative inline-flex min-h-13 items-center justify-center gap-3 overflow-hidden px-6 font-label text-sm font-semibold tracking-[0.16em] uppercase transition-all duration-300 ease-premium hover:-translate-y-0.5',
    styles[variant],
    className,
  )
  const inner = (
    <>
      <span className="relative">{children}</span>
      {icon && (
        <ArrowRight
          aria-hidden
          className="relative size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )
  if (external || href?.startsWith('tel:') || href?.startsWith('http'))
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {inner}
      </a>
    )
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  )
}

export function Eyebrow({ children, light, className }) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 font-label text-xs font-semibold tracking-[0.3em] uppercase md:text-sm',
        light ? 'text-silver' : 'text-ocean',
        className,
      )}
    >
      <span aria-hidden className={cn('h-px w-8', light ? 'bg-silver/70' : 'bg-ocean')} />
      {children}
    </p>
  )
}

export function Heading({ as: Tag = 'h2', children, className, light }) {
  return (
    <Tag
      className={cn(
        'font-display text-[clamp(1.5rem,4vw,2.875rem)] leading-[1] font-semibold tracking-[-0.005em] text-balance uppercase',
        light ? 'text-white' : 'text-navy',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
