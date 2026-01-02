'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function CSSCylinder() {
  const cylinderRef = useRef<HTMLDivElement>(null)
  const [gradient1, setGradient1] = useState('linear-gradient(180deg, #1494c7 0%, #00a87e 100%)')
  const [gradient2, setGradient2] = useState('linear-gradient(180deg, #74ba6b 0%, #d7df23 100%)')

  useEffect(() => {
    if (!cylinderRef.current) return

    // Rotación del cilindro más lenta y orgánica
    gsap.to(cylinderRef.current, {
      rotateY: 360 * 2,
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: '#scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 3,
      }
    })

    // Colores de la paleta
    const gradients = [
      {
        g1: 'linear-gradient(180deg, #1494c7 0%, #00a87e 100%)',
        g2: 'linear-gradient(180deg, #74ba6b 0%, #d7df23 100%)'
      },
      {
        g1: 'linear-gradient(180deg, #00a87e 0%, #bad980 100%)',
        g2: 'linear-gradient(180deg, #d7df23 0%, #1494c7 100%)'
      },
      {
        g1: 'linear-gradient(180deg, #bad980 0%, #d7df23 100%)',
        g2: 'linear-gradient(180deg, #1494c7 0%, #74ba6b 100%)'
      },
      {
        g1: 'linear-gradient(180deg, #74ba6b 0%, #1494c7 100%)',
        g2: 'linear-gradient(180deg, #00a87e 0%, #bad980 100%)'
      }
    ]

    // Cambiar colores mientras se hace scroll
    ScrollTrigger.create({
      trigger: '#scroll-container',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 3,
      onUpdate: (self) => {
        const progress = self.progress
        const index = Math.floor(progress * 3)
        const clampedIndex = Math.min(index, gradients.length - 1)
        
        if (gradients[clampedIndex]) {
          setGradient1(gradients[clampedIndex].g1)
          setGradient2(gradients[clampedIndex].g2)
        }
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <div className="fixed inset-0 w-full h-screen flex items-center justify-center pointer-events-none z-0">
      <div
        ref={cylinderRef}
        className="cylinder-container"
        style={{
          width: '800px',
          height: '1400px',
          position: 'relative',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Cara 1 - Degradado con cambio de colores */}
        <div
          className="cylinder-face"
          style={{
            background: gradient1,
            transform: 'rotateY(0deg) translateZ(400px)',
            transition: 'background 0.8s ease-in-out',
          }}
        />
        
        {/* Cara 2 - Degradado con cambio de colores */}
        <div
          className="cylinder-face"
          style={{
            background: gradient2,
            transform: 'rotateY(180deg) translateZ(400px)',
            transition: 'background 0.8s ease-in-out',
          }}
        />
      </div>

      <style jsx>{`
        .cylinder-face {
          position: absolute;
          width: 800px;
          height: 1400px;
          opacity: 0.85;
          backface-visibility: visible;
          box-shadow: 0 0 60px rgba(20, 148, 199, 0.4);
        }

        @media (max-width: 768px) {
          .cylinder-container {
            width: 500px !important;
            height: 900px !important;
          }
          
          .cylinder-face {
            width: 500px !important;
            height: 900px !important;
          }
          
          .cylinder-face:nth-child(1) {
            transform: rotateY(0deg) translateZ(250px) !important;
          }
          
          .cylinder-face:nth-child(2) {
            transform: rotateY(180deg) translateZ(250px) !important;
          }
        }
      `}</style>
    </div>
  )
}
