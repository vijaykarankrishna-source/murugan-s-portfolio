import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

function StudioEnvironment() {
  const { gl, scene } = useThree()

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    pmrem.compileEquirectangularShader()
    const roomEnv = new RoomEnvironment()
    const envRT = pmrem.fromScene(roomEnv, 0.04)
    scene.environment = envRT.texture

    return () => {
      scene.environment = null
      envRT.dispose()
      roomEnv.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])

  return null
}

function MistParticles({ count = 280, progressRef }) {
  const pointsRef = useRef(null)
  const lastProgress = useRef(0)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453
      const s2 = Math.sin(i * 78.233) * 43758.5453
      const s3 = Math.sin(i * 39.346) * 43758.5453
      arr[i * 3] = (s1 - Math.floor(s1) - 0.5) * 14
      arr[i * 3 + 1] = (s2 - Math.floor(s2) - 0.5) * 9
      arr[i * 3 + 2] = 4 - (s3 - Math.floor(s3)) * 38
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const p = progressRef.current || 0
    const vel = Math.abs(p - lastProgress.current)
    lastProgress.current = THREE.MathUtils.lerp(lastProgress.current, p, 0.08)

    pointsRef.current.rotation.z += delta * (0.015 + vel * 0.25)
    pointsRef.current.material.size = THREE.MathUtils.lerp(
      pointsRef.current.material.size,
      0.026 + Math.min(vel * 0.055, 0.065),
      0.12
    )
    pointsRef.current.material.opacity = THREE.MathUtils.lerp(
      pointsRef.current.material.opacity,
      0.44 + Math.min(vel * 0.5, 0.45),
      0.12
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#5E7D8B"
        size={0.026}
        transparent
        opacity={0.45}
        sizeAttenuation
      />
    </points>
  )
}

function FlightWorld({ pointerRef, progressRef, dragRef }) {
  const { camera } = useThree()
  const smoothProgress = useRef(0)

  const heroGroupRef = useRef(null)
  const aboutPrismRef = useRef(null)
  const companyLogoGroupRef = useRef(null)
  const companyRingARef = useRef(null)
  const companyRingBRef = useRef(null)
  const skillsLatticeRef = useRef(null)
  const projectsArrayRef = useRef(null)
  const nowTorusRef = useRef(null)
  const contactOrbRef = useRef(null)

  // Load SMAT.AI logo texture for the revolving 3D Company station
  const logoTexture = useMemo(() => {
    const tex = new THREE.TextureLoader().load('/smat-ai-logo.jpg')
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])

  useEffect(() => {
    return () => logoTexture.dispose()
  }, [logoTexture])

  // Liquid-glass geometry for hero monolith
  const { geometry, basePositions } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.15, 14)
    const pos = geo.attributes.position
    const base = new Float32Array(pos.array.length)
    base.set(pos.array)
    return { geometry: geo, basePositions: base }
  }, [])

  useEffect(() => {
    return () => geometry.dispose()
  }, [geometry])

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    const targetP = progressRef.current || 0
    smoothProgress.current = THREE.MathUtils.lerp(smoothProgress.current, targetP, 0.065)
    const p = smoothProgress.current

    const px = pointerRef.current?.x || 0
    const py = pointerRef.current?.y || 0
    const dragX = dragRef.current?.x || 0
    const dragY = dragRef.current?.y || 0

    // Camera flies along Z corridor from z = 5.4 (ch 0) to z = -24.6 (ch 6)
    const camZ = 5.4 - p * 5.0
    const camX = Math.sin(p * 1.2) * 0.65 + px * 0.35
    const camY = Math.cos(p * 0.9) * 0.22 + py * 0.25

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 0.06)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, 0.06)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.08)
    camera.lookAt(camX * 0.25, camY * 0.25, camZ - 5.4)

    // Real-time liquid-glass vertex breathing on Hero Monolith
    const pos = geometry.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3
      const bx = basePositions[ix]
      const by = basePositions[ix + 1]
      const bz = basePositions[ix + 2]
      const wave =
        Math.sin(bx * 2.3 + t * 0.85) * Math.cos(by * 2.1 - t * 0.65) * 0.085 +
        Math.sin(bz * 3.2 + t * 1.05) * 0.028
      const s = 1 + wave
      pos.setXYZ(i, bx * s, by * s * 1.16, bz * s)
    }
    pos.needsUpdate = true
    geometry.computeVertexNormals()

    if (heroGroupRef.current) {
      heroGroupRef.current.rotation.y = t * 0.14 + px * 0.35 + dragX
      heroGroupRef.current.rotation.x = Math.sin(t * 0.4) * 0.1 - py * 0.25 + dragY
      heroGroupRef.current.position.y = Math.sin(t * 0.65) * 0.1
    }

    if (aboutPrismRef.current) {
      aboutPrismRef.current.rotation.y -= delta * 0.18
      aboutPrismRef.current.rotation.x += delta * 0.09
    }

    if (companyLogoGroupRef.current) {
      companyLogoGroupRef.current.position.y = Math.sin(t * 0.65) * 0.12
      companyLogoGroupRef.current.rotation.y += delta * 0.24
    }

    if (companyRingARef.current) {
      companyRingARef.current.rotation.z += delta * 0.16
    }

    if (companyRingBRef.current) {
      companyRingBRef.current.rotation.z -= delta * 0.12
    }

    if (skillsLatticeRef.current) {
      skillsLatticeRef.current.rotation.y += delta * 0.16
      skillsLatticeRef.current.rotation.z += delta * 0.08
    }

    if (projectsArrayRef.current) {
      projectsArrayRef.current.rotation.y = Math.sin(t * 0.3) * 0.25 + px * 0.2
    }

    if (nowTorusRef.current) {
      nowTorusRef.current.rotation.x += delta * 0.14
      nowTorusRef.current.rotation.y += delta * 0.18
    }

    if (contactOrbRef.current) {
      contactOrbRef.current.rotation.y += delta * 0.12
      contactOrbRef.current.position.y = Math.sin(t * 0.7) * 0.12
    }
  })

  return (
    <>
      {/* Station 00 (z = 0): Hero Liquid-Glass Monolith */}
      <group ref={heroGroupRef} position={[1.45, 0, 0]}>
        <mesh geometry={geometry} scale={0.76}>
          <meshStandardMaterial
            color="#9bb0ba"
            metalness={0.88}
            roughness={0.2}
            envMapIntensity={1.3}
          />
        </mesh>
        <mesh geometry={geometry} scale={1.06}>
          <meshPhysicalMaterial
            color="#eef4f6"
            transmission={0.8}
            opacity={1}
            transparent
            roughness={0.12}
            ior={1.45}
            thickness={1.6}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.4}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.35, 0.25, 0]} scale={2.0}>
          <torusGeometry args={[1, 0.004, 16, 128]} />
          <meshBasicMaterial color="#43555E" transparent opacity={0.22} />
        </mesh>
        <mesh rotation={[Math.PI / 3.1, -0.5, 0.35]} scale={2.34}>
          <torusGeometry args={[1, 0.0035, 16, 128]} />
          <meshBasicMaterial color="#5E7D8B" transparent opacity={0.32} />
        </mesh>
      </group>

      {/* Station 01 (z = -6): About Crystalline Prism */}
      <group ref={aboutPrismRef} position={[-1.4, 0.1, -6]}>
        <mesh scale={[1.1, 1.65, 1.1]}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#e7eef0"
            transmission={0.75}
            transparent
            roughness={0.15}
            ior={1.45}
            thickness={1.4}
            clearcoat={1}
          />
        </mesh>
        <mesh scale={[1.35, 1.9, 1.35]}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#5E7D8B" wireframe transparent opacity={0.26} />
        </mesh>
      </group>

      {/* Station 02 (z = -10.5): Medium-Large Revolving 3D SMAT.AI Logo (Company module only) */}
      <group ref={companyLogoGroupRef} position={[0, 0.1, -10.5]}>
        <mesh>
          <planeGeometry args={[5.4, 3.05]} />
          <meshBasicMaterial
            map={logoTexture}
            transparent
            opacity={0.22}
            blending={THREE.MultiplyBlending}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh ref={companyRingARef} rotation={[Math.PI / 2.4, 0.2, 0]} scale={3.1}>
          <torusGeometry args={[1, 0.004, 16, 128]} />
          <meshBasicMaterial color="#43555E" transparent opacity={0.16} />
        </mesh>
        <mesh ref={companyRingBRef} rotation={[Math.PI / 3.2, -0.45, 0.3]} scale={3.55}>
          <torusGeometry args={[1, 0.0035, 16, 128]} />
          <meshBasicMaterial color="#5E7D8B" transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Station 03 (z = -15.5): Skills Algorithmic Lattice */}
      <group ref={skillsLatticeRef} position={[1.5, -0.1, -15.5]}>
        <mesh scale={1.35}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#43555E" wireframe transparent opacity={0.22} />
        </mesh>
        <mesh scale={0.82}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#a9bac2"
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
      </group>

      {/* Station 04 (z = -20.5): Projects Stepped Exhibition Monoliths */}
      <group ref={projectsArrayRef} position={[-1.55, 0, -20.5]}>
        {[-0.9, 0, 0.9].map((xOffset, idx) => (
          <mesh key={idx} position={[xOffset, (idx - 1) * 0.25, idx * -0.4]}>
            <boxGeometry args={[0.55, 1.85, 0.14]} />
            <meshPhysicalMaterial
              color="#dde4e7"
              metalness={0.45}
              roughness={0.18}
              clearcoat={0.9}
              transparent
              opacity={0.88}
            />
          </mesh>
        ))}
      </group>

      {/* Station 05 (z = -25.5): Now / Learning Kinetic Torus */}
      <group ref={nowTorusRef} position={[1.3, 0.1, -25.5]}>
        <mesh scale={1.15}>
          <torusKnotGeometry args={[0.72, 0.16, 128, 24]} />
          <meshStandardMaterial
            color="#b4c4cb"
            metalness={0.82}
            roughness={0.22}
          />
        </mesh>
      </group>

      {/* Station 06 (z = -30.5): Contact Reflective Sphere */}
      <group ref={contactOrbRef} position={[-1.25, 0, -30.5]}>
        <mesh scale={1.15}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshPhysicalMaterial
            color="#d8e0e3"
            metalness={0.78}
            roughness={0.14}
            clearcoat={1}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.2, 0.4, 0]} scale={1.65}>
          <torusGeometry args={[1, 0.005, 16, 96]} />
          <meshBasicMaterial color="#5E7D8B" transparent opacity={0.35} />
        </mesh>
      </group>
    </>
  )
}

export default function SpatialScene3D({ pointerRef, progressRef, dragRef }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.4], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
        powerPreference: 'high-performance',
      }}
      className="h-full w-full"
    >
      <StudioEnvironment />
      <fog attach="fog" args={['#DFE4E6', 3.5, 11.5]} />
      <ambientLight intensity={0.45} color="#F7F9F8" />
      <directionalLight position={[5, 6, 4]} intensity={1.85} color="#F7F9F8" />
      <directionalLight position={[-5, -3, 2]} intensity={0.95} color="#5E7D8B" />

      <FlightWorld
        pointerRef={pointerRef}
        progressRef={progressRef}
        dragRef={dragRef}
      />
      <MistParticles progressRef={progressRef} />
    </Canvas>
  )
}
