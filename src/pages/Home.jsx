import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import CategoryCard from '../components/CategoryCard'
import Img from '../components/Img'
import { Grid } from '../components/ProductCard'
import { products, u, link } from '../data/products'

// Category tiles use their own photos, so no product photo is repeated here.
const tiles = [['Dresses','1610209740880-6ecc4b20ea78'],['Heels & Shoes','1573100925118-870b8efc799d'],['Bags','1584917865442-de89df76afd3'],
  ['Jewellery','1573408301185-9146fe634ad0'],['Watches','1524805444758-089113d48a6d']]
const Row = ({ title, tag }) => <section><h2>{title}</h2>
  <Grid list={products.filter(p => p.tags.includes(tag)).slice(0, 4)} />
  <p className="center"><Link className="btn line" to={`/shop?tag=${tag}`}>View all</Link></p></section>
const Banner = ({ photo, title, text, to }) => <section className="banner">
  <Img src={u(photo)} alt="" /><div><h2>{title}</h2><p>{text}</p><Link className="btn" to={to}>Shop now</Link></div></section>

export default function Home() {
  return <>
    <Hero />
    <section><h2>Featured collections</h2><div className="cats">
      {tiles.map(([c, id]) => <CategoryCard key={c} title={c} image={u(id)} to={link(c)} />)}</div></section>
    <Row title="New arrivals" tag="new" />
    <Banner photo="1765871424529-14c515b1f4f5" title="The sale edit" text="Reduced prices on selected gowns, heels and bags." to="/shop?tag=sale" />
    <Row title="Best sellers" tag="best" />
    <Row title="Trending now" tag="trending" />
    <Banner photo="1766365350485-72904d0529a7" title="Occasion dressing" text="Gowns for the evenings you will remember." to="/dresses" />
  </>
}
