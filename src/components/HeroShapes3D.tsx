import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import FloatingShapesScene from './FloatingShapesScene'

export default function HeroShapes3D() {
  return (
    <div className="absolute inset-0 z-[5] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <FloatingShapesScene />
        </Suspense>
      </Canvas>
    </div>
  )
}
