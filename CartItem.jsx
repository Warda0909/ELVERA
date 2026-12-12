import { useShop } from '../context/CartContext'
import { pkr } from '../data/products'
import Img from './Img'
export default function CartItem({ item: { id, size, qty, product: p } }) {
  const { changeQty, remove } = useShop()
  return <div className="line-item">
    <Img src={p.image} alt={p.name} />
    <div><h3>{p.name}</h3>{size && <p>Size {size}</p>}<p>{pkr(p.price * qty)}</p>
      <div className="row"><button className="icon" aria-label="Decrease quantity" onClick={() => changeQty(id, size, -1)}>−</button>
        <span>{qty}</span><button className="icon" aria-label="Increase quantity" onClick={() => changeQty(id, size, 1)}>+</button>
        <button className="text" onClick={() => remove(id, size)}>Remove</button></div></div>
  </div>
}
