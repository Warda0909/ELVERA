import { Link } from 'react-router-dom'
import { useShop } from '../context/CartContext'
import { pkr } from '../data/products'
import CartItem from '../components/CartItem'
export default function Cart() {
  const { items, total } = useShop()
  return <section className="narrow"><h1>Your cart</h1>
    {!items.length && <p>Your cart is empty. <Link to="/dresses">Shop dresses</Link></p>}
    {items.map(i => <CartItem key={i.id + i.size} item={i} />)}
    {items.length > 0 && <><h2>Total: {pkr(total)}</h2><Link className="btn" to="/checkout">Checkout</Link></>}
  </section>
}
