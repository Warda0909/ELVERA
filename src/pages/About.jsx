import { u } from '../data/products'
import Img from '../components/Img'
const blocks = [
  ['Our story','ELVÉRA began with a simple belief: elegance lives in the details. A clean seam, a balanced heel and a clasp that closes softly can change how a woman feels.'],
  ['Our philosophy','Fashion should express your personality, not hide it. We favour graceful shapes that you will want to wear again.'],
  ['Our mission','To make refined, confident dressing easy, from everyday linen to evening velvet.'],
  ['Our vision','To be a fashion house that women everywhere recognise for its care and grace.'],
  ['Why choose us','A considered edit, clear prices in PKR, and dresses, heels and finishing pieces that work together.']
]
export default function About() {
  return <section className="detail"><div className="photo"><Img src={u('1766365350371-655edd36e7b8')} alt="Woman in a white dress" />
      <Img src={u('1616837874254-8d5aaa63e273')} alt="Woman in a black blazer" /></div>
    <div><h1>Elegance in every detail</h1>{blocks.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div></section>
}
