import { Barlow_Condensed, Manrope, Oswald } from 'next/font/google'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { company } from '@/lib/site'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
})
const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

const description =
  'Independent ship agency and maritime services in India — husbandry, port and cargo agency, vessel attendance, maritime documentation and dry bulk ship broking.'

export const metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: 'INDOMARFA Shipping India | Ship Agency & Maritime Services',
    template: '%s | INDOMARFA Shipping India',
  },
  description,
  applicationName: company.name,
  keywords: [
    'ship agency India',
    'port agency',
    'husbandry agency',
    'cargo agency',
    'ship broking',
    'dry bulk shipbroking',
    'maritime services',
    'INDOMARFA',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: company.name,
    title: 'INDOMARFA Shipping India | Progress with Quality',
    description,
    images: [
      {
        url: '/images/tanker-bow-sunset.jpg',
        width: 2400,
        height: 1350,
        alt: 'Crude tanker at anchor at sunset',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'INDOMARFA Shipping India',
    description,
    images: ['/images/tanker-bow-sunset.jpg'],
  },
  robots: { index: true, follow: true },
}

export const viewport = { themeColor: '#06131D' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${company.siteUrl}/#organization`,
  name: company.name,
  slogan: 'Progress with Quality',
  description,
  url: company.siteUrl,
  logo: `${company.siteUrl}/brand/logo-full.png`,
  image: `${company.siteUrl}/images/tanker-bow-sunset.jpg`,
  telephone: '+91-95408-45559',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'E-518, First Floor, Near Ramphal Chowk, Sector-7, Dwarka',
    addressLocality: 'New Delhi',
    postalCode: '110077',
    addressCountry: 'IN',
  },
  areaServed: { '@type': 'Country', name: 'India' },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${manrope.variable} ${oswald.variable} ${barlowCondensed.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
