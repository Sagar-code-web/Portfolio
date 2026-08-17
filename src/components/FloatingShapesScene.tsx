import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

interface ShapeProps {
  color: string
  position: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

function createStarShape() {
  const starShape = new THREE.Shape()
  const outer = 0.55
  const inner = 0.24
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? outer : inner
    const angle = (i * Math.PI) / 5 - Math.PI / 2
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (i === 0) starShape.moveTo(x, y)
    else starShape.lineTo(x, y)
  }
  starShape.closePath()
  return starShape
}

const starShape = createStarShape()
const starExtrudeSettings = {
  depth: 0.28,
  bevelEnabled: true,
  bevelThickness: 0.06,
  bevelSize: 0.04,
  bevelSegments: 3,
}

function Pyramid({ color, position, rotation = [0, 0, 0], scale = 1 }: ShapeProps) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.4
  })
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={ref} position={position} rotation={rotation} scale={scale}>
        <coneGeometry args={[0.55, 0.9, 4]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.05} />
      </mesh>
    </Float>
  )
}

function SphereShape({ color, position, scale = 1 }: ShapeProps) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (ref.current) ref.current.rotation.x = state.clock.elapsedTime * 0.3
  })
  return (
    <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={ref} position={position} scale={scale}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.05} />
      </mesh>
    </Float>
  )
}

function CylinderShape({ color, position, scale = 1 }: ShapeProps) {
  return (
    <Float speed={2.2} rotationIntensity={0.5} floatIntensity={0.7}>
      <mesh position={position} scale={scale}>
        <cylinderGeometry args={[0.35, 0.35, 0.7, 32]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.05} />
      </mesh>
    </Float>
  )
}

function StarShape({ color, position, scale = 1 }: ShapeProps) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * 0.25
  })

  return (
    <Float speed={1.6} rotationIntensity={0.6} floatIntensity={0.5}>
      <mesh ref={ref} position={position} scale={scale}>
        <extrudeGeometry args={[starShape, starExtrudeSettings]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.05} />
      </mesh>
    </Float>
  )
}

function CubeShape({
  color,
  position,
  rotation = [0, 0, 0],
  scale = 1,
}: ShapeProps) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.35
  })
  return (
    <Float speed={1.9} rotationIntensity={0.45} floatIntensity={0.65}>
      <group ref={ref} position={position} rotation={rotation} scale={scale}>
        <RoundedBox args={[0.75, 0.75, 0.75]} radius={0.12} smoothness={4}>
          <meshStandardMaterial color={color} roughness={0.35} metalness={0.05} />
        </RoundedBox>
      </group>
    </Float>
  )
}

export default function FloatingShapesScene() {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 5]} intensity={1.1} />
      <directionalLight position={[-4, -2, 3]} intensity={0.4} />

      <Pyramid color="#FF8C42" position={[-3.2, 1.8, 0]} rotation={[0, 0.6, 0.2]} scale={1.1} />
      <SphereShape color="#C4B5FD" position={[-3.6, 0.1, 0.8]} scale={1.15} />
      <CylinderShape color="#7DD3FC" position={[-2.8, -1.9, 0.2]} scale={1.05} />
      <StarShape color="#5EEAD4" position={[3.1, 2.1, 0.3]} scale={1.1} />
      <CubeShape color="#A3E635" position={[3.5, 0.4, -0.5]} rotation={[0.4, 0.5, 0.2]} scale={0.95} />
      <CubeShape color="#FBBF24" position={[3, -1.8, 0.4]} rotation={[0.6, -0.3, 0.4]} scale={1} />
    </>
  )
}
