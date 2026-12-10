import { company, navItems } from '@/lib/site'

export default function sitemap() {
  return [...navItems, { href: '/privacy-policy' }, { href: '/terms' }].map((n) => ({
    url: `${company.siteUrl}${n.href === '/' ? '' : n.href}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: n.href === '/' ? 1 : ['/privacy-policy', '/terms'].includes(n.href) ? 0.3 : 0.8,
  }))
}
