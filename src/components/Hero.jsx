import { Link } from 'react-router-dom'
import { u } from '../data/products'
import Img from './Img'
import './Hero.css'
export default function Hero() {
  return <section className="hero">
    <Img src={u('1765871421201-e06df489fb52').replace('w=700', 'w=1800')} alt="Woman in a shimmering blue gown" loading="eager" />
    <div>
      <p className="brand">ELVÉRA</p><h1>Discover Your Signature Style.</h1><p>Elegance Begins With You.</p>
      <Link className="btn" to="/shop">Shop now</Link><Link className="btn light" to="/dresses">Explore collection</Link>
    </div>
  </section>
}
