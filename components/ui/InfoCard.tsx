'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface InfoCardProps {
  title: string
  description: string
  position: 'left' | 'right'
  step: number
}

export function InfoCard({ title, description, position, step }: InfoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cardRef.current) return

    // Animación de entrada más rápida y sincronizada
    gsap.fromTo(
      cardRef.current,
      {
        opacity: 0,
        x: position === 'left' ? -80 : 80,
        y: 30,
        scale: 0.95,
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.6, // Más rápido (era 1)
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 70%', // Empieza antes (era 80%)
          end: 'top 40%', // Termina antes (era 50%)
          toggleActions: 'play none none reverse',
          scrub: 0.5, // Sincronización con scroll
        },
      }
    )
  }, [position])

  return (
    <div
      ref={cardRef}
      className={`absolute ${
        position === 'left' ? 'left-4 md:left-16 lg:left-32' : 'right-4 md:right-16 lg:right-32'
      } max-w-xs md:max-w-md top-1/2 -translate-y-1/2`}
      style={{ marginTop: `${(step - 0.5) * 100}vh` }}
    >
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-500">
        {/* Número de paso - diseño minimalista */}
        <div className="absolute -top-3 -left-3 md:-top-4 md:-left-4 w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
          <span className="text-[#1e3052] text-xl md:text-2xl font-bold tracking-tight">{step}</span>
        </div>

        {/* Línea decorativa */}
        <div className="w-12 md:w-16 h-1 bg-[#d7df23] mb-4 md:mb-6 rounded-full"></div>

        {/* Contenido */}
        <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 md:mb-5 leading-tight tracking-tight drop-shadow-lg" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>
          {title}
        </h3>
        <p className="text-base md:text-lg lg:text-xl text-white/90 leading-relaxed font-light drop-shadow-md" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
          {description}
        </p>
      </div>
    </div>
  )
}
