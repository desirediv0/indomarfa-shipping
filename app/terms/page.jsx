import Link from 'next/link'
import { LegalPage } from '@/components/LegalPage'
import { coverageNote } from '@/lib/site'

export const metadata = {
  title: 'Terms of Use',
  description: 'Terms governing the use of the INDOMARFA Shipping India Private Limited website.',
  alternates: { canonical: '/terms' },
}

const sections = [
  {
    title: 'Acceptance of terms',
    body: (
      <p>
        By accessing or using this website you agree to these Terms of Use. If you do not agree,
        please do not use the website.
      </p>
    ),
  },
  {
    title: 'Purpose of this website',
    body: (
      <p>
        This website provides general information about INDOMARFA Shipping India Private Limited and
        its ship agency and maritime services. Nothing on this website constitutes an offer,
        quotation or binding commitment to provide services.
      </p>
    ),
  },
  {
    title: 'Agency appointments and services',
    body: (
      <p>
        Ship agency services are provided only on the basis of a specific appointment accepted by
        INDOMARFA, and are subject to the terms agreed with the principal, applicable laws, port
        regulations and the requirements of the relevant authorities. Arrangements such as
        cash-to-master are subject to applicable banking and regulatory requirements.
      </p>
    ),
  },
  {
    title: 'Port coverage',
    body: <p>{coverageNote}</p>,
  },
  {
    title: 'Accuracy of information',
    body: (
      <p>
        We take care to keep the information on this website accurate and up to date, but it is
        provided “as is” without warranties of any kind. Port procedures, regulations and
        requirements change from time to time; please confirm details with our team before relying
        on them for a specific port call.
      </p>
    ),
  },
  {
    title: 'Intellectual property',
    body: (
      <p>
        The INDOMARFA name, logo and the content of this website are the property of INDOMARFA
        Shipping India Private Limited or its licensors. Photographs are used under licence. You may
        not copy, reproduce or reuse any part of this website for commercial purposes without our
        prior written permission.
      </p>
    ),
  },
  {
    title: 'Enquiries and communications',
    body: (
      <p>
        Information you submit through this website is handled in accordance with our{' '}
        <Link href="/privacy-policy" className="text-ocean underline">
          Privacy Policy
        </Link>
        . Submitting an enquiry does not create an agency relationship until an appointment has been
        confirmed by us.
      </p>
    ),
  },
  {
    title: 'Third-party links',
    body: (
      <p>
        This website may link to third-party services such as Google Maps and WhatsApp. We are not
        responsible for the content, availability or privacy practices of those services.
      </p>
    ),
  },
  {
    title: 'Limitation of liability',
    body: (
      <p>
        To the fullest extent permitted by law, INDOMARFA shall not be liable for any loss or damage
        arising from the use of, or reliance on, this website or its content.
      </p>
    ),
  },
  {
    title: 'Governing law',
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute relating to this website shall be
        subject to the exclusive jurisdiction of the courts at New Delhi.
      </p>
    ),
  },
  {
    title: 'Changes to these terms',
    body: (
      <p>
        We may revise these terms at any time. The updated version will be published on this page.
      </p>
    ),
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="10 December 2026"
      intro="Please read these terms carefully. They apply to everyone who visits or uses this website."
      sections={sections}
    />
  )
}
