import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'
export const Social = () => <p className="social">
  {['instagram','facebook','pinterest','tiktok'].map(s => <a key={s} href={`https://www.${s}.com`} target="_blank" rel="noreferrer" aria-label={s}><i className={`fa-brands fa-${s}`} /></a>)}</p>

export default function Footer() {
  const [done, setDone] = useState(false)
  return <footer>
    <div><h2>ELVÉRA</h2><p>Elegance Begins With You.</p><Social /></div>
    <div><h4>Quick links</h4><Link to="/">Home</Link><Link to="/about">About us</Link><Link to="/wishlist">Wishlist</Link></div>
    <div><h4>Shop</h4><Link to="/dresses">Dresses</Link><Link to="/heels">Heels &amp; Shoes</Link><Link to="/bags">Bags</Link><Link to="/jewellery">Jewellery</Link><Link to="/watches">Watches</Link></div>
    <div><h4>Customer support</h4><Link to="/contact">Contact us</Link><Link to="/cart">Your cart</Link><Link to="/account">Your account</Link>
      <p>hello@elvera.example</p></div>
    <div><h4>Newsletter</h4>
      {done ? <p role="status">Thank you. This demo does not send email yet.</p> :
        <form onSubmit={e => { e.preventDefault(); setDone(true) }}>
          <input type="email" required placeholder="Your email" aria-label="Your email" /><button className="btn">Subscribe</button></form>}
    </div>
    <p className="copy">© {new Date().getFullYear()} ELVÉRA. All rights reserved.</p>
  </footer>
}
