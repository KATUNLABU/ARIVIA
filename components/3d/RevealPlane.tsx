'use client'

import { useRef, useEffect, useState } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function RevealPlane() {
  const groupRef = useRef<THREE.Group>(null)
  const [isMobile, setIsMobile] = useState(false)
  const materialsRef = useRef<THREE.MeshStandardMaterial[]>([])
  
  useEffect(() => {
    // Detectar si es móvil
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  
  // Colores brillantes con degradados que cambiarán
  const colorSets = [
    [
      { top: '#1494c7', bottom: '#00a87e' }, // Azul Cyan a Verde Esmeralda
      { top: '#74ba6b', bottom: '#d7df23' }, // Verde Musgo a Amarillo Lima
    ],
    [
      { top: '#00a87e', bottom: '#d7df23' }, // Verde Esmeralda a Amarillo Lima
      { top: '#1494c7', bottom: '#74ba6b' }, // Azul Cyan a Verde Musgo
    ],
    [
      { top: '#d7df23', bottom: '#1494c7' }, // Amarillo Lima a Azul Cyan
      { top: '#00a87e', bottom: '#74ba6b' }, // Verde Esmeralda a Verde Musgo
    ]
  ]
  
  const [currentColorSetIndex, setCurrentColorSetIndex] = useState(0)
  const gradientColors = colorSets[currentColorSetIndex]
  
  useEffect(() => {
    if (!groupRef.current) return
    
    // Rotación hacia la derecha en el eje Y sincronizada con el scroll
    gsap.to(groupRef.current.rotation, {
      y: -Math.PI * 6,
      duration: 2,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          // Cambiar colores cada 33% del scroll
          const progress = self.progress
          let newIndex = 0
          if (progress > 0.66) newIndex = 2
          else if (progress > 0.33) newIndex = 1
          
          if (newIndex !== currentColorSetIndex) {
            setCurrentColorSetIndex(newIndex)
          }
        }
      }
    })
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [currentColorSetIndex])
  
  // Dimensiones responsivas del cilindro
  const radius = isMobile ? 8 : 12
  const height = isMobile ? 40 : 60
  const heightSegments = 20 // Más segmentos para degradado suave

  // Crear canvas con degradado
  const createGradientTexture = (colorTop: string, colorBottom: string) => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    
    const gradient = ctx.createLinearGradient(0, 0, 0, 256)
    gradient.addColorStop(0, colorTop)
    gradient.addColorStop(1, colorBottom)
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 256, 256)
    
    return new THREE.CanvasTexture(canvas)
  }

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Crear segmentos de cilindro con degradados brillantes */}
      {gradientColors.map((colorPair, index) => {
        const segmentCount = gradientColors.length
        const thetaStart = (index / segmentCount) * Math.PI * 2
        const thetaLength = (Math.PI * 2) / segmentCount
        const texture = createGradientTexture(colorPair.top, colorPair.bottom)
        
        return (
          <group key={index}>
            {/* Segmento de cilindro con degradado brillante - SIN ARISTAS */}
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry 
                args={[
                  radius,          // radiusTop
                  radius,          // radiusBottom
                  height,          // height
                  2,               // radialSegments
                  heightSegments,  // heightSegments (más para degradado suave)
                  false,           // openEnded
                  thetaStart,      // thetaStart
                  thetaLength      // thetaLength
                ]} 
              />
              <meshStandardMaterial
                map={texture}
                side={THREE.DoubleSide}
                transparent
                opacity={0.95}
                emissive={new THREE.Color(colorPair.top)}
                emissiveIntensity={0.6}
                metalness={0.3}
                roughness={0.2}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

