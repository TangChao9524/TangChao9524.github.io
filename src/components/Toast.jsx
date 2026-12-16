import { Check } from './Icons'

export default function Toast({ message }) {
  return (
    <div className={`toast${message ? ' is-visible' : ''}`} role="status" aria-live="polite">
      <Check size={14} />
      <span>{message || ''}</span>
    </div>
  )
}
