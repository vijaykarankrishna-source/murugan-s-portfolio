import { useState } from 'react'
import { AlertCircle, Check, Copy, Mail, Phone, Send } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { GitHubIcon, InstagramIcon } from './Icons'
import MagneticButton from './MagneticButton'
import { portfolioConfig } from '../data/portfolioConfig'

export default function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const { contact } = portfolioConfig

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const next = {}
    if (!formState.name.trim()) next.name = 'Name is required.'
    if (!formState.email.trim()) {
      next.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (!formState.subject.trim()) next.subject = 'Subject is required.'
    if (formState.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.'
    }
    return next
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard blocked
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      return
    }

    const subject = encodeURIComponent(formState.subject.trim())
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  const clearError = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  return (
    <section
      id="contact"
      className="flex min-h-[calc(100vh-6rem)] items-center py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5E7D8B]">
              {contact.label}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold leading-tight tracking-tight text-[#43555E] sm:text-6xl">
              {contact.heading}
            </h2>
            <p className="mt-5 text-base font-semibold leading-relaxed text-[#43555E]/80">
              {contact.supporting}
            </p>

            <div className="mt-9 space-y-3 border-t border-[#43555E]/12 pt-6">
              <div className="flex items-center justify-between gap-3 border-b border-[#43555E]/10 pb-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-[#43555E] hover:text-[#5E7D8B]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#5E7D8B]" />
                  <span className="truncate">{contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#43555E]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#43555E]/75 hover:border-[#5E7D8B]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border-b border-[#43555E]/10 pb-3 text-sm font-medium text-[#43555E] hover:text-[#5E7D8B]"
              >
                <span className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#5E7D8B]" />
                  {contact.whatsapp}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#5E7D8B]">
                  WhatsApp
                </span>
              </a>

              <div className="flex items-center gap-6 pt-2">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#43555E] hover:text-[#5E7D8B]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#5E7D8B]" />
                  GitHub
                </a>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#43555E] hover:text-[#5E7D8B]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#5E7D8B]" />
                  {contact.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="mist-surface rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E7D8B]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => {
                      clearError('name')
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className="mt-2 w-full border-b border-[#43555E]/20 bg-transparent px-1 py-2.5 text-sm text-[#43555E] placeholder:text-[#43555E]/40 focus:border-[#5E7D8B] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#9b2c2c]">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E7D8B]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => {
                      clearError('email')
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className="mt-2 w-full border-b border-[#43555E]/20 bg-transparent px-1 py-2.5 text-sm text-[#43555E] placeholder:text-[#43555E]/40 focus:border-[#5E7D8B] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#9b2c2c]">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E7D8B]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formState.subject}
                  onChange={(e) => {
                    clearError('subject')
                    setFormState((s) => ({ ...s, subject: e.target.value }))
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Project idea, collaboration, or hello"
                  className="mt-2 w-full border-b border-[#43555E]/20 bg-transparent px-1 py-2.5 text-sm text-[#43555E] placeholder:text-[#43555E]/40 focus:border-[#5E7D8B] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-[#9b2c2c]">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E7D8B]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) => {
                    clearError('message')
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Tell me a little about what you are working on..."
                  className="mt-2 w-full resize-y border-b border-[#43555E]/20 bg-transparent px-1 py-2.5 text-sm text-[#43555E] placeholder:text-[#43555E]/40 focus:border-[#5E7D8B] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-[#9b2c2c]">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <MagneticButton
                  as="button"
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#43555E] px-6 py-3 text-sm font-medium text-[#F4F6F5] transition-colors hover:bg-[#526772]"
                >
                  <Send className="h-4 w-4" />
                  <span>{contact.submitLabel}</span>
                </MagneticButton>

                {submitted && (
                  <p role="status" className="text-xs font-medium text-[#43555E]">
                    Opening your email client (mailto fallback — no backend connected).
                  </p>
                )}
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
