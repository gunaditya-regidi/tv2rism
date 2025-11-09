'use client'
import { useEffect, useRef, useState } from 'react'

interface LazyVideoProps {
  videoId: string
  title: string
}

const LazyVideo = ({ videoId, title }: LazyVideoProps) => {
  const [isInView, setIsInView] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Load the video when it comes into view
        if (entry.isIntersecting) {
          setIsInView(true)
          // Once loaded, stop observing
          if (containerRef.current) {
            observer.unobserve(containerRef.current)
          }
        }
      },
      {
        // Load when video is 100px away from viewport
        rootMargin: '100px',
        threshold: 0
      }
    )

    if (containerRef.current) {
      const currentRef = containerRef.current
      observer.observe(currentRef)
      return () => observer.unobserve(currentRef)
    }
  }, [])

  return (
    <div ref={containerRef} className="aspect-video bg-dark_grey/50 rounded-lg">
      {isInView ? (
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="animate-pulse flex space-x-4">
            <div className="w-12 h-12 bg-dark_grey/30 rounded-full"></div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LazyVideo