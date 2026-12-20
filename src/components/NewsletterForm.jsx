import { useState } from 'react'
import { site } from '../data/site'

export default function NewsletterForm({ dark = false }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('sending')
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${site.mailingListEmail}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email,
          _subject: 'New BMRS mailing list signup',
          _template: 'table',
          _captcha: 'false',
        }),
      })
      if (!response.ok) throw new Error('Signup failed')
      setStatus('sent')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <p className={`text-lg font-semibold ${dark ? 'text-white' : 'text-navy'}`} role="status">
        Thanks, you’re on the list! We’ll let you know about upcoming open houses.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="newsletter-email">
          Email
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          className={`min-h-12 w-full min-w-0 flex-1 rounded-sm border px-4 text-base outline-none ring-gold/40 focus:ring-2 sm:text-sm ${
            dark ? 'border-white/20 bg-white/10 text-white placeholder:text-white/50' : 'border-parchment bg-white text-navy'
          }`}
        />
        <button type="submit" disabled={status === 'sending'} className={`${dark ? 'btn-gold' : 'btn-primary'} w-full disabled:opacity-60 sm:w-auto`}>
          {status === 'sending' ? 'Signing up…' : 'Keep me posted'}
        </button>
      </div>
      {status === 'error' && (
        <p className={`mt-3 text-sm ${dark ? 'text-white/90' : 'text-barn'}`} role="alert">
          Something went wrong. Please try again, or email us at {site.email}.
        </p>
      )}
    </form>
  )
}
