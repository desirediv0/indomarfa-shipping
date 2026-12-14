/**
 * Career application endpoint.
 *
 * Applications are forwarded as a JSON POST (with formType: 'career-application') to
 * CAREERS_WEBHOOK_URL, or to ENQUIRY_WEBHOOK_URL when no separate careers webhook is set.
 * Until one of them is set, the endpoint returns 503 and the form shows an honest error state.
 */
import { CAREER_LIMITS as L, careerAreas, validateApplication } from '@/lib/careers'
import { clean as s, forward, json, rateLimited, readJson } from '@/lib/webhook'

export async function POST(request) {
  const [body, invalid] = await readJson(request)
  if (invalid) return invalid

  // Honeypot: silently accept bots without forwarding
  if (s(body.website, 200)) return json({ ok: true })

  if (rateLimited(request, 'careers'))
    return json(
      { error: 'Too many applications in a short time. Please wait a few minutes and try again.' },
      429,
    )

  const data = {
    fullName: s(body.fullName, L.name),
    email: s(body.email, L.email),
    phone: s(body.phone, L.phone),
    area: careerAreas.includes(body.area) ? body.area : '',
    message: s(body.message, L.message),
  }

  const fields = validateApplication(data)
  if (Object.keys(fields).length)
    return json({ error: 'Please correct the highlighted fields.', fields }, 422)

  return forward(
    process.env.CAREERS_WEBHOOK_URL || process.env.ENQUIRY_WEBHOOK_URL,
    { formType: 'career-application', ...data },
    {
      unavailable: 'Online applications are temporarily unavailable.',
      failed: 'Your application could not be delivered right now.',
    },
  )
}
