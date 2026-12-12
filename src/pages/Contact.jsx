import { useState } from 'react'
import { Social } from '../components/Footer'
export default function Contact() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const submit = e => {
    e.preventDefault()
    const short = [...new FormData(e.target).values()].some(v => v.trim().length < 2)
    setError(short ? 'Fill in every field with at least 2 characters.' : ''); setSent(!short)
    if (!short) e.target.reset()
  }
  return <section className="narrow"><h1>Contact us</h1>
    <p>Email: <a href="mailto:hello@elvera.example">hello@elvera.example</a></p><Social />
    <form className="stack" onSubmit={submit}>
      <label>Full name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label>
      <label>Subject<input name="subject" required /></label><label>Message<textarea name="message" rows="5" required /></label>
      <button className="btn">Send message</button>
    </form>
    {error && <p role="alert">{error}</p>}
    <p>Customer support: Monday to Saturday.</p>
    {sent && <p role="status">Form checked. This demo has no server, so nothing was sent.</p>}
  </section>
}
