// Contact submission service decoupled from UI components.
// Configure one of the following in a local `.env` file (never commit private keys):
//   VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id
//   VITE_WEB3FORMS_ACCESS_KEY=your_public_web3forms_key

export const MIN_SUBMIT_DELAY_MS = 2500

export class ContactConfigurationError extends Error {
  constructor(message) {
    super(message)
    this.name = 'ContactConfigurationError'
  }
}

export async function sendContactMessage({ name, email, subject, message, honeypot, mountedAt }) {
  // Basic spam protection: honeypot trap & automated instant-submission guard
  if (honeypot && honeypot.trim().length > 0) {
    throw new Error('Submission blocked by spam protection.')
  }

  if (mountedAt && Date.now() - mountedAt < MIN_SUBMIT_DELAY_MS) {
    throw new Error('Please take a moment before submitting your message.')
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
  const web3formsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()

  if (!endpoint && !web3formsKey) {
    throw new ContactConfigurationError(
      'Email service is not configured yet. Add VITE_CONTACT_ENDPOINT or VITE_WEB3FORMS_ACCESS_KEY to your .env file.'
    )
  }

  const targetUrl = endpoint || 'https://api.web3forms.com/submit'
  const payload = endpoint
    ? {
        name: name.trim(),
        email: email.trim(),
        subject: subject?.trim() || 'Portfolio Contact Inquiry',
        message: message.trim(),
      }
    : {
        access_key: web3formsKey,
        from_name: name.trim(),
        email: email.trim(),
        subject: subject?.trim() || 'Portfolio Contact Inquiry',
        message: message.trim(),
      }

  const response = await fetch(targetUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    let errorDetail = 'Unable to deliver your message right now. Please try again.'
    try {
      const data = await response.json()
      if (data?.message) errorDetail = data.message
      else if (data?.error) errorDetail = data.error
    } catch {
      // Ignore JSON parsing error on non-JSON failure responses
    }
    throw new Error(errorDetail)
  }

  const result = await response.json().catch(() => ({ ok: true }))
  if (result && result.success === false) {
    throw new Error(result.message || 'Email delivery service rejected the request.')
  }

  return result
}
