/**
 * Enquiry endpoint — integration-ready.
 *
 * Set ENQUIRY_WEBHOOK_URL (in .env.local or your host's environment settings) to any endpoint that accepts
 * a JSON POST: a Zapier/Make/Formspree webhook, a CRM intake URL, or your own email-sending function.
 * Until it is set, the endpoint returns 503 and the form shows an honest error state (no fake success).
 */
import { NextResponse } from 'next/server'
import { LIMITS, validateEnquiry } from '@/lib/enquiry'

const s = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const json = (body, status = 200) => NextResponse.json(body, { status })

// Basic per-IP rate limit (best effort; resets when the server instance restarts).
const hits = new Map()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
function rateLimited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

export async function POST(request) {
  if (!request.headers.get('content-type')?.includes('application/json'))
    return json({ error: 'Invalid request format.' }, 415)

  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid request.' }, 400)
  }

  // Honeypot: silently accept bots without forwarding
  if (s(body.website, 200)) return json({ ok: true })

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (rateLimited(ip))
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

  const webhook = process.env.ENQUIRY_WEBHOOK_URL
  if (!webhook) return json({ error: 'Online enquiries are temporarily unavailable.' }, 503)

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...data,
        source: 'indomarfa-website',
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`)
    return json({ ok: true })
  } catch (err) {
    console.error('Enquiry forwarding failed:', err)
    return json({ error: 'Your enquiry could not be delivered right now.' }, 502)
  }
}
