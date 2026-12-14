'use client'

import Link from 'next/link'
import {
  Field,
  FormStatus,
  Honeypot,
  MessageField,
  SelectField,
  SubmitButton,
  useWebhookForm,
} from './form'
import { CAREER_LIMITS as L, careerAreas, validateApplication } from '@/lib/careers'

const empty = { fullName: '', email: '', phone: '', area: '', message: '' }

export function CareerForm() {
  const { status, loading, formRef, field, onSubmit } = useWebhookForm({
    empty,
    validate: validateApplication,
    endpoint: '/api/careers',
    successMessage:
      'Thank you — your application has been received. Our team will contact you if there is a suitable opportunity.',
    failMessage: 'Your application could not be sent.',
  })

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-busy={loading}
      className="grid gap-4 sm:grid-cols-2 sm:gap-5"
    >
      <Honeypot />

      <Field
        id="fullName"
        label="Full Name"
        required
        placeholder="e.g. Priya Sharma"
        autoComplete="name"
        maxLength={L.name}
        {...field('fullName')}
      />
      <Field
        id="email"
        label="Email Address"
        type="email"
        required
        placeholder="name@example.com"
        autoComplete="email"
        inputMode="email"
        maxLength={L.email}
        {...field('email')}
      />
      <Field
        id="phone"
        label="Phone Number"
        type="tel"
        required
        placeholder="+91 98765 43210"
        autoComplete="tel"
        inputMode="tel"
        maxLength={L.phone}
        {...field('phone')}
      />
      <SelectField
        id="area"
        label="Area of Interest"
        required
        placeholder="Select an area"
        options={careerAreas}
        {...field('area')}
      />

      <MessageField
        id="message"
        label="About You"
        required
        max={L.message}
        rows={4}
        placeholder="Your experience, the role you are looking for and a link to your CV if you have one."
        {...field('message')}
      />

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">
          Fields marked * are required. By submitting, you agree to our{' '}
          <Link href="/privacy-policy" className="text-ocean underline">
            Privacy Policy
          </Link>
          .
        </p>
        <SubmitButton loading={loading}>Submit Application</SubmitButton>
      </div>

      <FormStatus
        status={status}
        successTitle="Application sent"
        failTitle="Application not sent"
      />
    </form>
  )
}
