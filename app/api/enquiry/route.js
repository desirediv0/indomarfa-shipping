/**
 * Enquiry endpoint.
 *
 * Enquiries are emailed to ENQUIRY_TO_EMAIL through Resend (RESEND_API_KEY), and also POSTed as JSON
 * to ENQUIRY_WEBHOOK_URL when one is set (e.g. a Google Sheet, Zapier/Make or a CRM). See .env.example.
 * With nothing configured the endpoint returns 503 and the form shows an honest error state.
 */
import { LIMITS, validateEnquiry } from '@/lib/enquiry'
import { clean as s, deliver, json, rateLimited, readJson } from '@/lib/submissions'

export async function POST(request) {
  const [body, invalid] = await readJson(request)
  if (invalid) return invalid

  // Honeypot: silently accept bots without forwarding
  if (s(body.website, 200)) return json({ ok: true })

  if (rateLimited(request, 'enquiry'))
    return json(
      { error: 'Too many enquiries in a short time. Please wait a few minutes and try again.' },
      429,
    )

  const data = {
    fullName: s(body.fullName, LIMITS.name),
    companyName: s(body.companyName, LIMITS.company),
    email: s(body.email, LIMITS.email),
    phone: s(body.phone, LIMITS.phone),
    vesselName: s(body.vesselName, LIMITS.vessel),
    portOfCall: s(body.portOfCall, LIMITS.port),
    service: s(body.service, 120),
    message: s(body.message, LIMITS.message),
  }

  const fields = validateEnquiry(data)
  if (Object.keys(fields).length)
    return json({ error: 'Please correct the highlighted fields.', fields }, 422)

  return deliver({
    email: {
      to: process.env.ENQUIRY_TO_EMAIL,
      replyTo: data.email,
      subject: `Website enquiry: ${data.service} — ${data.fullName}`,
      heading: 'New enquiry from the website contact form',
      rows: [
        ['Name', data.fullName],
        ['Company', data.companyName],
        ['Email', data.email],
        ['Phone', data.phone],
        ['Service', data.service],
        ['Vessel', data.vesselName],
        ['Port of call', data.portOfCall],
        ['Message', data.message],
      ],
    },
    webhook: process.env.ENQUIRY_WEBHOOK_URL,
    payload: data,
    messages: {
      unavailable: 'Online enquiries are temporarily unavailable.',
      failed: 'Your enquiry could not be delivered right now.',
    },
  })
}
