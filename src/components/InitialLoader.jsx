import { useEffect, useRef, useState } from 'react'
import Galaxy from './Galaxy'

const MIN_TOTAL = 1500
const MAX_TOTAL = 9000
const EXIT_MS = 700
const STAR_COLORS = ['#f2f2ee', '#d8ff3e', '#8f83ff', '#a5a5a0']

export default function InitialLoader() {
  const [phase, setPhase] = useState('loading')
  const finished = useRef(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('is-loading')

    // The static loader is painted with the HTML document. Once React has
    // taken over, remove it so there is only one animation running.
    const boot = document.getElementById('boot-loader')
    let bootFrame = requestAnimationFrame(() => {
      bootFrame = requestAnimationFrame(() => boot?.remove())
    })
    if (boot) boot.classList.add('is-behind-react')

    const timers = []
    const defer = (fn, ms) => {
      const id = window.setTimeout(fn, ms)
      timers.push(id)
      return id
    }

    const leave = () => {
      if (finished.current) return
      finished.current = true
      const wait = Math.max(0, MIN_TOTAL - performance.now())
      defer(() => {
        root.classList.remove('is-loading')
        setPhase('leaving')
        defer(() => setPhase('done'), EXIT_MS)
      }, wait)
    }

    const handleLoad = () => {
      Promise.resolve(document.fonts?.ready).then(leave).catch(leave)
    }

    if (document.readyState === 'complete') handleLoad()
    else window.addEventListener('load', handleLoad, { once: true })

    // Never let a stalled font or third-party resource hold the page hostage.
    defer(leave, Math.max(0, MAX_TOTAL - performance.now()))

    return () => {
      cancelAnimationFrame(bootFrame)
      window.removeEventListener('load', handleLoad)
      timers.forEach((id) => window.clearTimeout(id))
      root.classList.remove('is-loading')
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      className={`initial-loader${phase === 'leaving' ? ' is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Designer is adjusting pixels. Please do not close this page. Loading."
    >
      <div className="initial-loader__background" aria-hidden="true">
        <Galaxy
          density={1.15}
          glowIntensity={0.42}
          flareIntensity={1.05}
          starSpeed={0.46}
          starSize={1.15}
          speed={1}
          rotationSpeed={0.07}
          twinkleIntensity={0.42}
          layers={4}
          starColors={STAR_COLORS}
          opacity={0.88}
          mouseInteraction={false}
          mouseRepulsion={false}
          clickWarp={false}
          intro={false}
          transparent={false}
          backgroundColor="#050506"
          dpr={1.5}
          className="initial-loader__galaxy"
        />
      </div>
      <div className="initial-loader__scrim" aria-hidden="true" />
      <div className="initial-loader__grid" aria-hidden="true" />

      <div className="initial-loader__inner">
        <header className="initial-loader__top">
          <div className="initial-loader__brand">
            <span className="initial-loader__mark" aria-hidden="true" />
            TANG CHAO<sup>®</sup>
          </div>
          <div className="initial-loader__meta">
            <span>郑俊潮 / 视觉设计主管 / 产品视觉 × 产品品牌化 × 内容转化</span>
            <span>PORTFOLIO 2026</span>
          </div>
        </header>

        <div className="initial-loader__signal" aria-hidden="true">
          <span className="initial-loader__eyebrow">INITIALIZING VISUAL SYSTEM</span>
          <div className="initial-loader__pixels">
            {Array.from({ length: 25 }, (_, index) => (
              <i key={index} style={{ '--i': index }} />
            ))}
          </div>
          <span className="initial-loader__signal-label">
            <span>ADJUSTING PIXELS</span>
            <i />
            <span>调像素中</span>
          </span>
        </div>
      </div>
    </div>
  )
}
