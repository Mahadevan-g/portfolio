import { useRef, useEffect, useMemo, useCallback } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { useScrollProgress, useMouse } from "@/context/ScrollContext"

const isMobile = typeof window !== "undefined" && window.innerWidth < 768
const REDUCED = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

export default function HeroScene() {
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
        shadows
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
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 20, 10]} intensity={2} color="#ffffff" castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#2563eb" />
        <pointLight position={[10, 10, -10]} intensity={0.8} color="#ffffff" />

        <HeroCamera progress={progress} mouse={mouse} />
        <FloatingLaptop progress={progress} mouse={mouse} />
        <AbstractShapes progress={progress} />
        <ParticleField count={isMobile ? 800 : 2000} progress={progress} />
        <GridFloor progress={progress} />
      </Canvas>
    </div>
  )
}

/* Camera that gently moves through the scene as user scrolls */
function HeroCamera({ progress, mouse }) {
  const cameraRef = useRef()

  useFrame((state, delta) => {
    if (!cameraRef.current) return
    const t = progress

    // Gentle flythrough along Z
    cameraRef.current.position.z = 5 + t * 12
    cameraRef.current.position.y = Math.sin(t * Math.PI * 1.5) * 0.6
    cameraRef.current.position.x = Math.cos(t * Math.PI * 1.2) * 0.6

    // Subtle mouse parallax
    cameraRef.current.position.x += mouse.x * 0.5
    cameraRef.current.position.y += mouse.y * 0.5

    cameraRef.current.lookAt(
      Math.sin(t * Math.PI) * 1,
      Math.cos(t * Math.PI * 1.5) * 0.5,
      -10 - t * 10
    )
  }, 2)

  return <perspectiveCamera ref={cameraRef} makeDefault />
}

/* Stylized floating laptop built from Three.js primitives */
function FloatingLaptop({ progress, mouse }) {
  const laptopRef = useRef()

  useFrame((state, delta) => {
    if (!laptopRef.current) return
    const time = state.clock.elapsedTime
    const t = progress

    // Float up/down
    laptopRef.current.position.y = Math.sin(time * 1.2 + t * Math.PI) * 0.8
    laptopRef.current.position.z = -2 + t * 8

    // Gentle rotation + mouse parallax
    laptopRef.current.rotation.x = 0.2 + mouse.y * 0.15 + Math.sin(time * 0.5) * 0.05
    laptopRef.current.rotation.y = mouse.x * 0.4 + time * 0.1
    laptopRef.current.rotation.z = Math.sin(time * 0.8) * 0.05
  }, 2)

  const screenMaterial = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    emissive: 0x2563eb,
    emissiveIntensity: 0.3,
    roughness: 0.2,
    metalness: 0.1,
  })
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.3,
    metalness: 0.1,
  })
  const keyMaterial = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.8,
    metalness: 0.1,
  })

  return (
    <group ref={laptopRef} position={[0, 0, 0]}>
      {/* Base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.6, 0.18, 1.9]} />
        <meshStandardMaterial color={0xffffff} roughness={0.3} metalness={0.1} />
      </mesh>
      {/* Screen hinge */}
      <mesh position={[0, 0.1, -0.05]}>
        <boxGeometry args={[2.6, 0.06, 0.1]} />
        <meshStandardMaterial color={0x1e293b} />
      </mesh>
      {/* Screen back */}
      <mesh position={[0, 0.85, -0.55]}>
        <boxGeometry args={[2.6, 1.7, 0.12]} />
        <meshStandardMaterial color={0xf8fafc} roughness={0.4} metalness={0.05} />
      </mesh>
      {/* Screen front (display) */}
      <mesh position={[0, 0.85, -0.65]} castShadow receiveShadow>
        <planeGeometry args={[2.4, 1.5]} />
        {screenMaterial}
      </mesh>
      {/* Screen glow */}
      <mesh position={[0, 0.85, -0.66]}>
        <planeGeometry args={[2.5, 1.6]} />
        <meshBasicMaterial color={0x2563eb} transparent opacity={0.15} side="double" />
      </mesh>
      {/* Keyboard area */}
      <group position={[0, 0.09, 0.6]}>
        {[...Array(4)].map((_, row) => (
          <group key={row} position={[0, 0, row * 0.14]}>
            {[...Array(6)].map((_, col) => (
              <mesh key={col} position={[(col - 2.5) * 0.28, 0, 0]}>
                <boxGeometry args={[0.22, 0.04, 0.22]} />
                {keyMaterial}
              </mesh>
            ))}
          </group>
        ))}
      </group>
      {/* Trackpad */}
      <mesh position={[0, 0.092, 0.95]}>
        <boxGeometry args={[1.2, 0.05, 0.7]} />
        <meshStandardMaterial color={0xf1f5f9} roughness={0.6} />
      </mesh>
    </group>
  )
}

/* Abstract geometric shapes floating around */
function AbstractShapes({ progress }) {
  const shapesRef = useRef()
  const shapes = useMemo(() => {
    const arr = []
    const types = ["icosahedron", "torus", "box", "octahedron"]
    const n = isMobile || REDUCED ? 6 : 14
    for (let i = 0; i < n; i++) {
      arr.push({
        id: i,
        type: types[i % types.length],
        x: (Math.random() - 0.5) * 20,
        y: (Math.random() - 0.5) * 20,
        z: (Math.random() - 0.5) * 40 - 10,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        speed: 0.1 + Math.random() * 0.2,
        size: 0.4 + Math.random() * 0.8,
        hue: 200 + (i / n) * 120,
      })
    }
    return arr
  }, [isMobile, REDUCED])

  useFrame((state, delta) => {
    if (!shapesRef.current) return
    const time = state.clock.elapsedTime
    const t = progress
    shapesRef.current.userData.t = t
    shapesRef.current.userData.time = time
  }, 2)

  return (
    <group ref={shapesRef}>
      {shapes.map((s) => (
        <mesh key={s.id} position={[s.x, s.y, s.z]}>
          {s.type === "icosahedron" ? <icosahedronGeometry args={[s.size, 1]} /> : null}
          {s.type === "torus" ? <torusKnotGeometry args={[s.size, s.size * 0.35, 16, 24]} /> : null}
          {s.type === "box" ? <boxGeometry args={[s.size, s.size, s.size]} /> : null}
          {s.type === "octahedron" ? <octahedronGeometry args={[s.size, 1]} /> : null}
          <meshStandardMaterial
            color={`hsl(${s.hue}, 70%, 60%)`}
            emissive={`hsl(${s.hue}, 70%, 30%)`}
            emissiveIntensity={0.4}
            transparent
            opacity={0.9}
            flatShading={s.type !== "torus"}
          />
        </mesh>
      ))}
    </group>
  )
}

/* Particle field */
function ParticleField({ count, progress }) {
  const pointsRef = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30
      arr[i * 3 + 1] = (Math.random() - 0.5) * 30
      arr[i * 3 + 2] = (Math.random() - 0.5) * 50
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
    pointsRef.current.rotation.y = t * 0.3 + time * 0.03
    pointsRef.current.rotation.x = Math.sin(t * Math.PI + time * 0.1) * 0.2
    const colorAttr = pointsRef.current.geometry.attributes.color
    if (colorAttr) {
      for (let i = 0; i < count; i++) {
        const h = ((0.55 + i / count + t * 0.05 + time * 0.01) % 1 + 1) % 1
        const c = new THREE.Color().setHSL(h, 0.8, 0.6)
        colorAttr.setXYZ(i, c.r, c.g, c.b)
      }
      colorAttr.needsUpdate = true
    }
  }, 2)

  return (
    <points
      ref={pointsRef}
      geometry={new THREE.BufferGeometry()
        .setAttribute("position", new THREE.BufferAttribute(positions.positions, 3))
        .setAttribute("color", new THREE.BufferAttribute(positions.colors, 3))}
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
                  gl_PointSize = 1.2 * (1.0 / -mvPosition.z);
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

/* Subtle grid floor */
function GridFloor({ progress }) {
  const gridRef = useRef()

  useFrame((state, delta) => {
    if (!gridRef.current) return
    const time = state.clock.elapsedTime
    gridRef.current.position.y = Math.sin(time * 0.3) * 0.2
  }, 2)

  return (
    <mesh ref={gridRef} position={[0, -2.5, -5]} rotation={[Math.PI / 2, 0, 0]}>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial
        color={0xf8fafc}
        transparent
        opacity={0.4}
        side="double"
      />
    </mesh>
  )
}
