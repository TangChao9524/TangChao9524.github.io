import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from './Icons'

/**
 * Bottom page switcher used by About and Work.
 * left/right: { to, label }
 */
export default function PageSwitch({ left, right, meta }) {
  return (
    <nav className="page-switch container" aria-label="页面切换" data-reveal>
      {left ? (
        <Link className="page-switch__link page-switch__link--muted" to={left.to}>
          <ArrowLeft size={15} />
          <span>{left.label}</span>
        </Link>
      ) : (
        <span />
      )}

      {meta && <span className="page-switch__meta">{meta}</span>}

      {right ? (
        <Link className="page-switch__link page-switch__link--accent" to={right.to}>
          <span>{right.label}</span>
          <ArrowRight size={15} />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}
