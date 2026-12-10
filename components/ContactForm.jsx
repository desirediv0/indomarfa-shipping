'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, RotateCcw, WifiOff } from 'lucide-react'
import { company, services } from '@/lib/site'
import { LIMITS, validateEnquiry } from '@/lib/enquiry'
import { cn } from '@/lib/utils'

const empty = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  vesselName: '',
  portOfCall: '',
  service: '',
  message: '',
}
const TIMEOUT_MS = 20000

export function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  // state: idle | loading | success | error
  const [status, setStatus] = useState({ state: 'idle', message: '', kind: null })
  const formRef = useRef(null)
  const loading = status.state === 'loading'

  const update = (k) => (ev) => {
    const next = { ...values, [k]: ev.target.value }
    setValues(next)
    // live re-validate a field once the user has visited it
    if (touched[k] || errors[k]) setErrors((e) => ({ ...e, [k]: validateEnquiry(next)[k] }))
    if (status.state === 'error' || status.state === 'success')
      setStatus({ state: 'idle', message: '', kind: null })
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors((e) => ({ ...e, [k]: validateEnquiry(values)[k] }))
  }

  function focusFirst(errs) {
    const first = Object.keys(errs).find((k) => errs[k])
    if (first) document.getElementById(`f-${first}`)?.focus()
  }

  async function onSubmit(ev) {
    ev.preventDefault()
    if (loading) return
    const e = validateEnquiry(values)
    setErrors(e)
    setTouched(Object.fromEntries(Object.keys(empty).map((k) => [k, true])))
    if (Object.keys(e).length) {
      setStatus({
        state: 'error',
        kind: 'validation',
        message: 'Please correct the highlighted fields.',
      })
      focusFirst(e)
      return
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setStatus({
        state: 'error',
        kind: 'offline',
        message: 'You appear to be offline. Please check your internet connection and try again.',
      })
      return
    }

    setStatus({ state: 'loading', message: '', kind: null })
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: formRef.current?.website?.value || '' }),
        signal: controller.signal,
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (res.status === 422 && data.fields) {
          setErrors(data.fields)
          focusFirst(data.fields)
        }
        const kind =
          res.status === 422
            ? 'validation'
            : res.status === 429
              ? 'rate'
              : res.status >= 500
                ? 'server'
                : 'other'
        setStatus({
          state: 'error',
          kind,
          message: data.error || 'Your enquiry could not be sent.',
        })
        return
      }
      setStatus({
        state: 'success',
        kind: null,
        message: 'Thank you — your enquiry has been sent. Our team will get back to you shortly.',
      })
      setValues(empty)
      setTouched({})
      setErrors({})
    } catch (err) {
      const timedOut = err?.name === 'AbortError'
      setStatus({
        state: 'error',
        kind: timedOut ? 'timeout' : 'network',
        message: timedOut
          ? 'The request took too long. Please try again.'
          : 'We couldn’t reach our server. Please check your connection and try again.',
      })
    } finally {
      clearTimeout(timer)
    }
  }

  const f = (k) => ({
    value: values[k],
    onChange: update(k),
    onBlur: blur(k),
    error: errors[k],
    disabled: loading,
  })

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-busy={loading}
      className="grid gap-4 sm:grid-cols-2 sm:gap-5"
    >
      {/* honeypot — hidden from people, filled by bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <Field
        id="fullName"
        label="Full Name"
        required
        placeholder="e.g. Rajesh Kumar"
        autoComplete="name"
        maxLength={LIMITS.name}
        {...f('fullName')}
      />
      <Field
        id="companyName"
        label="Company Name"
        placeholder="e.g. ABC Shipping Ltd."
        autoComplete="organization"
        maxLength={LIMITS.company}
        {...f('companyName')}
      />
      <Field
        id="email"
        label="Email Address"
        type="email"
        required
        placeholder="name@company.com"
        autoComplete="email"
        inputMode="email"
        maxLength={LIMITS.email}
        {...f('email')}
      />
      <Field
        id="phone"
        label="Phone Number"
        type="tel"
        required
        placeholder="+91 98765 43210"
        autoComplete="tel"
        inputMode="tel"
        maxLength={LIMITS.phone}
        {...f('phone')}
      />
      <Field
        id="vesselName"
        label="Vessel Name"
        placeholder="e.g. MV Ocean Star"
        maxLength={LIMITS.vessel}
        {...f('vesselName')}
      />
      <Field
        id="portOfCall"
        label="Port of Call"
        placeholder="e.g. Jawaharlal Nehru Port"
        maxLength={LIMITS.port}
        {...f('portOfCall')}
      />

      <div className="sm:col-span-2">
        <Label id="service" required>
          Required Service
        </Label>
        <select
          id="f-service"
          value={values.service}
          onChange={update('service')}
          onBlur={blur('service')}
          disabled={loading}
          aria-invalid={!!errors.service}
          aria-required
          aria-describedby={errors.service ? 'e-service' : undefined}
          className={cn(inputCls(errors.service), !values.service && 'text-navy/40')}
        >
          <option value="">Select the service you need</option>
          {services.map((s) => (
            <option key={s.id} className="text-navy">
              {s.title}
            </option>
          ))}
          <option className="text-navy">Other maritime enquiry</option>
        </select>
        <ErrorText id="service" error={errors.service} />
      </div>

      <div className="sm:col-span-2">
        <div className="flex items-baseline justify-between gap-3">
          <Label id="message" required>
            Message
          </Label>
          <span
            className={cn(
              'text-xs tabular-nums',
              values.message.length > LIMITS.message * 0.9 ? 'text-red-700' : 'text-muted',
            )}
          >
            {values.message.length}/{LIMITS.message}
          </span>
        </div>
        <textarea
          id="f-message"
          rows={5}
          maxLength={LIMITS.message}
          {...f('message')}
          error={undefined}
          aria-invalid={!!errors.message}
          aria-required
          aria-describedby={errors.message ? 'e-message' : undefined}
          placeholder="Tell us about your vessel call — ETA, cargo type, services required and any special requirements."
          className={cn(inputCls(errors.message), 'resize-y py-3')}
        />
        <ErrorText id="message" error={errors.message} />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">
          Fields marked * are required. By submitting, you agree to our{' '}
          <Link href="/privacy-policy" className="text-ocean underline">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={loading}
          className="group inline-flex min-h-13 w-full shrink-0 items-center justify-center gap-3 bg-navy px-8 font-label text-sm font-semibold tracking-[0.18em] text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-ocean disabled:translate-y-0 disabled:cursor-wait disabled:bg-ocean/80 sm:w-auto"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send Enquiry{' '}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" role="status" className="empty:hidden sm:col-span-2">
        {status.state === 'success' && (
          <div className="flex items-start gap-3 border border-emerald-700/25 bg-emerald-50 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
            <div>
              <p className="font-semibold">Enquiry sent</p>
              <p className="mt-0.5">{status.message}</p>
            </div>
          </div>
        )}
        {status.state === 'error' && (
          <div className="flex items-start gap-3 border border-red-700/25 bg-red-50 p-4 text-sm text-red-900">
            {status.kind === 'offline' || status.kind === 'network' ? (
              <WifiOff className="mt-0.5 size-5 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 size-5 shrink-0" />
            )}
            <div className="min-w-0">
              <p className="font-semibold">
                {status.kind === 'validation' ? 'Please check the form' : 'Enquiry not sent'}
              </p>
              <p className="mt-0.5">{status.message}</p>
              {status.kind !== 'validation' && (
                <>
                  <p className="mt-2">
                    You can also reach us directly:{' '}
                    <a
                      href={company.phoneHref}
                      className="font-semibold whitespace-nowrap underline"
                    >
                      {company.phoneDisplay}
                    </a>{' '}
                    or{' '}
                    <a
                      href={company.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline"
                    >
                      WhatsApp
                    </a>
                    .
                  </p>
                  {['network', 'timeout', 'server', 'offline'].includes(status.kind) && (
                    <button
                      type="submit"
                      className="mt-3 inline-flex items-center gap-2 font-label text-xs font-semibold tracking-[0.18em] uppercase underline-offset-4 hover:underline"
                    >
                      <RotateCcw className="size-3.5" /> Try again
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </form>
  )
}

const inputCls = (err) =>
  cn(
    'mt-2 block min-h-12 w-full border bg-soft px-4 text-[0.95rem] text-navy transition-colors outline-none placeholder:text-navy/35 focus:border-ocean focus:bg-white focus:ring-2 focus:ring-ocean/15 disabled:cursor-not-allowed disabled:opacity-60',
    err ? 'border-red-600/70 bg-red-50/40' : 'border-navy/15',
  )

function Label({ id, required, children }) {
  return (
    <label
      htmlFor={`f-${id}`}
      className="font-label text-sm font-semibold tracking-[0.14em] text-navy uppercase"
    >
      {children}{' '}
      {required && (
        <span className="text-ocean" aria-hidden>
          *
        </span>
      )}
    </label>
  )
}

function ErrorText({ id, error }) {
  if (!error) return null
  return (
    <p id={`e-${id}`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
      <AlertCircle className="mt-0.5 size-3.5 shrink-0" /> {error}
    </p>
  )
}

function Field({ id, label, required, error, type = 'text', ...rest }) {
  return (
    <div>
      <Label id={id} required={required}>
        {label}
      </Label>
      <input
        id={`f-${id}`}
        type={type}
        aria-invalid={!!error}
        aria-required={required || undefined}
        aria-describedby={error ? `e-${id}` : undefined}
        className={inputCls(error)}
        {...rest}
      />
      <ErrorText id={id} error={error} />
    </div>
  )
}
