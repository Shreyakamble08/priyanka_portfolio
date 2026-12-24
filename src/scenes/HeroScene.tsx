import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { AbstractObject } from './AbstractObject'

/** Canvas + lighting. Default-exported so it can be lazy()-loaded (keeps three.js out of the first bundle). */
export default function HeroScene() {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 6.2], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} aria-hidden>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={40} color="#A9C9FF" />
      <pointLight position={[-4, -2, 2]} intensity={25} color="#3B82F6" />
      {/* Procedural studio lights = reflections without downloading an HDR file */}
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} position={[3, 3, 3]} scale={[6, 2, 1]} color="#A9C9FF" />
        <Lightformer form="rect" intensity={2} position={[-4, -1, -2]} scale={[5, 2, 1]} color="#5685FF" />
      </Environment>
      <AbstractObject />
    </Canvas>
  )
}
