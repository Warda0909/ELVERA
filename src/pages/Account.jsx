import { useState } from 'react'
export default function Account() {
  const [signup, setSignup] = useState(false)
  const [msg, setMsg] = useState('')
  return <section className="narrow"><h1>{signup ? 'Sign up' : 'Login'}</h1>
    <form className="stack" onSubmit={e => { e.preventDefault(); e.target.reset(); setMsg('Demo only: no account was created and no password was saved.') }}>
      {signup && <label>Full name<input required /></label>}
      <label>Email<input type="email" required /></label><label>Password<input type="password" minLength="6" required /></label>
      <button className="btn">{signup ? 'Sign up' : 'Login'}</button>
    </form>
    <button className="text" onClick={() => { setSignup(!signup); setMsg('') }}>{signup ? 'I already have an account' : 'Create an account'}</button>
    <p role="status">{msg}</p></section>
}
