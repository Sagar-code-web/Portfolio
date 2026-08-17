import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

interface TorusSceneProps {
  isDark: boolean
}

export default function TorusScene({ isDark }: TorusSceneProps) {
  const torusRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.15
      torusRef.current.rotation.y = t * 0.25
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.05
    }
  })

  return (
    <>
      <ambientLight intensity={isDark ? 0.3 : 0.6} />
      <directionalLight position={[5, 5, 5]} intensity={isDark ? 1.2 : 0.8} />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#ff006e" />
      <pointLight position={[5, -3, 5]} intensity={0.4} color="#00d4ff" />

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh ref={torusRef}>
          <torusGeometry args={[1.8, 0.55, 64, 128]} />
          {isDark ? (
            <MeshDistortMaterial
              color="#1a1f4e"
              attach="material"
              distort={0.3}
              speed={2}
              roughness={0.1}
              metalness={0.9}
              emissive="#ff006e"
              emissiveIntensity={0.15}
            />
          ) : (
            <meshStandardMaterial
              color="#ffffff"
              wireframe
              transparent
              opacity={0.35}
            />
          )}
        </mesh>
      </Float>

      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.8, 0.008, 16, 100]} />
        <meshBasicMaterial
          color={isDark ? '#ffffff' : '#2a4b8d'}
          transparent
          opacity={isDark ? 0.15 : 0.25}
        />
      </mesh>
    </>
  )
}
