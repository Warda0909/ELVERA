import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { products, link } from '../data/products'
import './Navbar.css'
import { useShop } from '../context/CartContext'

const links = [['Home','/'],['Dresses','/dresses'],['Heels & Shoes','/heels'],['Bags','/bags'],['Jewellery','/jewellery'],
  ['Watches','/watches'],['New Arrivals','/shop?tag=new'],['About Us','/about'],['Contact Us','/contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const { count, wishlist } = useShop()
  const go = useNavigate()
  const search = e => { e.preventDefault(); go(`/shop?q=${encodeURIComponent(q.trim())}`); setOpen(false) }
  return <header>
    <div className="top">
      <button className="icon burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i className="fa-solid fa-bars" /></button>
      <Link to="/" className="logo">ELVÉRA</Link>
      <form className="search" onSubmit={search}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search dresses, heels, bags" aria-label="Search products" />
        <button className="icon" aria-label="Search"><i className="fa-solid fa-magnifying-glass" /></button>
      </form>
      <nav className="tools">
        <Link to="/account" aria-label="Login or sign up"><i className="fa-regular fa-user" /></Link>
        <Link to="/wishlist" aria-label="Wishlist"><i className="fa-regular fa-heart" /><sup>{wishlist.length}</sup></Link>
        <Link to="/cart" aria-label="Cart"><i className="fa-solid fa-bag-shopping" /><sup>{count}</sup></Link>
      </nav>
    </div>
    <nav className={`menu ${open ? 'open' : ''}`}>
      {links.map(([t, to]) => <NavLink key={t} to={to} onClick={() => setOpen(false)}
        className={to.includes('?') ? 'plain' : undefined}>{t}</NavLink>)}
      <details className="drop"><summary>Categories</summary><div>
        {[...new Set(products.map(p => p.category))].map(c => <p key={c}><b>{c}</b>
          {products.filter(p => p.category === c).map(p => <Link key={p.id} to={`${link(c)}?type=${encodeURIComponent(p.type)}`}
            onClick={e => { e.currentTarget.closest('details').open = false; setOpen(false) }}>{p.type}</Link>)}</p>)}
      </div></details>
    </nav>
  </header>
}
