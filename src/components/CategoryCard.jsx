import { Link } from 'react-router-dom'
import Img from './Img'
export default function CategoryCard({ title, image, to }) {
  return <Link to={to} className="category"><Img src={image} alt={title} />
    <div><h3>{title}</h3><span className="btn light">Explore collection</span></div></Link>
}
