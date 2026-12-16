import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let frame = 0

    const onMove = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }
      document.body.classList.add('has-cursor')
      schedule()
    }

    const onOver = (event) => {
      const hit = event.target.closest('a, button, [data-cursor]')
      ringRef.current?.classList.toggle('is-hover', Boolean(hit))
    }

    const onLeave = () => document.body.classList.remove('has-cursor')

    const loop = () => {
      frame = 0
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      // Stop the loop once the ring has settled; pointer movements restart it.
      if (Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1) {
        frame = window.requestAnimationFrame(loop)
      }
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    frame = window.requestAnimationFrame(loop)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.body.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <span className="cursor cursor--dot" ref={dotRef} aria-hidden="true" />
      <span className="cursor cursor--ring" ref={ringRef} aria-hidden="true" />
    </>
  )
}
