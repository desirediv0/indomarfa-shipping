import Link from 'next/link'
import { LegalPage } from '@/components/LegalPage'
import { company } from '@/lib/site'

export const metadata = {
  title: 'Privacy Policy',
  description:
    'How INDOMARFA Shipping India Private Limited collects, uses and protects personal information shared through this website.',
  alternates: { canonical: '/privacy-policy' },
}

const sections = [
  {
    title: 'Who we are',
    body: (
      <p>
        This website is operated by {company.name} (“INDOMARFA”, “we”, “us”), an independent ship
        agency with its office at {company.addressOneLine}. We are responsible for the personal
        information described in this policy.
      </p>
    ),
  },
  {
    title: 'Information we collect',
    body: (
      <>
        <p>When you submit our enquiry form or contact us, we may collect:</p>
        <ul>
          <li>Your full name and company name;</li>
          <li>Email address and phone number;</li>
          <li>Vessel name, port of call and the service you require;</li>
          <li>Any other information you choose to include in your message.</li>
        </ul>
        <p>
          When you contact us by phone or WhatsApp, we receive the details you share in that
          conversation. Like most websites, our hosting provider may also record basic technical
          data (such as IP address, browser type and pages visited) for security and performance
          purposes.
        </p>
      </>
    ),
  },
  {
    title: 'How we use your information',
    body: (
      <ul>
        <li>To respond to your enquiry and provide information about our ship agency services;</li>
        <li>To prepare quotations and coordinate port calls you ask us to support;</li>
        <li>
          To maintain business records and comply with applicable legal and regulatory obligations;
        </li>
        <li>To keep this website secure and working properly.</li>
      </ul>
    ),
  },
  {
    title: 'Legal basis and consent',
    body: (
      <p>
        We process personal information in accordance with applicable Indian law, including the
        Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023, as
        applicable. By submitting an enquiry you consent to us using your information for the
        purposes described above. You may withdraw that consent at any time by contacting us.
      </p>
    ),
  },
  {
    title: 'Sharing of information',
    body: (
      <>
        <p>We do not sell your personal information. We may share it only where necessary with:</p>
        <ul>
          <li>
            Service providers who host this website or deliver enquiry messages to us, acting on our
            instructions;
          </li>
          <li>
            Port authorities, government agencies and authorised service providers, where required
            to carry out a port call you have asked us to handle;
          </li>
          <li>Authorities, where required by law or legal process.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Third-party services',
    body: (
      <p>
        Our contact page includes an embedded Google Map and links to WhatsApp. These services are
        operated by third parties and may collect information under their own privacy policies when
        you interact with them.
      </p>
    ),
  },
  {
    title: 'Data retention and security',
    body: (
      <p>
        We keep personal information only for as long as needed for the purposes above or as
        required by law, and we take reasonable technical and organisational measures to protect it.
        No method of transmission over the internet is completely secure, however, and we cannot
        guarantee absolute security.
      </p>
    ),
  },
  {
    title: 'Your rights',
    body: (
      <p>
        Subject to applicable law, you may ask to access, correct or erase the personal information
        we hold about you, or withdraw your consent. To make a request or raise a grievance, please
        contact us using the details below.
      </p>
    ),
  },
  {
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy from time to time. The latest version will always be available on
        this page, with the date it was last updated. See also our{' '}
        <Link href="/terms" className="text-ocean underline">
          Terms of Use
        </Link>
        .
      </p>
    ),
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="10 December 2026"
      intro="Your privacy matters to us. This policy explains what personal information INDOMARFA collects through this website, how we use it and the choices you have."
      sections={sections}
    />
  )
}
