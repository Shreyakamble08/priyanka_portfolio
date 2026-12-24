import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/**
 * The signature object: a glass faceted core held inside nested engineered rings —
 * reads like a gyroscope / precision mechanism (engineering), not random decoration.
 * Pointer movement tilts the whole group gently.
 */
export function AbstractObject() {
  const group = useRef<THREE.Group>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)
  const ringC = useRef<THREE.Mesh>(null)
  const cage = useRef<THREE.Mesh>(null)

  useFrame((state, dt) => {
    // lerp toward pointer = smooth, low-amplitude tilt
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.5, 0.05)
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.3, 0.05)
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.35
    if (ringB.current) ringB.current.rotation.x += dt * 0.25
    if (ringC.current) ringC.current.rotation.y -= dt * 0.3
    if (cage.current) { cage.current.rotation.y += dt * 0.12; cage.current.rotation.x += dt * 0.06 }
  })

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.6}>
        {/* glass core */}
        <mesh>
          <icosahedronGeometry args={[0.95, 1]} />
          <meshPhysicalMaterial color="#5685FF" metalness={0.2} roughness={0.12} transmission={0.55} thickness={1.2} ior={1.35} clearcoat={1} clearcoatRoughness={0.1} flatShading transparent opacity={0.92} />
        </mesh>
        {/* wireframe cage */}
        <mesh ref={cage}>
          <icosahedronGeometry args={[1.45, 0]} />
          <meshBasicMaterial color="#A9C9FF" wireframe transparent opacity={0.28} />
        </mesh>
        {/* three precision rings */}
        <mesh ref={ringA}><torusGeometry args={[1.85, 0.012, 12, 160]} /><meshBasicMaterial color="#D8E7FF" /></mesh>
        <mesh ref={ringB} rotation={[Math.PI / 2.4, 0, 0]}><torusGeometry args={[2.15, 0.018, 12, 160]} /><meshBasicMaterial color="#3B82F6" /></mesh>
        <mesh ref={ringC} rotation={[0, 0, Math.PI / 3]}><torusGeometry args={[2.45, 0.01, 12, 160]} /><meshBasicMaterial color="#A9C9FF" transparent opacity={0.7} /></mesh>
      </Float>
    </group>
  )
}
