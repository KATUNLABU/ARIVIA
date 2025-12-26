'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { AriviaScene } from './AriviaModel3D'
import { HeroLoader } from './HeroLoader'

export function HeroCanvas() {
  return (
    <div className="fixed inset-0 w-full h-screen">
      <Canvas
        camera={{ position: [0, 2, 6], fov: 50 }}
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
