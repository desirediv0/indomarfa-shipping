import Image from 'next/image'
import Link from 'next/link'
import { company } from '@/lib/site'
import { cn } from '@/lib/utils'

/**
 * Brand lockup built from the client's original artwork:
 *  - metallic monogram and INDOMARFA wordmark are the untouched originals (background removed)
 *  - the original date line is replaced with the tagline (company.tagline), set as live text
 */
export function Logo({ variant = 'horizontal', className, priority = false, linked = true }) {
  const content =
    variant === 'stacked' ? (
      <span className="flex flex-col items-center">
        <Image
          src="/brand/logo-mark.png"
          alt=""
          width={700}
          height={548}
          priority={priority}
          className="h-auto w-28 md:w-32"
        />
        <Image
          src="/brand/logo-wordmark.png"
          alt="INDOMARFA"
          width={836}
          height={132}
          priority={priority}
          className="mt-3 h-auto w-44 md:w-52"
        />
        <span className="mt-2 font-label text-[0.7rem] font-medium tracking-[0.62em] whitespace-nowrap text-silver uppercase md:text-xs">
          {company.tagline}
        </span>
      </span>
    ) : (
      <span className="flex items-center gap-3 md:gap-4">
        <Image
          src="/brand/logo-mark.png"
          alt=""
          width={700}
          height={548}
          priority={priority}
          className="h-11 w-auto md:h-14"
        />
        <span className="flex flex-col">
          <Image
            src="/brand/logo-wordmark.png"
            alt="INDOMARFA"
            width={836}
            height={132}
            priority={priority}
            className="h-[17px] w-auto md:h-[22px]"
          />
          <span className="mt-1.5 font-label text-[0.56rem] font-medium tracking-[0.34em] whitespace-nowrap text-silver uppercase md:mt-2 md:text-[0.68rem] md:tracking-[0.38em]">
            {company.tagline}
          </span>
        </span>
      </span>
    )
  if (!linked) return <span className={cn('inline-flex', className)}>{content}</span>
  return (
    <Link
      href="/"
      aria-label="INDOMARFA Shipping India Private Limited — home"
      className={cn('inline-flex shrink-0', className)}
    >
      {content}
    </Link>
  )
}
