import { useState } from 'react'
import { links } from '../links'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  async function send(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '3fbd8f69-b4b0-4ee5-8565-140594bd2bea',
          ...Object.fromEntries(new FormData(form)),
        }),
      })
      const { success } = await res.json()
      if (!success) throw new Error('rejected')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form onSubmit={send}>
      <label>Name<input id="name" name="name" autoComplete="name" required /></label>
      <label>Email<input id="email" name="email" type="email" autoComplete="email" required /></label>
      <label>Message<textarea id="message" name="message" rows="5" required /></label>
      {/* Hidden from people. Web3Forms drops messages where a bot ticks it. */}
      <input className="trap" type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send message'}</button>
      <p role="status">
        {status === 'sent' && "Message sent."}
        {status === 'failed' && <>The message could not be sent. Please email {links.email} instead.</>}
      </p>
    </form>
  )
}
