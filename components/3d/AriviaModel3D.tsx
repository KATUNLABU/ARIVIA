'use client'

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { RevealPlane } from './RevealPlane'

gsap.registerPlugin(ScrollTrigger)

export function AriviaModel3D() {
  const groupRef = useRef<THREE.Group>(null)
  const { scene } = useGLTF('/models/Arivia.glb')
  
  useEffect(() => {
    if (!groupRef.current) return

    // Modelo fijo en el centro, más cerca del frente
    groupRef.current.scale.set(2, 2, 2)
    groupRef.current.position.set(0, 0, 0)
    // Rotación inicial para mejor vista
    groupRef.current.rotation.y = Math.PI * 0.25
  }, [])

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  )
}

export function AriviaScene() {
  const { camera } = useThree()
  const cameraPositionRef = useRef({ angle: 0, height: 0 })

  useEffect(() => {
    // Configurar cámara inicial - más cerca del modelo
    camera.position.set(0, 2, 6)
    camera.lookAt(0, 0, 0)

    // Radio de la órbita de la cámara (escalera de caracol)
    const radius = 6
    const heightRange = 4 // Rango de altura (arriba/abajo)
    
    // Definir 5 posiciones clave (caras del modelo) - una por cada InfoCard
    const snapPositions = [
      { angle: 0, height: 0 },                    // Cara frontal
      { angle: Math.PI * 0.5, height: 2 },        // Cara derecha (arriba)
      { angle: Math.PI, height: 0 },              // Cara trasera
      { angle: Math.PI * 1.5, height: -2 },       // Cara izquierda (abajo)
      { angle: Math.PI * 2, height: 1 },          // Vuelta al frente (arriba)
    ]

    // Animación de cámara con snap entre caras - EMPIEZA DESPUÉS DE LA REVELACIÓN
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scroll-container',
        start: 'top -35%', // Empieza después de que el plano se haya revelado completamente
        end: 'bottom bottom',
        scrub: 1,
        snap: {
          snapTo: [0, 0.2, 0.4, 0.6, 0.8, 1],
          duration: 0.3,
          ease: 'power3.inOut'
        },
        onUpdate: (self) => {
          const progress = self.progress
          
          // Determinar entre qué dos posiciones estamos
          const totalSnaps = snapPositions.length
          const currentIndex = Math.floor(progress * (totalSnaps - 1))
          const nextIndex = Math.min(currentIndex + 1, totalSnaps - 1)
          
          // Interpolación local entre las dos posiciones
          const localProgress = (progress * (totalSnaps - 1)) - currentIndex
          const easedProgress = gsap.parseEase('power2.inOut')(localProgress)
          
          const current = snapPositions[currentIndex]
          const next = snapPositions[nextIndex]
          
          // Interpolar ángulo y altura
          const angle = current.angle + (next.angle - current.angle) * easedProgress
          const height = current.height + (next.height - current.height) * easedProgress
          
          cameraPositionRef.current.angle = angle
          cameraPositionRef.current.height = height
          
          // Actualizar posición de la cámara en órbita
          camera.position.x = Math.cos(angle) * radius
          camera.position.z = Math.sin(angle) * radius
          camera.position.y = 2 + height
          
          // Siempre mirar al centro (el modelo)
          camera.lookAt(0, 0, 0)
        }
      }
    })

    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [camera])

  // Rotación suave continua cuando no hay interacción
  useFrame(() => {
    camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <AriviaModel3D />
      <RevealPlane />
      
      {/* Iluminación optimizada para plano y modelo */}
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} />
      <directionalLight position={[-5, -5, -5]} intensity={0.4} />
      <directionalLight position={[0, 5, 10]} intensity={0.8} />
    </>
  )
}

// Precargar el modelo
useGLTF.preload('/models/Arivia.glb')
