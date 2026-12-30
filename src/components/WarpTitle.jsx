import { useEffect, useRef, useState } from 'react'
import WarpText from './WarpText'

export default function WarpTitle({ text, className = '', style, eager = false, ...rest }) {
  const slotRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (visible) return undefined

    let timeoutId
    let observer

    const show = () => setVisible(true)

    if (eager) {
      // Paint the real text first; the WebGL glass layer arrives after the first screen.
      timeoutId = window.setTimeout(show, 800)
    } else if (typeof IntersectionObserver === 'undefined') {
      show()
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setVisible(true)
            observer.disconnect()
          }
        },
        { rootMargin: '180px 0px' },
      )
      if (slotRef.current) observer.observe(slotRef.current)
    }

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId)
      observer?.disconnect()
    }
  }, [eager, visible])

  if (!visible) {
    return (
      <span
        ref={slotRef}
        className="warp-title-slot"
        style={{ height: style?.height || '1.14em', minHeight: 0 }}
      >
        <span className="warp-title-fallback" aria-hidden="true">
          {text}
        </span>
      </span>
    )
  }

  return (
    <WarpText
      text={text}
      className={`warp-title${className ? ` ${className}` : ''}`}
      fontFamily="inherit"
      fontSize="inherit"
      fontWeight={400}
      letterSpacing="-0.035em"
      lineHeight={0.88}
      warpStrength={0.06}
      warpScale={1.8}
      speed={0.32}
      lens="bulge"
      pointerInfluence={0.34}
      pointerStrength={0.28}
      refraction={0.012}
      chromatic={0.28}
      idleDrift={0.16}
      ripple
      clickRipple
      intro
      style={{ height: '1.14em', minHeight: 0, ...style }}
      {...rest}
    />
  )
}
