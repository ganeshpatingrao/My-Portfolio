import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

// Shared device-tilt state (mobile gyroscope). Falls back to pointer when unavailable.
const tilt = { x: 0, y: 0, on: false }
function enableGyro() {
  const start = () => window.addEventListener('deviceorientation', (e) => {
    if (e.gamma == null) return
    tilt.on = true
    tilt.x = THREE.MathUtils.clamp(e.gamma / 30, -1, 1)
    tilt.y = THREE.MathUtils.clamp(((e.beta ?? 45) - 45) / 30, -1, 1)
  })
  const D = window.DeviceOrientationEvent
  if (!D) return
  if (typeof D.requestPermission === 'function') D.requestPermission().then((r) => r === 'granted' && start()).catch(() => {})
  else start()
}

function World({ count }) {
  const outer = useRef(), spin = useRef()
  const { pts, lines } = useMemo(() => {
    const p = new Float32Array(count * 3), v = []
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 3, a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1)
      const vec = new THREE.Vector3(r * Math.sin(b) * Math.cos(a), r * Math.sin(b) * Math.sin(a), r * Math.cos(b))
      v.push(vec); vec.toArray(p, i * 3)
    }
    const l = []
    for (let i = 0; i < count; i++) for (let j = i + 1; j < count; j++)
      if (v[i].distanceTo(v[j]) < 1.4) l.push(...v[i].toArray(), ...v[j].toArray())
    return { pts: p, lines: new Float32Array(l) }
  }, [count])

  useFrame((s, dt) => {
    const t = tilt.on ? tilt : s.pointer
    outer.current.rotation.x = THREE.MathUtils.lerp(outer.current.rotation.x, -t.y * 0.35, 0.05)
    outer.current.rotation.y = THREE.MathUtils.lerp(outer.current.rotation.y, t.x * 0.5, 0.05)
    spin.current.rotation.y += dt * 0.05
  })

  return (
    <group ref={outer} position={[window.innerWidth > 1024 ? 2.2 : 0, 0, 0]}>
      <Float speed={2} floatIntensity={0.8}>
        <mesh><icosahedronGeometry args={[1.4, 1]} />
          <MeshDistortMaterial color="#8b5cf6" emissive="#22d3ee" emissiveIntensity={0.4} wireframe distort={0.35} speed={2} /></mesh>
        <mesh><sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.3} /></mesh>
      </Float>
      <group ref={spin}>
        <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[pts, 3]} /></bufferGeometry>
          <pointsMaterial size={0.06} color="#67e8f9" transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation /></points>
        <lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[lines, 3]} /></bufferGeometry>
          <lineBasicMaterial color="#8b5cf6" transparent opacity={0.28} /></lineSegments>
      </group>
      <Sparkles count={45} scale={4.5} size={2.6} speed={0.3} noise={0.4} color="#67e8f9" />
    </group>
  )
}

export default function Scene({ active }) {
  useEffect(() => {
    window.addEventListener('touchstart', enableGyro, { once: true })
    return () => window.removeEventListener('touchstart', enableGyro)
  }, [])
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 6.5], fov: 55 }} style={{ touchAction: 'pan-y' }}>
      <ambientLight intensity={0.6} /><pointLight position={[4, 3, 4]} intensity={30} color="#a78bfa" />
      <World count={window.innerWidth < 768 ? 70 : 130} />
    </Canvas>
  )
}
