import { useState, type FormEvent } from 'react'
import { KEF_CONTACT_CONTENT, KEF_PALETTE } from '../constants/kef'
import { EnquiryConfigurationError, submitEnquiry } from '../services/enquiries'
import { KefPillButton } from './KefPillButton'
import { KefWaves } from './KefBrandMarks'

interface FormState {
  name: string
  email: string
  phone: string
  message: string
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage(null)
    setStatusMessage(null)

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMessage('Please enter your Name, Email, and Message.')
      return
    }

    setIsSubmitting(true)
    try {
      await submitEnquiry(form)
      setStatusMessage('Thank you. Your enquiry has been sent to our team.')
      setForm(INITIAL_FORM)
    } catch (error) {
      setErrorMessage(
        error instanceof EnquiryConfigurationError
          ? error.message
          : `We could not send your enquiry. Please try again or email ${KEF_CONTACT_CONTENT.email}.`
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="kef-page-enter">
      {/* Header */}
      <section className="bg-[#FFFFFF] pt-28 pb-12 sm:pt-34 sm:pb-16 border-b border-[#141414]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                03 · Get in Touch
              </p>
              <h1 className="mt-3.5 text-[34px] sm:text-[46px] lg:text-[52px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#141414]">
                {KEF_CONTACT_CONTENT.heading}
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] font-light leading-[1.58] text-[#383838]">
                {KEF_CONTACT_CONTENT.supportingText}
              </p>
            </div>
            <KefWaves className="h-5 w-40 text-[#141414]/35 shrink-0" />
          </div>
        </div>
      </section>

      {/* Contact Directory & Minimal Editorial Form */}
      <section className="bg-[#F5F4F0] py-16 sm:py-22 border-b border-[#141414]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left: Crisp Hairline Directory */}
            <div className="lg:col-span-5 space-y-9">
              <div
                className="pl-5 space-y-3.5"
                style={{ borderLeft: `3px solid ${KEF_PALETTE.backwaterBlue}` }}
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                  Organisers
                </p>
                <dl className="space-y-3.5">
                  <div>
                    <dt className="text-[12px] font-normal text-[#383838]">Organised by:</dt>
                    <dd className="mt-0.5 text-[18px] font-semibold text-[#141414]">
                      {KEF_CONTACT_CONTENT.organiser}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-normal text-[#383838]">In association with:</dt>
                    <dd className="mt-0.5 text-[18px] font-semibold text-[#141414]">
                      {KEF_CONTACT_CONTENT.association}
                    </dd>
                  </div>
                </dl>
              </div>

              <dl className="divide-y divide-[#141414]/10 border-t border-b border-[#141414]/10">
                <div className="py-4">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                    Email
                  </dt>
                  <dd className="mt-1.5 text-[15px]">
                    <a href={`mailto:${KEF_CONTACT_CONTENT.email}`} className="kef-link">
                      {KEF_CONTACT_CONTENT.email}
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                    Phone
                  </dt>
                  <dd className="mt-1.5 text-[15px]">
                    <a href="tel:+919072344431" className="kef-link">
                      {KEF_CONTACT_CONTENT.phone}
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                    Address
                  </dt>
                  <dd className="mt-1.5 text-[14px] font-normal text-[#383838]">
                    {KEF_CONTACT_CONTENT.placeholders.address}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                    Social media
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-5">
                    {KEF_CONTACT_CONTENT.placeholders.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit our ${social.label} page`}
                        className="inline-flex items-center gap-2 text-[14px] font-medium text-[#141414] transition-opacity hover:opacity-70"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="h-5 w-5"
                        >
                          <rect
                            x="3"
                            y="3"
                            width="18"
                            height="18"
                            rx="5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          />
                          <circle
                            cx="12"
                            cy="12"
                            r="4"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          />
                          <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
                        </svg>
                        <span>{social.label}</span>
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="pt-1 space-y-3">
                <p className="text-[14px] font-medium text-[#141414]">
                  FREE ENTRY FOR KERALA STARTUP FEST TICKET HOLDERS!
                </p>
                <KefPillButton
                  href="#register"
                  hoverColor="red"
                >
                  <span>Register</span>
                </KefPillButton>
              </div>
            </div>

            {/* Right: Minimal Sharp-Edged Enquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FFFFFF] p-7 sm:p-9 border-t-2 border-[#141414]"
              >
                <div className="pb-5 border-b border-[#141414]/10">
                  <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.01em] text-[#141414]">
                    Enquiry form
                  </h2>
                  <p className="mt-1 text-[13px] font-light text-[#383838]">
                    Send a message to the Kerala Education Fest team.
                  </p>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-medium uppercase tracking-[0.08em] text-[#141414]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={120}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="mt-2 w-full border-b border-[#141414]/20 bg-transparent py-2.5 text-[15px] font-normal text-[#141414] placeholder:text-[#383838]/50 focus:border-[#141414] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-medium uppercase tracking-[0.08em] text-[#141414]"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-2 w-full border-b border-[#141414]/20 bg-transparent py-2.5 text-[15px] font-normal text-[#141414] placeholder:text-[#383838]/50 focus:border-[#141414] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] font-medium uppercase tracking-[0.08em] text-[#141414]"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      maxLength={32}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 00000 00000"
                      className="mt-2 w-full border-b border-[#141414]/20 bg-transparent py-2.5 text-[15px] font-normal text-[#141414] placeholder:text-[#383838]/50 focus:border-[#141414] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-medium uppercase tracking-[0.08em] text-[#141414]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      maxLength={5000}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your message, question, or collaboration enquiry..."
                      className="mt-2 w-full border-b border-[#141414]/20 bg-transparent py-2.5 text-[15px] font-normal text-[#141414] placeholder:text-[#383838]/50 focus:border-[#141414] focus:outline-none"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="mt-5 border-l-3 border-[#EA3C3D] bg-[#F5F4F0] px-4 py-3 text-[14px] font-normal text-[#141414]"
                  >
                    {errorMessage}
                  </p>
                )}

                {statusMessage && (
                  <p
                    role="status"
                    className="mt-5 border-l-3 border-[#03943D] bg-[#F5F4F0] px-4 py-3 text-[14px] font-normal text-[#141414]"
                  >
                    {statusMessage}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <KefPillButton type="submit" hoverColor="yellow" disabled={isSubmitting}>
                    <span>{isSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
                  </KefPillButton>
                  <span className="text-[12px] font-light text-[#383838]">
                    {isSubmitting ? 'Submitting your enquiry...' : 'We will get back to you soon.'}
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
