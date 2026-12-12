import { createContext, useContext, useEffect, useState } from 'react'
import { products } from '../data/products'

const Ctx = createContext()
export const useShop = () => useContext(Ctx)
const load = key => { try { return JSON.parse(localStorage.getItem(key)) || [] } catch { return [] } }
const save = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* storage blocked */ } }

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => load('elvera-cart'))       // [{id, size, qty}]
  const [wishlist, setWish] = useState(() => load('elvera-wish'))  // [id]
  const [toast, setToast] = useState('')
  useEffect(() => save('elvera-cart', cart), [cart])
  useEffect(() => save('elvera-wish', wishlist), [wishlist])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2500)
    return () => clearTimeout(t)
  }, [toast])

  const same = (a, id, size) => a.id === id && a.size === size
  const addToCart = (p, size = '', qty = 1) => {
    setCart(c => c.some(i => same(i, p.id, size))
      ? c.map(i => same(i, p.id, size) ? { ...i, qty: i.qty + qty } : i)
      : [...c, { id: p.id, size, qty }])
    setToast(`${p.name} added to your cart`)
  }
  const changeQty = (id, size, d) => setCart(c => c.map(i => same(i, id, size) ? { ...i, qty: Math.max(1, i.qty + d) } : i))
  const remove = (id, size) => setCart(c => c.filter(i => !same(i, id, size)))
  const clear = () => setCart([])
  const toggleWish = p => {
    const had = wishlist.includes(p.id)
    setWish(had ? wishlist.filter(x => x !== p.id) : [...wishlist, p.id])
    setToast(had ? 'Removed from wishlist' : 'Saved to wishlist')
  }
  const items = cart.map(i => ({ ...i, product: products.find(p => p.id === i.id) })).filter(i => i.product)
  const count = items.reduce((s, i) => s + i.qty, 0)
  const total = items.reduce((s, i) => s + i.qty * i.product.price, 0)

  return (
    <Ctx.Provider value={{ items, count, total, wishlist, addToCart, changeQty, remove, toggleWish, clear }}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </Ctx.Provider>
  )
}
