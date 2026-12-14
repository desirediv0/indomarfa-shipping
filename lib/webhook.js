/** Server-side helpers shared by the form endpoints (/api/enquiry, /api/careers). */
import { NextResponse } from 'next/server'

export const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
export const json = (body, status = 200) => NextResponse.json(body, { status })

// Basic per-IP rate limit (best effort; resets when the server instance restarts).
const hits = new Map()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
export function rateLimited(request, scope) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const key = `${scope}:${ip}`
  const now = Date.now()
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(key, recent)
  return recent.length > MAX_PER_WINDOW
}

/** Parses a JSON body; returns [body] or [null, errorResponse]. */
export async function readJson(request) {
  if (!request.headers.get('content-type')?.includes('application/json'))
    return [null, json({ error: 'Invalid request format.' }, 415)]
  try {
    const body = await request.json()
    if (body && typeof body === 'object' && !Array.isArray(body)) return [body]
  } catch {}
  return [null, json({ error: 'Invalid request.' }, 400)]
}

/** POSTs the payload to the webhook and maps the outcome to a response for the form. */
export async function forward(webhook, payload, messages) {
  if (!webhook) return json({ error: messages.unavailable }, 503)
  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        source: 'indomarfa-website',
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`)
    return json({ ok: true })
  } catch (err) {
    console.error('Form forwarding failed:', err)
    return json({ error: messages.failed }, 502)
  }
}
