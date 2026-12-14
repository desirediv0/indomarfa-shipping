/**
 * Enquiry endpoint — integration-ready.
 *
 * Set ENQUIRY_WEBHOOK_URL (in .env.local or your host's environment settings) to any endpoint that accepts
 * a JSON POST: a Zapier/Make/Formspree webhook, a CRM intake URL, or your own email-sending function.
 * Until it is set, the endpoint returns 503 and the form shows an honest error state (no fake success).
 */
import { LIMITS, validateEnquiry } from '@/lib/enquiry'
import { clean as s, forward, json, rateLimited, readJson } from '@/lib/webhook'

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

  return forward(process.env.ENQUIRY_WEBHOOK_URL, data, {
    unavailable: 'Online enquiries are temporarily unavailable.',
    failed: 'Your enquiry could not be delivered right now.',
  })
}
