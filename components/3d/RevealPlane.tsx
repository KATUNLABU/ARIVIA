'use client'

import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function RevealPlane() {
  const groupRef = useRef<THREE.Group>(null)
  
  // Colores arcoíris psicodélicos
  const colors = [
    '#FF0000', // Rojo
    '#FF7F00', // Naranja
    '#FFFF00', // Amarillo
    '#00FF00', // Verde
    '#00FFFF', // Cian
    '#0000FF', // Azul
    '#8B00FF', // Violeta
    '#FF00FF', // Magenta
  ]
  
  useEffect(() => {
    if (!groupRef.current) return
    
    // Rotación hacia la derecha en el eje Y sincronizada con el scroll
    gsap.to(groupRef.current.rotation, {
      y: -Math.PI * 6, // Negativo para rotar hacia la derecha, 3 vueltas completas
      duration: 2,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1, // Sincronizado con las snap animations
      }
    })
    
    // Fade out al final
    gsap.to(groupRef.current, {
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: '#reveal-trigger',
        start: 'top -10%',
        end: 'top -30%',
        scrub: 1,
      }
    })
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])
  
  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Crear segmentos de cilindro con diferentes colores */}
      {colors.map((color, index) => {
        const segmentCount = colors.length
        const thetaStart = (index / segmentCount) * Math.PI * 2
        const thetaLength = (Math.PI * 2) / segmentCount
        
        return (
          <group key={index}>
            {/* Segmento de cilindro */}
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry 
                args={[
                  12,              // radiusTop
                  12,              // radiusBottom
                  60,              // height
                  2,               // radialSegments (mínimo para cada segmento)
                  1,               // heightSegments
                  false,           // openEnded
                  thetaStart,      // thetaStart
                  thetaLength      // thetaLength
                ]} 
              />
              <meshStandardMaterial
                color={color}
                side={THREE.DoubleSide}
                transparent
                opacity={0.85}
                emissive={color}
                emissiveIntensity={0.6}
                metalness={0.5}
                roughness={0.3}
              />
            </mesh>
            
            {/* Aristas del segmento */}
            <lineSegments>
              <edgesGeometry args={[
                new THREE.CylinderGeometry(
                  12, 12, 60, 2, 1, false, thetaStart, thetaLength
                )
              ]} />
              <lineBasicMaterial color="#ffffff" transparent opacity={0.9} />
            </lineSegments>
          </group>
        )
      })}
    </group>
  )
}

