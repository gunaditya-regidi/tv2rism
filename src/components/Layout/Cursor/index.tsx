'use client'
import { useEffect, useState } from 'react'

export default function CursorFollower() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Disable on touch devices (iOS / Android)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    setIsVisible(true)

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      // Expand cursor on interactive tags
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.closest('.bento-service-card') ||
        target.closest('.orbit-outer-node') ||
        target.closest('.orbit-mid-node') ||
        target.closest('.orbit-inner-node')

      setHovered(!!isInteractive)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      style={{
        transform: `translate3d(${position.x - (hovered ? 24 : 12)}px, ${position.y - (hovered ? 24 : 12)}px, 0)`,
        width: hovered ? '48px' : '24px',
        height: hovered ? '48px' : '24px',
        backgroundColor: hovered ? 'rgba(249, 206, 99, 0.12)' : 'transparent',
        borderColor: hovered ? 'rgba(202, 160, 81, 0.8)' : 'rgba(143, 78, 21, 0.35)',
      }}
      className="fixed top-0 left-0 rounded-full border-1.5 pointer-events-none z-999 transition-all duration-300 ease-out"
    />
  )
}
