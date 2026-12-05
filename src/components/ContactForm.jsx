import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { AlertCircle, ArrowRight, Check, FileText, Loader2, Mail, MessageSquare, User } from 'lucide-react'
import { CONTACT_EMAIL } from '../data/socialLinks'
import { ContactConfigurationError, sendContactMessage } from '../services/contactService'

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
  company: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactForm() {
  const prefersReducedMotion = useReducedMotion()
  const mountedAtRef = useRef(0)

  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('')
  const [isConfigMissing, setIsConfigMissing] = useState(false)

  useEffect(() => {
    mountedAtRef.current = Date.now()
  }, [])

  const validate = (data) => {
    const nextErrors = {}
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!data.message.trim()) {
      nextErrors.message = 'Please enter a message.'
    }
    return nextErrors
  }

  const handleChange = (field) => (e) => {
    const val = e.target.value
    setValues((prev) => ({ ...prev, [field]: val }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
    if (status === 'error') {
      setStatus('idle')
      setFeedback('')
      setIsConfigMissing(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return

    const validationErrors = validate(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('submitting')
    setFeedback('')
    setIsConfigMissing(false)

    try {
      await sendContactMessage({
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
        honeypot: values.company,
        mountedAt: mountedAtRef.current,
      })

      setStatus('success')
      setValues(INITIAL_VALUES)
      setErrors({})
      setFeedback('Your message has been sent. Krushna will get back to you soon.')
    } catch (err) {
      setStatus('error')
      setIsConfigMissing(err instanceof ContactConfigurationError)
      setFeedback(
        err instanceof Error ? err.message : 'Something went wrong while sending your message.'
      )
    }
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel-bento relative overflow-hidden rounded-[26px] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.88)] sm:rounded-[30px] sm:p-9 lg:p-10"
    >
      {/* Subtle blue left & golden right glass reflections inside form panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(56, 189, 248, 0.04) 45%, rgba(0, 0, 0, 0) 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-16 h-72 w-72 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(251, 191, 36, 0.18) 0%, rgba(245, 158, 11, 0.04) 45%, rgba(0, 0, 0, 0) 72%)',
        }}
      />

      {status === 'success' ? (
        <div className="relative z-10 flex min-h-[340px] flex-col items-start justify-center rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-9">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/40 bg-amber-400/12 text-amber-200 shadow-[0_0_24px_rgba(251,191,36,0.25)]">
            <Check className="h-5 w-5" />
          </span>
          <h3 className="mt-5 font-serif text-3xl font-semibold italic text-white">
            Message Sent
          </h3>
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-300/90">
            {feedback}
          </p>
          <button
            type="button"
            onClick={() => {
              setStatus('idle')
              setFeedback('')
            }}
            className="glass-pill-border mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-wider text-white uppercase transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span>Send another message</span>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-4">
          {/* Basic spam honeypot field — hidden from human users */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] opacity-0">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={values.company}
              onChange={handleChange('company')}
            />
          </div>

          {/* Your Name */}
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Your Name
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your Name"
                value={values.name}
                onChange={handleChange('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className="w-full rounded-xl border border-white/[0.12] bg-black/45 py-3.5 pr-4 pl-11 text-sm text-white placeholder-zinc-400/80 backdrop-blur-md transition-all duration-300 focus:border-sky-400/60 focus:bg-black/60 focus:shadow-[0_0_20px_rgba(56,189,248,0.14)] focus:outline-none"
              />
            </div>
            {errors.name && (
              <p id="contact-name-error" className="mt-1.5 text-xs text-amber-300/90">
                {errors.name}
              </p>
            )}
          </div>

          {/* Your Email */}
          <div>
            <label htmlFor="contact-email" className="sr-only">
              Your Email
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Your Email"
                value={values.email}
                onChange={handleChange('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className="w-full rounded-xl border border-white/[0.12] bg-black/45 py-3.5 pr-4 pl-11 text-sm text-white placeholder-zinc-400/80 backdrop-blur-md transition-all duration-300 focus:border-sky-400/60 focus:bg-black/60 focus:shadow-[0_0_20px_rgba(56,189,248,0.14)] focus:outline-none"
              />
            </div>
            {errors.email && (
              <p id="contact-email-error" className="mt-1.5 text-xs text-amber-300/90">
                {errors.email}
              </p>
            )}
          </div>

          {/* Subject (Optional) */}
          <div>
            <label htmlFor="contact-subject" className="sr-only">
              Subject (Optional)
            </label>
            <div className="relative">
              <FileText
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Subject (Optional)"
                value={values.subject}
                onChange={handleChange('subject')}
                className="w-full rounded-xl border border-white/[0.12] bg-black/45 py-3.5 pr-4 pl-11 text-sm text-white placeholder-zinc-400/80 backdrop-blur-md transition-all duration-300 focus:border-amber-300/55 focus:bg-black/60 focus:shadow-[0_0_20px_rgba(245,176,65,0.12)] focus:outline-none"
              />
            </div>
          </div>

          {/* Your Message */}
          <div>
            <label htmlFor="contact-message" className="sr-only">
              Your Message
            </label>
            <div className="relative">
              <MessageSquare
                className="pointer-events-none absolute top-4 left-4 h-4 w-4 text-zinc-400"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Your Message"
                value={values.message}
                onChange={handleChange('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="w-full resize-none rounded-xl border border-white/[0.12] bg-black/45 py-3.5 pr-4 pl-11 text-sm text-white placeholder-zinc-400/80 backdrop-blur-md transition-all duration-300 focus:border-amber-300/55 focus:bg-black/60 focus:shadow-[0_0_22px_rgba(245,176,65,0.14)] focus:outline-none"
              />
            </div>
            {errors.message && (
              <p id="contact-message-error" className="mt-1.5 text-xs text-amber-300/90">
                {errors.message}
              </p>
            )}
          </div>

          {/* Error Feedback Banner */}
          {status === 'error' && feedback && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-100"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <div>
                <p>{feedback}</p>
                {isConfigMissing && (
                  <p className="mt-1 text-zinc-300">
                    In the meantime, you can email directly at{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-sky-300 underline underline-offset-2 hover:text-sky-200"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="glass-pill-border group flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium text-white shadow-[0_0_26px_rgba(56,189,248,0.16),0_0_26px_rgba(245,176,65,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(56,189,248,0.28),0_0_32px_rgba(245,176,65,0.28)] disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-sky-300" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <ArrowRight
                    className="h-4 w-4 text-amber-200 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.8}
                  />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </motion.div>
  )
}
