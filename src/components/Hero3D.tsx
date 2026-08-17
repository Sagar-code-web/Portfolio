import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import TorusScene from './TorusScene'

interface Hero3DProps {
  isDark: boolean
}

export default function Hero3D({ isDark }: Hero3DProps) {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <TorusScene isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  )
}
