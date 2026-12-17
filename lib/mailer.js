/**
 * Emails form submissions through Resend (https://resend.com) over plain HTTPS — no SDK needed.
 *
 *   RESEND_API_KEY  API key from the Resend dashboard ("Sending access" is enough).
 *   MAIL_FROM       Sender shown on the email, e.g. "INDOMARFA Website <website@your-domain.com>".
 *                   The address must be on a domain verified in Resend. Until a domain is verified,
 *                   leave it unset: the default resend.dev sender then delivers only to the email
 *                   address the Resend account was registered with.
 */
const DEFAULT_FROM = 'INDOMARFA Website <onboarding@resend.dev>'

export const mailConfigured = () => Boolean(process.env.RESEND_API_KEY)

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ESC[c])
const oneLine = (v) => String(v).replace(/\s+/g, ' ').trim()
const recipients = (list) =>
  String(list || '')
    .split(',')
    .map((a) => a.trim())
    .filter(Boolean)

/** rows: [label, value][] — rows with an empty value are left out. */
export function buildEmail({ heading, rows }) {
  const filled = rows.filter(([, v]) => v)
  const text = [heading, '', ...filled.map(([k, v]) => `${k}: ${v}`)].join('\n')
  const cells = filled
    .map(
      ([k, v]) =>
        `<tr><th align="left" valign="top" style="padding:8px 16px 8px 0;color:#5b6b78;font-weight:600;white-space:nowrap">${esc(k)}</th>` +
        `<td style="padding:8px 0;color:#06131d;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join('')
  const html =
    `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5">` +
    `<p style="margin:0 0 12px;font-size:16px;font-weight:700;color:#06131d">${esc(heading)}</p>` +
    `<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">${cells}</table>` +
    `<p style="margin:16px 0 0;color:#5b6b78;font-size:12px">Reply to this email to answer the sender directly.</p>` +
    `</div>`
  return { text, html }
}

export async function sendMail({ to, replyTo, subject, heading, rows }) {
  const { text, html } = buildEmail({ heading, rows })
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || DEFAULT_FROM,
      to: recipients(to),
      reply_to: replyTo || undefined,
      subject: oneLine(subject).slice(0, 200),
      text,
      html,
    }),
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok)
    throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 300)}`)
}
