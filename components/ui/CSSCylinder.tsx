'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function CSSCylinder() {
  const cylinderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cylinderRef.current) return

    // Rotación del cilindro sincronizada con scroll
    gsap.to(cylinderRef.current, {
      rotateY: 360 * 3, // 3 vueltas completas
      ease: 'none',
      scrollTrigger: {
        trigger: '#scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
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
        {/* Cara 1 - Degradado Azul a Verde */}
        <div
          className="cylinder-face"
          style={{
            background: 'linear-gradient(180deg, #1494c7 0%, #00a87e 100%)',
            transform: 'rotateY(0deg) translateZ(400px)',
          }}
        />
        
        {/* Cara 2 - Degradado Verde a Amarillo */}
        <div
          className="cylinder-face"
          style={{
            background: 'linear-gradient(180deg, #74ba6b 0%, #d7df23 100%)',
            transform: 'rotateY(180deg) translateZ(400px)',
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
