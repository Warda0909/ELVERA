import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Grid } from '../components/ProductCard'
import { products, pkr } from '../data/products'

export default function Products({ category }) {
  const [params] = useSearchParams()
  const q = (params.get('q') || '').toLowerCase()
  const tag = params.get('tag')
  const wanted = params.get('type')
  const [cat, setCat] = useState('All')
  const [type, setType] = useState('All')
  const [max, setMax] = useState(50000)
  const [sort, setSort] = useState('featured')
  const fixed = category || params.get('cat')
  useEffect(() => { setCat(fixed || 'All'); setType(wanted || 'All'); setMax(50000) }, [fixed, q, tag, wanted])

  const inCat = products.filter(p => cat === 'All' || p.category === cat)
  const list = inCat.filter(p =>
    (type === 'All' || p.type === type) && p.price <= max &&
    `${p.name} ${p.type} ${p.category}`.toLowerCase().includes(q) &&
    (!tag || (tag === 'sale' ? p.old > 0 : p.tags.includes(tag))))
  if (sort === 'low') list.sort((a, b) => a.price - b.price)
  if (sort === 'high') list.sort((a, b) => b.price - a.price)
  if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)

  const title = q ? `Results for “${q}”` : tag === 'new' ? 'New arrivals' : tag === 'sale' ? 'Special offers'
    : tag === 'best' ? 'Best sellers' : tag ? 'Featured collection' : cat === 'All' ? 'All collections' : cat
  const types = [...new Set(list.map(p => p.type))]
  return <section>
    <h1>{title}</h1>
    <div className="filters">
      {!category && <label>Category<select value={cat} onChange={e => { setCat(e.target.value); setType('All') }}>
        {['All', ...new Set(products.map(p => p.category))].map(c => <option key={c}>{c}</option>)}</select></label>}
      <label>Style<select value={type} onChange={e => setType(e.target.value)}>
        {['All', ...new Set(inCat.map(p => p.type))].map(t => <option key={t}>{t}</option>)}</select></label>
      <label>Up to {pkr(max)}<input type="range" min="2000" max="50000" step="500" value={max} onChange={e => setMax(+e.target.value)} /></label>
      <label>Sort by<select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="featured">Featured</option><option value="low">Price: low to high</option>
        <option value="high">Price: high to low</option><option value="rating">Top rated</option></select></label>
    </div>
    {!list.length && <p>No products match. Raise the price limit or try another search.</p>}
    {type === 'All' && sort === 'featured' && !q && !tag
      ? types.map(t => <div key={t}><h2>{t}</h2><Grid list={list.filter(p => p.type === t)} /></div>)
      : <Grid list={list} />}
  </section>
}
