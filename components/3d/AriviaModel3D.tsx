'use client'

import { useRef, useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function AriviaModel3D() {
  const groupRef = useRef<THREE.Group>(null)
  const { scene } = useGLTF('/models/Arivia.glb')
  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    // Detectar si es móvil
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  
  useEffect(() => {
    if (!groupRef.current) return

    // Escala responsiva: más pequeño en móviles
    const scale = isMobile ? 1.2 : 2
    groupRef.current.scale.set(scale, scale, scale)
    groupRef.current.position.set(0, 0, 0)
    // Rotación inicial para mejor vista
    groupRef.current.rotation.y = Math.PI * 0.25
  }, [isMobile])

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  )
}

export function AriviaScene() {
  const { camera } = useThree()
  const cameraPositionRef = useRef({ angle: 0, height: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const mouseLightRef = useRef<THREE.PointLight>(null)
  const spotLightRef = useRef<THREE.SpotLight>(null)

  useEffect(() => {
    // Detectar si es móvil
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    // Rastrear posición del mouse
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1
      const y = -(event.clientY / window.innerHeight) * 2 + 1
      setMousePosition({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    // Configurar cámara inicial - más lejos en móviles, desplazada a la izquierda
    const initialZ = isMobile ? 10 : 8
    camera.position.set(-3, 2, initialZ)
    camera.lookAt(0, 0, 0)

    // Radio de la órbita de la cámara (escalera de caracol) - mayor en móviles
    const radius = isMobile ? 10 : 8
    const heightRange = 4 // Rango de altura (arriba/abajo)
    
    // Definir 5 posiciones clave (caras del modelo) - una por cada InfoCard
    const snapPositions = [
      { angle: 0, height: 0 },                    // Cara frontal
      { angle: Math.PI * 0.5, height: 2 },        // Cara derecha (arriba)
      { angle: Math.PI, height: 0 },              // Cara trasera
      { angle: Math.PI * 1.5, height: -2 },       // Cara izquierda (abajo)
      { angle: Math.PI * 2, height: 1 },          // Vuelta al frente (arriba)
    ]

    // Animación de cámara con snap entre caras
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scroll-container',
        start: 'top top',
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
          
          // Actualizar posición de la cámara en órbita (desplazada a la izquierda)
          camera.position.x = Math.cos(angle) * radius - 3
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
  }, [camera, isMobile])

  // Rotación suave continua cuando no hay interacción
  useFrame(() => {
    camera.lookAt(0, 0, 0)
    
    // Actualizar posición del spotlight para que siga la cámara
    if (spotLightRef.current) {
      const direction = new THREE.Vector3()
      camera.getWorldDirection(direction)
      
      // Colocar el spotlight ligeramente adelante y arriba de la cámara
      const offset = direction.multiplyScalar(3)
      const position = camera.position.clone().add(offset)
      position.y += 2 // Elevar el spotlight más arriba
      
      spotLightRef.current.position.copy(position)
      spotLightRef.current.target.position.set(0, 0, 0)
      spotLightRef.current.target.updateMatrixWorld()
    }
    
    // Actualizar posición de la luz del mouse
    if (mouseLightRef.current) {
      mouseLightRef.current.position.x = mousePosition.x * 5
      mouseLightRef.current.position.y = mousePosition.y * 5
      mouseLightRef.current.position.z = 5
    }
  })

  return (
    <>
      <AriviaModel3D />
      
      {/* Iluminación optimizada para el modelo */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 8, 5]} intensity={0.3} />
      <directionalLight position={[-5, -5, -5]} intensity={0.2} />
      
      {/* Spotlight que sigue la cámara */}
      <spotLight
        ref={spotLightRef}
        angle={1.0}
        penumbra={0.4}
        intensity={25}
        castShadow
        decay={1.5}
        color="#effff2ff"
      />
      
      {/* Luz que sigue el mouse para análisis */}
      <pointLight
        ref={mouseLightRef}
        intensity={5}
        distance={10}
        decay={2}
        color="#ffffff"
      />
    </>
  )
}

// Precargar el modelo
useGLTF.preload('/models/Arivia.glb')
