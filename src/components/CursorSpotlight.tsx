'use client'
import { useEffect, useRef } from 'react'

export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMove = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`
      el.style.top = `${e.clientY}px`
    }

    const handleEnter = () => { el.style.opacity = '1' }
    const handleLeave = () => { el.style.opacity = '0' }

    window.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseenter', handleEnter)
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseenter', handleEnter)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return <div ref={ref} className="cursor-spotlight" style={{ opacity: 0 }} />
}
