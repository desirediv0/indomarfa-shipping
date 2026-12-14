'use client'

/* Shared pieces for the site's webhook-backed forms (contact enquiry, career application). */
import { useRef, useState } from 'react'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, RotateCcw, WifiOff } from 'lucide-react'
import { company } from '@/lib/site'
import { cn } from '@/lib/utils'

const TIMEOUT_MS = 20000

/**
 * Form state + submit flow: live validation, offline/timeout/server error states,
 * honeypot field (`website`) and focus on the first invalid field.
 */
export function useWebhookForm({ empty, validate, endpoint, successMessage, failMessage }) {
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
    if (touched[k] || errors[k]) setErrors((e) => ({ ...e, [k]: validate(next)[k] }))
    if (status.state === 'error' || status.state === 'success')
      setStatus({ state: 'idle', message: '', kind: null })
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors((e) => ({ ...e, [k]: validate(values)[k] }))
  }

  function focusFirst(errs) {
    const first = Object.keys(errs).find((k) => errs[k])
    if (first) document.getElementById(`f-${first}`)?.focus()
  }

  async function onSubmit(ev) {
    ev.preventDefault()
    if (loading) return
    const e = validate(values)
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
      const res = await fetch(endpoint, {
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
        setStatus({ state: 'error', kind, message: data.error || failMessage })
        return
      }
      setStatus({ state: 'success', kind: null, message: successMessage })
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

  /** Props for a field bound to `values[k]`. */
  const field = (k) => ({
    value: values[k],
    onChange: update(k),
    onBlur: blur(k),
    error: errors[k],
    disabled: loading,
  })

  return { values, errors, status, loading, formRef, field, onSubmit }
}

/** Hidden from people, filled by bots. */
export function Honeypot() {
  return (
    <input
      type="text"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      className="hidden"
      aria-hidden
    />
  )
}

export const inputCls = (err) =>
  cn(
    'mt-2 block min-h-12 w-full border bg-soft px-4 text-[0.95rem] text-navy transition-colors outline-none placeholder:text-navy/35 focus:border-ocean focus:bg-white focus:ring-2 focus:ring-ocean/15 disabled:cursor-not-allowed disabled:opacity-60',
    err ? 'border-red-600/70 bg-red-50/40' : 'border-navy/15',
  )

export function Label({ id, required, children }) {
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

export function ErrorText({ id, error }) {
  if (!error) return null
  return (
    <p id={`e-${id}`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
      <AlertCircle className="mt-0.5 size-3.5 shrink-0" /> {error}
    </p>
  )
}

export function Field({ id, label, required, error, type = 'text', className, ...rest }) {
  return (
    <div className={className}>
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

export function SelectField({
  id,
  label,
  required,
  error,
  placeholder,
  options,
  className,
  ...rest
}) {
  return (
    <div className={className}>
      <Label id={id} required={required}>
        {label}
      </Label>
      <select
        id={`f-${id}`}
        aria-invalid={!!error}
        aria-required={required || undefined}
        aria-describedby={error ? `e-${id}` : undefined}
        className={cn(inputCls(error), !rest.value && 'text-navy/40')}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} className="text-navy">
            {o}
          </option>
        ))}
      </select>
      <ErrorText id={id} error={error} />
    </div>
  )
}

export function MessageField({ id, label, required, error, max, placeholder, ...rest }) {
  const length = rest.value?.length || 0
  return (
    <div className="sm:col-span-2">
      <div className="flex items-baseline justify-between gap-3">
        <Label id={id} required={required}>
          {label}
        </Label>
        <span
          className={cn('text-xs tabular-nums', length > max * 0.9 ? 'text-red-700' : 'text-muted')}
        >
          {length}/{max}
        </span>
      </div>
      <textarea
        id={`f-${id}`}
        rows={5}
        maxLength={max}
        aria-invalid={!!error}
        aria-required={required || undefined}
        aria-describedby={error ? `e-${id}` : undefined}
        placeholder={placeholder}
        className={cn(inputCls(error), 'resize-y py-3')}
        {...rest}
      />
      <ErrorText id={id} error={error} />
    </div>
  )
}

export function SubmitButton({ loading, children }) {
  return (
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
          {children}{' '}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </>
      )}
    </button>
  )
}

/** Success / error panel, announced politely to screen readers. */
export function FormStatus({ status, successTitle, failTitle }) {
  return (
    <div aria-live="polite" role="status" className="empty:hidden sm:col-span-2">
      {status.state === 'success' && (
        <div className="flex items-start gap-3 border border-emerald-700/25 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-semibold">{successTitle}</p>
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
              {status.kind === 'validation' ? 'Please check the form' : failTitle}
            </p>
            <p className="mt-0.5">{status.message}</p>
            {status.kind !== 'validation' && (
              <>
                <p className="mt-2">
                  You can also reach us directly:{' '}
                  <a href={company.phoneHref} className="font-semibold whitespace-nowrap underline">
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
  )
}
