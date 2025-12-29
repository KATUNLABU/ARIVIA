'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { AriviaScene } from './AriviaModel3D'
import { HeroLoader } from './HeroLoader'

export function HeroCanvas() {
  // Ajustar FOV según el dispositivo
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const fov = isMobile ? 60 : 50
  
  return (
    <div className="fixed inset-0 w-full h-screen z-20">
      <Canvas
        camera={{ position: [0, 2, 6], fov }}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <AriviaScene />
        </Suspense>
      </Canvas>
      
      <Suspense fallback={<HeroLoader />}>
        <div className="hidden" />
      </Suspense>
    </div>
  )
}
