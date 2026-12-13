import { Link } from '../lib/router'
import type { Temple } from '../types'
import { TempleImage } from './TempleImage'

function Overlay({ temple, big = false }: { temple: Temple; big?: boolean }) {
  return (
    <div className="card-overlay">
      <p className="card-kicker">{temple.region} · {temple.country}</p>
      <h3 className={big ? 'card-title card-title-big' : 'card-title'}>{temple.name}</h3>
      <p className="card-meta">{temple.religions.join(' · ')}</p>
    </div>
  )
}

export function TempleCard({
  temple,
  defer = true,
  variant = 'grid',
}: {
  temple: Temple
  defer?: boolean
  variant?: 'grid' | 'row' | 'featured'
}) {
  if (variant === 'featured') {
    return (
      <article className={defer ? 'cv-auto' : ''}>
        <Link to={{ name: 'temple', id: temple.id }} className="photo-card photo-card-wide group">
          <TempleImage src={temple.heroImage} alt={temple.name} aspect="hero" className="photo-card-img" />
          <Overlay temple={temple} big />
          <span className="card-cta">Visit guide →</span>
        </Link>
      </article>
    )
  }
  if (variant === 'row') {
    return (
      <article className={defer ? 'cv-auto' : ''}>
        <Link to={{ name: 'temple', id: temple.id }} className="photo-card photo-card-tall group">
          <TempleImage src={temple.heroImage} alt={temple.name} aspect="tall" className="photo-card-img" />
          <Overlay temple={temple} />
        </Link>
      </article>
    )
  }
  return (
    <article className={defer ? 'cv-auto' : ''}>
      <Link to={{ name: 'temple', id: temple.id }} className="photo-card group">
        <TempleImage src={temple.heroImage} alt={temple.name} aspect="tall" className="photo-card-img" />
        <Overlay temple={temple} />
      </Link>
    </article>
  )
}
