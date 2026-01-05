'use client'

import { useEffect, useRef, useMemo } from 'react'
import { gsap } from 'gsap'
import { COLORS } from '@/lib/utils/constants'

interface Dot {
  id: number
  size: number
  left: number
  top: number
  opacity: number
}

export function AnimatedDots() {
  const containerRef = useRef<HTMLDivElement>(null)

  const dots = useMemo<Dot[]>(() => 
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      size: Math.random() * 150 + 100, // Entre 100 y 250px
      left: Math.random() * 100,
      top: Math.random() * 100,
      opacity: Math.random() * 0.15 + 0.05, // Entre 0.05 y 0.2
    })),
    []
  )

  useEffect(() => {
    if (!containerRef.current) return

    const dotElements = containerRef.current.querySelectorAll('.animated-dot')
    const ctx = gsap.context(() => {
      dotElements.forEach((dot, index) => {
        gsap.to(dot, {
          x: 'random(-100, 100)',
          y: 'random(-100, 100)',
          duration: 'random(15, 25)',
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: index * 0.5,
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    >
      {dots.map((dot) => (
        <div
          key={dot.id}
          className="animated-dot absolute rounded-full"
          style={{
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            left: `${dot.left}%`,
            top: `${dot.top}%`,
            backgroundColor: COLORS.primary,
            opacity: dot.opacity,
            filter: 'blur(40px)',
          }}
        />
      ))}
    </div>
  )
}
