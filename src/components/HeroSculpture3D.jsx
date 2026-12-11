import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function MetallicOrb({ pointer }) {
  const groupRef = useRef(null)
  const sphereRef = useRef(null)
  const orbitOneRef = useRef(null)
  const orbitTwoRef = useRef(null)

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()

    if (groupRef.current) {
      const targetRotX = pointer.current.y * 0.28
      const targetRotY = pointer.current.x * 0.38
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.04
      )
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.04
      )
      groupRef.current.position.y = Math.sin(t * 0.75) * 0.08
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.14
      sphereRef.current.rotation.z += delta * 0.05
    }

    if (orbitOneRef.current) {
      orbitOneRef.current.rotation.z += delta * 0.1
    }

    if (orbitTwoRef.current) {
      orbitTwoRef.current.rotation.z -= delta * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      {/* Smooth metallic/glass-like sculptural form */}
      <mesh ref={sphereRef} scale={1.32}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhysicalMaterial
          color="#cbd3d7"
          metalness={0.72}
          roughness={0.18}
          clearcoat={0.85}
          clearcoatRoughness={0.15}
          reflectivity={0.9}
        />
      </mesh>

      {/* Thin orbit line 1 */}
      <mesh ref={orbitOneRef} rotation={[Math.PI / 2.4, 0.3, 0]} scale={1.74}>
        <torusGeometry args={[1, 0.0055, 16, 120]} />
        <meshBasicMaterial color="#43555E" transparent opacity={0.28} />
      </mesh>

      {/* Thin orbit line 2 */}
      <mesh ref={orbitTwoRef} rotation={[Math.PI / 3.2, -0.55, 0.4]} scale={1.96}>
        <torusGeometry args={[1, 0.0045, 16, 120]} />
        <meshBasicMaterial color="#5E7D8B" transparent opacity={0.38} />
      </mesh>
    </group>
  )
}

export default function HeroSculpture3D({ pointer }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      className="h-full w-full"
    >
      <ambientLight intensity={1.15} color="#F7F9F8" />
      <directionalLight position={[4, 5, 5]} intensity={2.1} color="#F7F9F8" />
      <directionalLight position={[-4, -2, 3]} intensity={1.1} color="#5E7D8B" />
      <pointLight position={[0, -4, -3]} intensity={0.75} color="#43555E" />
      <MetallicOrb pointer={pointer} />
    </Canvas>
  )
}
