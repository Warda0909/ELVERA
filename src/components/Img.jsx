export default function Img({ src, alt, ...rest }) {
  return <img src={src} alt={alt} loading="lazy"
    onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/fallback.svg' }} {...rest} />
}
