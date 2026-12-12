import { Link } from 'react-router-dom'
import { useShop } from '../context/CartContext'
import { products } from '../data/products'
import { Grid } from '../components/ProductCard'
export default function Wishlist() {
  const { wishlist } = useShop()
  const list = products.filter(p => wishlist.includes(p.id))
  return <section><h1>Your wishlist</h1>
    {list.length ? <Grid list={list} /> : <p>Tap a heart to save a piece here. <Link to="/shop">Browse products</Link></p>}</section>
}
