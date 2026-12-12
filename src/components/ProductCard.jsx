import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useShop } from '../context/CartContext'
import { pkr } from '../data/products'
import Img from './Img'
import './ProductCard.css'

export function Price({ p }) {
  return <p className="price"><b>{pkr(p.price)}</b>
    {p.old > 0 && <><s>{pkr(p.old)}</s><em>{Math.round((1 - p.price / p.old) * 100)}% off</em></>}</p>
}
export const Stars = ({ n }) => <span className="stars" aria-label={`${n} out of 5 stars`}>{'★'.repeat(n)}{'☆'.repeat(5 - n)}</span>

export function Buy({ p }) {
  const { addToCart, toggleWish, wishlist } = useShop()
  const [size, setSize] = useState('')
  const [error, setError] = useState(false)
  const add = () => p.sizes.length && !size ? setError(true) : addToCart(p, size)
  return <>
    {p.sizes.length > 0 && <div className="sizes">
      {p.sizes.map(s => <button key={s} className={s === size ? 'on' : ''} aria-pressed={s === size}
        onClick={() => { setSize(s); setError(false) }}>{s}</button>)}
    </div>}
    {error && <small role="alert">Choose a size first.</small>}
    <div className="row">
      <button className="btn" onClick={add}>Add to cart</button>
      <button className="icon" aria-label="Toggle wishlist" onClick={() => toggleWish(p)}>
        <i className={`${wishlist.includes(p.id) ? 'fa-solid' : 'fa-regular'} fa-heart`} />
      </button>
    </div>
  </>
}

export default function ProductCard({ p }) {
  const [quick, setQuick] = useState(false)
  useEffect(() => {
    if (!quick) return
    const onKey = e => e.key === 'Escape' && setQuick(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [quick])
  return (
    <article className="card">
      <div className="photo">
        {(p.old > 0 || p.tags.includes('new')) && <span className="badge">{p.old > 0 ? 'Sale' : 'New arrival'}</span>}
        <Link to={`/product/${p.id}`}><Img src={p.image} alt={p.name} /></Link>
        <button className="quick" onClick={() => setQuick(true)}>Quick view</button>
      </div>
      <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
      <Stars n={p.rating} /><Price p={p} />
      <Buy p={p} />
      {quick && createPortal(<div className="overlay" onClick={() => setQuick(false)}>
        <div className="modal" role="dialog" aria-modal="true" aria-label={p.name} onClick={e => e.stopPropagation()}>
          <button className="icon close" aria-label="Close" onClick={() => setQuick(false)}>✕</button>
          <Img src={p.image} alt={p.name} />
          <div><h2>{p.name}</h2><p>{p.desc}</p><Stars n={p.rating} /><Price p={p} /><Buy p={p} />
            <Link to={`/product/${p.id}`}>View full details</Link></div>
        </div>
      </div>, document.body)}
    </article>
  )
}
export const Grid = ({ list }) => <div className="grid">{list.map(p => <ProductCard key={p.id} p={p} />)}</div>
