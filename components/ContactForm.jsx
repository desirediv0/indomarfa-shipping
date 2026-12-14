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
import { services } from '@/lib/site'
import { LIMITS, validateEnquiry } from '@/lib/enquiry'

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
const serviceOptions = [...services.map((s) => s.title), 'Other maritime enquiry']

export function ContactForm() {
  const { status, loading, formRef, field, onSubmit } = useWebhookForm({
    empty,
    validate: validateEnquiry,
    endpoint: '/api/enquiry',
    successMessage:
      'Thank you — your enquiry has been sent. Our team will get back to you shortly.',
    failMessage: 'Your enquiry could not be sent.',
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
        placeholder="e.g. Rajesh Kumar"
        autoComplete="name"
        maxLength={LIMITS.name}
        {...field('fullName')}
      />
      <Field
        id="companyName"
        label="Company Name"
        placeholder="e.g. ABC Shipping Ltd."
        autoComplete="organization"
        maxLength={LIMITS.company}
        {...field('companyName')}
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
        maxLength={LIMITS.phone}
        {...field('phone')}
      />
      <Field
        id="vesselName"
        label="Vessel Name"
        placeholder="e.g. MV Ocean Star"
        maxLength={LIMITS.vessel}
        {...field('vesselName')}
      />
      <Field
        id="portOfCall"
        label="Port of Call"
        placeholder="e.g. Jawaharlal Nehru Port"
        maxLength={LIMITS.port}
        {...field('portOfCall')}
      />

      <SelectField
        id="service"
        label="Required Service"
        required
        placeholder="Select the service you need"
        options={serviceOptions}
        className="sm:col-span-2"
        {...field('service')}
      />

      <MessageField
        id="message"
        label="Message"
        required
        max={LIMITS.message}
        placeholder="Tell us about your vessel call — ETA, cargo type, services required and any special requirements."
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
        <SubmitButton loading={loading}>Send Enquiry</SubmitButton>
      </div>

      <FormStatus status={status} successTitle="Enquiry sent" failTitle="Enquiry not sent" />
    </form>
  )
}
