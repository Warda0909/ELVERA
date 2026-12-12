import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { Buy, Price, Stars, Grid } from '../components/ProductCard'
import Img from '../components/Img'

export default function ProductDetails() {
  const p = products.find(x => x.id === Number(useParams().id))
  if (!p) return <section><h1>Product not found</h1><Link to="/shop">Browse all products</Link></section>
  return <>
    <section className="detail" key={p.id}>
      <div className="photo"><Img src={p.image} alt={p.name} /></div>
      <div><h1>{p.name}</h1><p>{p.type}</p><Stars n={p.rating} /><Price p={p} />
        <p>{p.desc}</p><Buy p={p} /></div>
    </section>
    <section><h2>You may also like</h2><Grid list={products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4)} /></section>
  </>
}
