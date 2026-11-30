import { useRef, useEffect, useMemo, useCallback } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { useScrollProgress, useMouse } from "@/context/ScrollContext"
import { projects } from "@/data/content"

const isMobile = typeof window !== "undefined" && window.innerWidth < 768
const REDUCED = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

export default function Scene3D() {
  const progress = useScrollProgress()
  const mouse = useMouse()

  return (
    <div className="canvas-wrap">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
          preserveDrawingBuffer: false,
        }}
        performance={{
          minThreshold: isMobile ? 4 : 1,
          current: isMobile ? 2 : 1,
          minFPS: isMobile ? 20 : 45,
          powerPreference: "high-performance",
          deferred: true,
          scenes: [{ objects: [], frustumCulled: true }],
        }}
        style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", display: "block" }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#8b5cf6" />
        <pointLight position={[-5, -5, -5]} intensity={0.6} color="#22d3ee" />
        <pointLight position={[0, 10, 0]} intensity={0.4} color="#ffffff" />

        <ScrollCamera progress={progress} mouse={mouse} />
        <ParticleField count={isMobile ? 1500 : 5000} progress={progress} />
        <FloatingGeometries progress={progress} />
        <HeroOrbit mouse={mouse} progress={progress} />
        <ProjectTunnel projects={projects} progress={progress} />
        <SectionGlow progress={progress} />
      </Canvas>
    </div>
  )
}

/* ---------- Premium camera flythrough ---------- */
function ScrollCamera({ progress, mouse }) {
  const cameraRef = useRef()

  useFrame((state, delta) => {
    if (!cameraRef.current) return
    const t = progress

    // Smooth camera flythrough through the 3D tunnel
    cameraRef.current.position.z = 6 + t * 26
    cameraRef.current.position.y = Math.sin(t * Math.PI * 2.5) * 1.2
    cameraRef.current.position.x = Math.cos(t * Math.PI * 1.8) * 1.2

    // Mouse parallax (subtle)
    cameraRef.current.position.x += mouse.x * 0.8
    cameraRef.current.position.y += mouse.y * 0.8

    cameraRef.current.lookAt(
      Math.sin(t * Math.PI) * 2,
      Math.cos(t * Math.PI * 1.5) * 1,
      -25 - t * 22
    )
  }, 2)

  return <perspectiveCamera ref={cameraRef} makeDefault />
}

/* ---------- Premium particle field with shader-like effect ---------- */
function ParticleField({ count, progress }) {
  const pointsRef = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 50
      arr[i * 3 + 1] = (Math.random() - 0.5) * 50
      arr[i * 3 + 2] = (Math.random() - 0.5) * 70

      const h = (0.55 + i / count) % 1
      const c = new THREE.Color().setHSL(h, 0.8, 0.6)
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    return { positions: arr, colors }
  }, [count])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const t = progress
    const time = state.clock.elapsedTime
    pointsRef.current.rotation.y = t * 0.4 + time * 0.04
    pointsRef.current.rotation.x = Math.sin(t * Math.PI + time * 0.15) * 0.3

    const colorAttr = pointsRef.current.geometry.attributes.color
    if (colorAttr) {
      for (let i = 0; i < count; i++) {
        const h = ((0.55 + i / count + t * 0.1 + time * 0.02) % 1 + 1) % 1
        const c = new THREE.Color().setHSL(h, 0.8, 0.6)
        colorAttr.setXYZ(i, c.r, c.g, c.b)
      }
      colorAttr.needsUpdate = true
    }
  }, 2)

  return (
    <points
      ref={pointsRef}
      geometry={new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(positions.positions, 3)).setAttribute("color", new THREE.BufferAttribute(positions.colors, 3))}
      material={
        REDUCED
          ? new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.5 })
          : new THREE.ShaderMaterial({
              vertexColors: true,
              transparent: true,
              opacity: 0.7,
              sizeAttenuation: true,
              vertexShader: `
                varying vec3 vColor;
                void main(){
                  vColor = color;
                  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                  gl_PointSize = 1.4 * (1.0 / -mvPosition.z);
                  gl_Position = projectionMatrix * mvPosition;
                }
              `,
              fragmentShader: `
                varying vec3 vColor;
                void main(){
                  float d = length(gl_PointCoord - vec2(0.5));
                  if (d > 0.5) discard;
                  gl_FragColor = vec4(vColor, 1.0 - d * 2.0);
                }
              `,
            })
      }
    />
  )
}

/* ---------- Premium floating geometric objects ---------- */
function FloatingGeometries({ progress }) {
  const shapesRef = useRef()
  const shapes = useMemo(() => {
    const arr = []
    const types = ["icosahedron", "torus", "box", "octahedron", "dodecahedron"]
    const n = isMobile || REDUCED ? 8 : 18
    for (let i = 0; i < n; i++) {
      arr.push({
        id: i,
        type: types[i % types.length],
        x: (Math.random() - 0.5) * 40,
        y: (Math.random() - 0.5) * 40,
        z: (Math.random() - 0.5) * 60 - 15,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        rz: Math.random() * Math.PI,
        speed: 0.15 + Math.random() * 0.3,
        size: 0.8 + Math.random() * 1.5,
        hue: 0.55 + (i / n) * 0.4,
      })
    }
    return arr
  }, [isMobile, REDUCED])

  useFrame((state, delta) => {
    if (!shapesRef.current) return
    const t = progress
    const time = state.clock.elapsedTime
    shapesRef.current.userData.t = t
    shapesRef.current.userData.time = time
  }, 2)

  return (
    <group ref={shapesRef}>
      {shapes.map((s) => (
        <mesh key={s.id} position={[s.x, s.y, s.z]}>
          {s.type === "icosahedron" ? <icosahedronGeometry args={[s.size, 1]} /> : null}
          {s.type === "torus" ? <torusKnotGeometry args={[s.size, s.size * 0.4, 16, 24]} /> : null}
          {s.type === "box" ? <boxGeometry args={[s.size, s.size, s.size]} /> : null}
          {s.type === "octahedron" ? <octahedronGeometry args={[s.size, 1]} /> : null}
          {s.type === "dodecahedron" ? <dodecahedronGeometry args={[s.size, 1]} /> : null}
          <meshStandardMaterial
            color={`hsl(${s.hue * 360}, 80%, 60%)`}
            emissive={`hsl(${s.hue * 360}, 80%, 30%)`}
            emissiveIntensity={0.5}
            transparent
            opacity={0.9}
            flatShading={s.type !== "torus"}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- Hero orbit: floating skill icons ---------- */
function HeroOrbit({ mouse, progress }) {
  const orbitRef = useRef()
  const skills = ["PY", "REACT", "AWS", "PG", "NODE"]
  const radius = isMobile || REDUCED ? 2.8 : 4

  useFrame((state, delta) => {
    if (!orbitRef.current) return
    const time = state.clock.elapsedTime
    const t = progress
    orbitRef.current.rotation.y = time * 0.12 + t * 0.4
    orbitRef.current.rotation.x = Math.sin(time * 0.4) * 0.25
    orbitRef.current.rotation.y += mouse.x * 0.15
    orbitRef.current.rotation.x += mouse.y * 0.15
  })

  return (
    <group ref={orbitRef}>
      <ringGeometry args={[radius - 0.15, radius + 0.15, 80]} />
      <meshBasicMaterial color="#8b5cf6" transparent opacity={0.1} side="double" />
      {skills.map((skill, i) => {
        const angle = (i / skills.length) * Math.PI * 2
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        return (
          <mesh key={skill} position={[x, 0, z]} lookAt={[0, 0, 0]}>
            <boxGeometry args={[0.9, 0.35, 0.08]} />
            <meshStandardMaterial
              color="#fff"
              emissive="#8b5cf6"
              emissiveIntensity={0.8}
              transparent
              opacity={0.95}
            />
          </mesh>
        )
      })}
    </group>
  )
}

/* ---------- Premium project tunnel ---------- */
function ProjectTunnel({ projects, progress }) {
  const tunnelRef = useRef()
  const n = projects.length
  const spacing = isMobile || REDUCED ? 16 : 22

  return (
    <group ref={tunnelRef}>
      {projects.map((proj, i) => {
        const z = -12 - i * spacing
        const x = Math.sin(i * 1.5) * 4
        const y = Math.cos(i * 1.1) * 3
        return (
          <ProjectCard key={proj.id} project={proj} index={i} position={[x, y, z]} progress={progress} total={n} />
        )
      })}
    </group>
  )
}

function ProjectCard({ project, index, position, progress, total }) {
  const cardRef = useRef()
  const centerIndex = progress * (total - 1)
  const dist = Math.abs(centerIndex - index)
  const focus = Math.max(0, 1 - dist / 1.4)

  useFrame((state, delta) => {
    if (!cardRef.current) return
    const time = state.clock.elapsedTime
    cardRef.current.position.y = Math.sin(time * 0.7 + index) * 0.8 + focus * 2
    cardRef.current.position.z = position[2] + focus * 8
    cardRef.current.rotation.x = focus * 0.25
    cardRef.current.rotation.y = focus * 0.35 + time * 0.08
    cardRef.current.scale.setScalar(1 + focus * 0.8)
  }, 2)

  return (
    <mesh ref={cardRef} position={position}>
      <boxGeometry args={[3.2, 2.2, 0.2]} />
      <meshStandardMaterial
        color="#0a0a0f"
        emissive="#8b5cf6"
        emissiveIntensity={focus * 0.8}
        transparent
        opacity={0.95}
        flatShading
      />
    </mesh>
  )
}

/* ---------- Section glow orbs ---------- */
function SectionGlow({ progress }) {
  const glowRef = useRef()

  useFrame((state, delta) => {
    if (!glowRef.current) return
    const time = state.clock.elapsedTime
    const t = progress
    glowRef.current.position.z = -10 - t * 20
    glowRef.current.position.y = Math.sin(time * 0.5 + t * Math.PI) * 3
    glowRef.current.rotation.y = time * 0.2
  }, 2)

  return (
    <mesh ref={glowRef} position={[0, 0, -30]}>
      <sphereGeometry args={[8, 32, 32]} />
      <meshStandardMaterial
        color="#8b5cf6"
        emissive="#22d3ee"
        emissiveIntensity={0.6}
        transparent
        opacity={0.15}
      />
    </mesh>
  )
}
