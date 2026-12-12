import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/CartContext'
import { pkr } from '../data/products'
export default function Checkout() {
  const { items, total, clear } = useShop()
  const [name, setName] = useState('')
  const [done, setDone] = useState('')
  const submit = e => { e.preventDefault(); setDone(name.trim()); clear() }
  if (done) return <section className="narrow"><h1>Thank you, {done}</h1>
    <p>This is a demo checkout, so no order was sent and no payment was taken.</p><Link className="btn" to="/">Back to home</Link></section>
  if (!items.length) return <section className="narrow"><h1>Checkout</h1><p>Your cart is empty. <Link to="/dresses">Shop dresses</Link></p></section>
  return <section className="detail">
    <form className="stack" onSubmit={submit}><h1>Checkout</h1>
      <label>Full name<input required pattern=".*\S.*" value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Email<input type="email" required /></label>
      <label>Phone<input type="tel" required pattern="[0-9+ \-]{10,15}" title="10 to 15 digits" /></label>
      <label>Address<textarea rows="3" required /></label><label>City<input required /></label>
      <p>Payment: cash on delivery</p><button className="btn">Place order</button>
    </form>
    <aside><h2>Order summary</h2>
      {items.map(i => <p key={i.id + i.size}>{i.qty} × {i.product.name} {i.size && `(${i.size})`}: {pkr(i.qty * i.product.price)}</p>)}
      <h3>Total: {pkr(total)}</h3></aside>
  </section>
}
